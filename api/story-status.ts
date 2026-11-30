import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Redis } from '@upstash/redis';
import { createHash, timingSafeEqual } from 'node:crypto';

// Eén hash in Redis waarin alle story-statussen staan:
//   key = "sprint-<sprintNumber>-<research|user|learning>-<index>"
//   value = "Nog te doen" | "In uitvoering" | "Afgerond"
const HASH_KEY = 'story-status-overrides';
const VALID_STATUSES = ['Nog te doen', 'In uitvoering', 'Afgerond'];
const KEY_PATTERN = /^sprint-\d{1,2}-(research|user|learning)-\d{1,2}$/;

// Lezen mag iedereen. Aanpassen kan alleen met het wachtwoord uit de
// environment variable STATUS_WACHTWOORD (in Vercel). Staat die niet ingesteld,
// dan kan niemand iets aanpassen.
const MAX_POGINGEN = 10; // foute pogingen per IP-adres
const BLOKKADE_SECONDEN = 15 * 60;

function getRedis(): Redis {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    throw new Error('KV_REST_API_URL / KV_REST_API_TOKEN ontbreken in de environment variables.');
  }
  return new Redis({ url, token });
}

/** Vergelijkt twee wachtwoorden zonder dat de tijd iets verraadt. */
function wachtwoordKlopt(gegeven: string, verwacht: string): boolean {
  const a = createHash('sha256').update(gegeven).digest();
  const b = createHash('sha256').update(verwacht).digest();
  return timingSafeEqual(a, b);
}

function ipVan(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  const eerste = Array.isArray(fwd) ? fwd[0] : fwd?.split(',')[0];
  return (eerste || req.socket?.remoteAddress || 'onbekend').trim();
}

/**
 * Controleert het wachtwoord in de header "Authorization: Bearer <wachtwoord>".
 * Geeft true terug als het klopt. Zo niet, dan is de foutmelding al verstuurd.
 */
async function controleer(req: VercelRequest, res: VercelResponse, redis: Redis): Promise<boolean> {
  const verwacht = process.env.STATUS_WACHTWOORD;
  if (!verwacht) {
    res.status(503).json({ error: 'Aanpassen staat uit: STATUS_WACHTWOORD is niet ingesteld.' });
    return false;
  }

  const teller = `status-login-fout:${ipVan(req)}`;
  const fouten = (await redis.get<number>(teller)) || 0;
  if (fouten >= MAX_POGINGEN) {
    res.status(429).json({ error: 'Te veel foute pogingen. Probeer het over een kwartier opnieuw.' });
    return false;
  }

  const header = req.headers.authorization || '';
  const gegeven = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!gegeven || !wachtwoordKlopt(gegeven, verwacht)) {
    await redis.incr(teller);
    await redis.expire(teller, BLOKKADE_SECONDEN);
    res.status(401).json({ error: 'Wachtwoord klopt niet.' });
    return false;
  }
  return true;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');

  let redis: Redis;
  try {
    redis = getRedis();
  } catch {
    res.status(500).json({ error: 'Database niet geconfigureerd op de server.' });
    return;
  }

  if (req.method === 'GET') {
    try {
      const overrides = (await redis.hgetall<Record<string, string>>(HASH_KEY)) || {};
      res.status(200).json(overrides);
    } catch {
      res.status(500).json({ error: 'Kon statussen niet ophalen.' });
    }
    return;
  }

  if (req.method === 'POST') {
    try {
      if (!(await controleer(req, res, redis))) return;

      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

      // Alleen het wachtwoord controleren (voor het inloggen op de site)
      if (body?.check === true) {
        res.status(200).json({ ok: true });
        return;
      }

      const key = body?.key;
      const status = body?.status;
      if (typeof key !== 'string' || !KEY_PATTERN.test(key)) {
        res.status(400).json({ error: 'Ongeldige of ontbrekende key.' });
        return;
      }
      if (typeof status !== 'string' || !VALID_STATUSES.includes(status)) {
        res.status(400).json({ error: 'Ongeldige status.' });
        return;
      }

      await redis.hset(HASH_KEY, { [key]: status });
      res.status(200).json({ ok: true, key, status });
    } catch {
      res.status(500).json({ error: 'Kon status niet opslaan.' });
    }
    return;
  }

  res.setHeader('Allow', 'GET, POST');
  res.status(405).json({ error: 'Methode niet toegestaan.' });
}
