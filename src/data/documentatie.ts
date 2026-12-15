import { DocumentItem } from '../types.ts';

// Naslag bij mijn projecten. Een nieuw document: zet de pagina in
// public/documentatie/ en voeg hier een regel toe (nieuwste bovenaan).
export const documenten: DocumentItem[] = [
  {
    id: 'redpharma-verantwoord-bouwen',
    title: 'Verantwoord bouwen: privacy, AI en ethiek',
    category: 'Onderzoek',
    project: 'RedPharma e-protocollen',
    summary:
      'Welke gegevens de app over medewerkers vastlegt, wat de AVG en de AI-verordening daarvan vinden, wie er door de app geraakt wordt en welke aanbevelingen ik doe voor privacy, bias en transparantie.',
    updated: '14 december 2026',
    topics: ['Privacy (AVG)', 'AI Act', 'Bias', 'Transparantie', 'Wie wordt geraakt', 'Aanbevelingen'],
    href: '/documentatie/redpharma-verantwoord-bouwen.html',
  },
  {
    id: 'redpharma-validatie',
    title: 'Valideren: DQ, IQ, OQ en PQ',
    category: 'Uitleg',
    project: 'RedPharma e-protocollen',
    summary:
      'Wat valideren is, waarom het moet en hoe RedPharma het aanpakt. Per stap (ontwerp, installatie, werking, praktijk) wat het betekent voor mijn app, met mijn IQ- en OQ/PQ-document (16 testscripts), van eis naar test en waar ik nu sta.',
    updated: '15 december 2026',
    topics: ['Waarom', 'DQ', 'IQ', 'OQ', 'PQ', 'Testscripts', 'Planning'],
    href: '/documentatie/redpharma-validatie.html',
  },
  {
    id: 'redpharma-naar-de-server',
    title: 'Van Vercel naar de server van RedPharma',
    category: 'Stappenplan',
    project: 'RedPharma e-protocollen',
    summary:
      'Hoe het prototype van Vercel naar de eigen Windows-server van RedPharma gaat. Wat er verandert, welke keuzes er zijn, wie wat doet en wat er voor de veiligheid nog moet gebeuren.',
    updated: '30 november 2026',
    topics: ['Nu en straks', 'Keuzes', 'Stappenplan', 'Vragen aan IT', 'Veiligheid', 'Checklist'],
    href: '/documentatie/redpharma-naar-de-server.html',
  },
  {
    id: 'redpharma-e-protocollen',
    title: 'Zo werken de e-protocollen',
    category: "Processchema's",
    project: 'RedPharma e-protocollen',
    summary:
      'Hoe een batch door de app loopt, van een nieuwe rij in de merge-lijst tot de vrijgave door QA. Met een schema per rol en een stroomschema voor QA, productie, beheer en de koppeling met de merge-lijst.',
    updated: '30 november 2026',
    topics: ['Verloop per rol', 'QA', 'Productie', 'Beheer', 'Merge-lijst', 'Wie mag wat'],
    href: '/documentatie/redpharma-e-protocollen.html',
  },
];
