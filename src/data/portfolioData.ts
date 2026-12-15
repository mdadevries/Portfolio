import { PortfolioData, EvidenceLink } from '../types.ts';

// Gedeelde bewijsstukken en links voor hergebruik tussen Sprints en Leeruitkomsten
export const SHARED_EVIDENCE = {
  researchKerntaken: {
    links: [
      {
        label: 'Bekijk Presentatie',
        url: 'https://hogeschoolutrecht-my.sharepoint.com/:p:/g/personal/max_devries1_student_hu_nl/IQCLzAuBsm9QQoLSM1-tKS5mAZtxUa4urI3CF-iwHw1C6tU?e=1yjxzs',
      },
      {
        label: 'Bekijk Document',
        url: 'https://hogeschoolutrecht-my.sharepoint.com/:w:/g/personal/max_devries1_student_hu_nl/IQCfpY17tNm4TLKLtf4SnbNhAXD8ZHUUj2Dh3Ph-j23SyZ4?e=iQjCwJ',
      },
    ] as EvidenceLink[],
  },
  researchN8nPowerAutomate: {
    links: [
      {
        label: 'Bekijk Presentatie',
        url: 'https://hogeschoolutrecht-my.sharepoint.com/:p:/g/personal/max_devries1_student_hu_nl/IQChEC5EHR3YQ4h9uPf490bYAbuCwueDB-nBHX40dtQU4nw?e=YmtidG',
      },
      {
        label: 'Bekijk Document',
        url: 'https://hogeschoolutrecht-my.sharepoint.com/:w:/g/personal/max_devries1_student_hu_nl/IQC68hlHdfM8RJwsudXRWMmfAV4Bbm43kWXcrkdi-h63mLU?e=H03E7M',
      },
    ] as EvidenceLink[],
  },
  userPortfolioSite: {
    links: [
      { label: 'Bekijk Live Website', url: '/' },
    ] as EvidenceLink[],
  },
  sprint2Beleggingen: {
    links: [
      { label: 'Bekijk Beleggingswebsite', url: 'https://beleggingen-seven.vercel.app/' },
    ] as EvidenceLink[],
  },
  sprint2Research: {
    links: [
      {
        label: 'Bekijk Presentatie',
        url: 'https://hogeschoolutrecht-my.sharepoint.com/:p:/g/personal/max_devries1_student_hu_nl/IQC9fvRDVLHcSZ_B3EFcb6jgAZL1_hw8CfFfFIooCMihXec?e=T2RXsF',
      },
      {
        label: 'Bekijk Document',
        url: 'https://hogeschoolutrecht-my.sharepoint.com/:w:/g/personal/max_devries1_student_hu_nl/IQAPLF_H3e_uSaUb5aI79EosAZR8BdvA8l43N2SD4g7uFDI?e=teCZoo',
      },
    ] as EvidenceLink[],
  },
  sprint2N8nWorkflow: {
    links: [
      { label: 'Bekijk n8n-workflow (screenshot)', url: '/images/bewijs/sprint2-n8n-workflow.png' },
    ] as EvidenceLink[],
  },
  sprint2Chatbot: {
    links: [
      { label: 'Probeer de chatbot (rechtsonder)', url: '#hero-section' },
    ] as EvidenceLink[],
  },
  sprint3Research: {
    links: [
      { label: 'Bekijk Presentatie', url: '/bewijs/sprint3-AI-in-het-rapportageproces.pptx' },
      { label: 'Bekijk Document', url: '/bewijs/sprint3-AI-rapportageproces.docx' },
    ] as EvidenceLink[],
  },
  sprint4Research: {
    links: [
      { label: 'Bekijk Presentatie', url: '/bewijs/sprint4-bedrijfsdata-in-claude.pdf' },
      { label: 'Bekijk Document', url: '/bewijs/sprint4-research-story-bedrijfsdata-in-claude.pdf' },
    ] as EvidenceLink[],
  },
  userPromptSjabloon: {
    links: [
      {
        label: 'Bekijk Document',
        url: 'https://hogeschoolutrecht-my.sharepoint.com/:w:/g/personal/max_devries1_student_hu_nl/IQBA3Wf8Y6eORbl82LoGoOWuAR24pm0qf0vRKYZH1UYG53s?e=pE0iHh',
      },
    ] as EvidenceLink[],
  },
};

export const portfolioData: PortfolioData = {
  student: {
    firstName: 'Max',
    lastNamePlaceholder: 'de Vries',
    fullName: 'Max de Vries',
    initials: 'MV',
    study: 'Technische Bedrijfskunde',
    institution: 'Hogeschool Utrecht',
    year: '2026',
  },

  hero: {
    eyebrow: 'Minor Futureproof met AI · Hogeschool Utrecht · 2026',
    title: 'AI in procesmanagement: onderzoeken, bouwen en verantwoorden',
    subtitle:
      'Ik ben Max, student Technische Bedrijfskunde. Hier staat wat ik in de minor doe: wat ik onderzoek, wat ik bouw en per leeruitkomst het bewijs. Ik werk in 8 sprints van 2 weken.',
    tags: ['Technische Bedrijfskunde', '8 sprints · 16 weken'],
    profileImage: undefined,
    profileImageAlt: 'Portretfoto van Max de Vries',
  },

  about: {
    bioParagraphs: [
      'Hoi! Ik ben Max de Vries, student Technische Bedrijfskunde aan de Hogeschool Utrecht. Ik vind het interessant om te zien waar een proces vastloopt en hoe het beter kan, en om keuzes te maken op basis van data. Ik heb al eerder terugkerend werk geautomatiseerd met Microsoft Power Automate en n8n.',
      'Tijdens mijn stage heb ik ook met AI gewerkt: ik heb **AI-agents gebouwd en ingezet** om processen te automatiseren.',
      'In de minor "Futureproof met AI" ga ik daarmee verder. Ik onderzoek wat AI verandert aan het werk van een procesmanager en bouw zelf oplossingen die echt gebruikt worden. Mijn grootste project is een app voor RedPharma, waarmee de papieren verpakkingsprotocollen digitaal worden.',
    ],
    quote:
      '“Echte procesinnovatie ontstaat niet door simpelweg AI aan te zetten, maar door de mens, data en besluitvorming doelgericht opnieuw met elkaar te verbinden.”',
    aiVision:
      'AI is voor mij een soort digitale assistent voor de procesmanager. Het kan rommelige data omzetten in duidelijke informatie en simpele controles automatisch uitvoeren. Daardoor krijgen mensen meer tijd voor de dingen die er echt toe doen: processen verbeteren en slimme keuzes maken. Wel moet er altijd iemand verantwoordelijk blijven en moet duidelijk zijn hoe en waarom AI iets doet.',
    talents: [
      {
        title: 'Processen in kaart brengen',
        description:
          'Ik zie snel waar een bedrijfsproces vastloopt en kan dat overzichtelijk in een schema zetten.',
        tag: 'Bedrijfskunde',
      },
      {
        title: 'Workflows automatiseren',
        description:
          "Ik heb ervaring met het bouwen van automatische workflows in Power Automate en n8n, en het koppelen van verschillende programma's aan elkaar.",
        tag: 'Technologie',
      },
      {
        title: 'Analytisch en praktisch',
        description:
          'Ik kan het grote plaatje van een organisatie zien en dat vertalen naar een oplossing die op de werkvloer werkt.',
        tag: 'Aanpak',
      },
    ],
    passions: [
      {
        title: 'Nieuwe technologie',
        description:
          'Bijhouden wat er nieuw is in AI en uitzoeken wat je er in een gewoon bedrijf echt mee kunt.',
        tag: 'AI',
      },
      {
        title: 'Continu verbeteren (Lean)',
        description:
          'Verspilling uit een proces halen, zodat het sneller gaat en je kunt meten wat het oplevert.',
        tag: 'Lean',
      },
      {
        title: 'Vrienden en familie',
        description:
          'Tijd doorbrengen met vrienden en familie en samen dingen ondernemen geeft mij naast mijn studie energie.',
        tag: 'Sociaal',
      },
    ],
    ambitions: {
      title: 'Waar ik naartoe wil',
      targetRole: 'Procesmanager',
      description:
        'Na mijn studie wil ik aan de slag als procesmanager of business consultant, op het snijvlak van bedrijfskunde en AI. Ik wil bedrijven helpen hun processen slimmer in te richten met AI, op een manier die werkt voor de mensen op de werkvloer en waarbij een mens de controle houdt.',
    },
  },

  learningOutcomes: [
    {
      id: 'LU1',
      code: 'LU1',
      title:
        'AI-impact op de toekomstige beroepspraktijk analyseren en evalueren',
      shortDescription:
        'Onderzoeken hoe AI het domein van Technische Bedrijfskunde en procesmanagement transformeert, inclusief kansen, risico’s en veranderende rollen.',
      badgeColor: {
        bg: 'bg-indigo-500/10',
        text: 'text-indigo-700 dark:text-indigo-400',
        border: 'border-indigo-500/30',
        glow: 'group-hover:shadow-indigo-500/10',
      },
      criteria: [
        'Grondige analyse van de huidige en toekomstige rol van AI binnen het specifieke beroepsdomein (procesbeheersing en bedrijfskunde).',
        'Onderbouwde evaluatie van strategische kansen, organisatorische belemmeringen en impact op medewerkers.',
        'Toepassing van relevante methodologische kaders en literatuuronderzoek (desk research & expert interviews).',
        'Kritische verantwoording van bevindingen in een professioneel onderzoeksverslag.',
      ],
      evidence: [
        {
          id: 'ev-lu1-1',
          title: 'Onderzoek: Veranderende kerntaken van de procesmanager door AI',
          storyType: 'Research',
          format: 'Document',
          formats: ['Presentatie', 'Document'],
          status: 'Afgerond',
          dateOrSprint: 'Sprint 1',
          summary:
            "Deskresearch naar wat generatieve en agentische AI verandert aan de kerntaken van een procesmanager, met per taak de kansen en de risico's.",
          links: SHARED_EVIDENCE.researchKerntaken.links,
          tag: 'Deskresearch',
        },
        {
          id: 'ev-lu1-2',
          title: 'Onderzoek: AI-functionaliteiten in n8n & Power Automate',
          storyType: 'Research',
          format: 'Document',
          formats: ['Presentatie', 'Document'],
          status: 'Afgerond',
          dateOrSprint: 'Sprint 1',
          summary:
            'Deskresearch naar de AI-functies in n8n en Microsoft Power Automate: welke processtap je ermee kunt verbeteren en welke tool het beste past. Conclusie: n8n.',
          links: SHARED_EVIDENCE.researchN8nPowerAutomate.links,
          tag: 'Deskresearch',
        },
        {
          id: "ev-lu1-3",
          title: "Onderzoek: Impact van AI op het rapportageproces van een vermogensbeheerder",
          storyType: "Research",
          format: "Document",
          formats: ["Presentatie", "Document"],
          status: "Afgerond",
          dateOrSprint: 'Sprint 3',
          summary:
            "Rapportageproces in 8 stappen, per stap bepaald of AI het overneemt, helpt of dat een mens het blijft doen. Onderbouwd met het AFM-onderzoek onder 323 vermogensbeheerders (2026) en gecheckt met een tweede bron.",
          links: SHARED_EVIDENCE.sprint3Research.links,
          tag: "Deskresearch",
        },
        {
          id: 'ev-lu1-4',
          title: 'Onderzoek: welke bedrijfsdata mag een procesmanager in een AI-tool zetten?',
          storyType: 'Research',
          format: 'Document',
          formats: ['Presentatie', 'Document'],
          status: 'Afgerond',
          dateOrSprint: 'Sprint 4',
          summary:
            'Als procesmanager moet je weten welke data je wel en niet in een AI-tool kunt zetten. Ik heb de accounttypes van Claude vergeleken, bedrijfsdata ingedeeld in groen, oranje en rood en dat toegepast op de RedPharma-opdracht.',
          links: SHARED_EVIDENCE.sprint4Research.links,
          tag: 'Deskresearch',
        },
      ],
    },
    {
      id: 'LU2',
      code: 'LU2',
      title:
        'Praktijkgerichte AI-oplossing ontwerpen, realiseren en presenteren',
      shortDescription:
        'Van probleemanalyse naar een werkend AI-gedreven prototype dat een concreet bedrijfskundig knelpunt oplost en aantoonbare waarde levert.',
      badgeColor: {
        bg: 'bg-cyan-500/10',
        text: 'text-cyan-700 dark:text-cyan-400',
        border: 'border-cyan-500/30',
        glow: 'group-hover:shadow-cyan-500/10',
      },
      criteria: [
        'Iteratief ontwerpproces volgens Agile/Scrum met heldere probleemdefinitie en user stories.',
        'Werkend functioneel prototype (Proof of Concept) met integratie van moderne AI-componenten.',
        'Duidelijke validatie van de oplossing met gebruikers of belanghebbenden uit de praktijk.',
        'Overtuigende presentatie en demonstratie van de toegevoegde bedrijfswaarde.',
      ],
      evidence: [
        {
          id: 'ev-lu2-1',
          title: 'Promptsjabloon voor procesanalyse, getest op een echt proces',
          storyType: 'User',
          format: 'Document',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 1',
          summary:
            'Een herbruikbaar promptsjabloon ontworpen en getest op een echt IT-incidentproces. De resultaten en stories staan op deze website.',
          links: SHARED_EVIDENCE.userPromptSjabloon.links,
          tag: 'Prototype',
        },
        {
          id: "ev-lu2-3",
          title: "RedPharma: digitaal verpakkingsprotocol met elektronische handtekening",
          storyType: "User",
          format: "Website",
          status: "Afgerond",
          dateOrSprint: 'Sprint 4',
          summary:
            "Eisen van RedPharma vastgelegd (45 eisen, met status en bewijs) en een app gebouwd waarin productiemedewerkers het verpakkingsprotocol van de tube op een tablet invullen en tekenen. Gebouwd met Claude en alleen met nepdata. Ik presenteer de app op 4 november op school.",
          tag: "Prototype",
        },
        {
          id: "ev-lu2-4",
          title: "RedPharma: merge-lijst automatisch inlezen en tablet kiezen",
          storyType: "User",
          format: "Website",
          status: "Afgerond",
          dateOrSprint: 'Sprint 5',
          summary:
            "De app leest nu zelf de merge-lijst in, zodat QA niets hoeft over te typen. De app past de lijst nooit aan en alleen QA kan een batch starten. Daarna staan de gegevens vast. Ik heb ook uitgezocht welke tablet het beste past op de werkvloer en daar een keuze voor gemaakt met een reden. Alles is getest met nepdata.",
          tag: "Prototype",
        },
        {
          id: "ev-lu2-5",
          title: "RedPharma: IQ-document voor de installatie op de server",
          storyType: "User",
          format: "Document",
          status: "Afgerond",
          dateOrSprint: 'Sprint 6',
          summary:
            "Uit een gesprek met RedPharma bleek dat eerst de validatie moet gebeuren. Daarom heb ik een IQ-document gemaakt: een lijst met controles of de app goed op de server wordt geïnstalleerd. Het formulier van RedPharma zelf is het voorbeeld, maar dan een stuk kleiner, omdat mijn app ook veel kleiner is. Elke controle hoort bij een eis uit de DQ.",
          tag: "Validatie",
        },
      ],
    },
    {
      id: 'LU3',
      code: 'LU3',
      title: 'Ethiek en verantwoord AI-gebruik beoordelen',
      shortDescription:
        'Toetsen van AI-toepassingen aan wettelijke kaders (zoals de EU AI Act), privacy, dataveiligheid, bias en maatschappelijke verantwoordelijkheid.',
      badgeColor: {
        bg: 'bg-emerald-500/10',
        text: 'text-emerald-700 dark:text-emerald-400',
        border: 'border-emerald-500/30',
        glow: 'group-hover:shadow-emerald-500/10',
      },
      criteria: [
        'Toepassing van ethische toetsingskaders (bijv. EU AI Act risicocategorieën, AVG/GDPR, IEEE ethische richtlijnen).',
        'Analyseren van potentiële risico’s rondom hallucinatie, bias, datalekken en leveranciersafhankelijkheid.',
        'Formuleren van concrete mitigerende maatregelen en "human-in-the-loop" ontwerpprincipes.',
        'Reflectie op de morele verantwoordelijkheid van de technisch bedrijfskundige.',
      ],
      evidence: [
        {
          id: 'ev-lu3-1',
          title: "Risico's van AI meegenomen in het onderzoek naar de procesmanager",
          storyType: 'Research',
          format: 'Document',
          formats: ['Presentatie', 'Document'],
          status: 'Afgerond',
          dateOrSprint: 'Sprint 1',
          summary:
            "Bij het onderzoek naar de kerntaken van de procesmanager niet alleen naar de kansen gekeken, maar ook naar de risico's, zoals wie verantwoordelijk blijft en hoe je controle houdt als AI taken overneemt.",
          links: SHARED_EVIDENCE.researchKerntaken.links,
          tag: "Risico's",
        },
        {
          id: 'ev-lu3-0',
          title: 'Beveiliging & privacy van de DEGIRO-koppeling',
          storyType: 'User',
          format: 'Website',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 2',
          summary:
            'Gecontroleerd of mijn n8n-server veilig genoeg is voor DEGIRO-data: n8n draait op mijn eigen server, zodat de data bij mij blijft, en de beleggingswebsite zit achter een wachtwoord.',
          links: SHARED_EVIDENCE.sprint2Beleggingen.links,
          tag: 'Privacy & veiligheid',
        },
        {
          id: "ev-lu3-2",
          title: "Risico's, privacy en menselijke controle bij weekrapport en Scout",
          storyType: "User",
          format: "Website",
          status: "Afgerond",
          dateOrSprint: 'Sprint 3',
          summary:
            "Weekrapport: de AI krijgt alleen namen en percentages, de cijfers komen uit code, het rapport meldt dat de tekst door AI is geschreven en geeft geen koop- of verkoopadvies (Wft, AVG). Scout: de AI maakt alleen concepten, een mens houdt de controle, en prompt injection is getest (OWASP).",
          links: SHARED_EVIDENCE.sprint2Beleggingen.links,
          tag: "Privacy & veiligheid",
        },
        {
          id: "ev-lu3-3",
          title: "Onderzoek: Bedrijfsdata in Claude, wat mag er wel en niet in een AI-tool?",
          storyType: "Research",
          format: "Document",
          formats: ["Presentatie", "Document"],
          status: "Afgerond",
          dateOrSprint: 'Sprint 4',
          summary:
            "Accounttypes van Claude vergeleken (Free/Pro/Max, Team, Enterprise en API) op training, bewaartermijn en verwerkersovereenkomst. Bedrijfsdata ingedeeld in groen, oranje en rood en getoetst aan de AVG. Wat bronnen niet bevestigen staat als \"te verifiëren\". Toegepast op mijn eigen opdracht.",
          links: SHARED_EVIDENCE.sprint4Research.links,
          tag: "Privacy & veiligheid",
          image: "/images/bewijs/sprint4-bedrijfsdata-in-claude.webp",
          imageAlt: "Eerste slide van de presentatie over bedrijfsdata in Claude",
        },
        {
          id: "ev-lu3-4",
          title: "Menselijke controle en audit trail in de RedPharma-app",
          storyType: "User",
          format: "Website",
          status: "Afgerond",
          dateOrSprint: 'Sprint 4',
          summary:
            "De app beslist niets zelf: alleen een mens tekent, controleert en geeft vrij. Wie een stap heeft uitgevoerd, mag die niet zelf controleren. QA beoordeelt afwijkingen. Een correctie kan alleen met een reden, de oude waarde blijft zichtbaar en de audit trail kan niemand aanpassen.",
          tag: "Human-in-the-loop",
        },
        {
          id: "ev-lu3-5",
          title: "Onbedoelde effecten van mijn RedPharma-app",
          storyType: "Research",
          format: "Document",
          status: "Afgerond",
          dateOrSprint: 'Sprint 5',
          summary:
            "Nagedacht over wat er onbedoeld mis kan gaan met mijn app en wie daar last van kan hebben, zoals collega's die niet zo handig zijn met computers. Ik kies één regel die dit voorkomt en zet die bij de eisen. De app beslist niets zelf en ik werk alleen met nepdata.",
          tag: "Onbedoelde effecten",
        },
        {
          id: "ev-lu3-6",
          title: "Wat wel en niet openbaar mag: portfolio, IQ en Sonos-app",
          storyType: "Learning",
          format: "Document",
          status: "Afgerond",
          dateOrSprint: 'Sprint 6',
          summary:
            "Mijn portfolio is openbaar, dus ik heb bij de documentatie over RedPharma bewust dingen weggelaten, zoals het adres van de demo, de demo-accounts en mijn vragen aan RedPharma. In de IQ zit een controle dat er geen nepdata meer in de app staat en dat wachtwoorden goed zijn afgeschermd. Bij de Sonos-app mogen alleen mijn huisgenoten en ik inloggen en staan er geen sleutels in de code.",
          links: [{ label: "Bekijk Documentatie", url: "#documentatie" }],
          tag: "Openbaar of niet",
        },
      ],
    },
    {
      id: 'LU4',
      code: 'LU4',
      title: 'AI-tools en technieken gebruiken',
      shortDescription:
        'Doelgericht en vaardig inzetten van state-of-the-art AI-modellen, prompt engineering, APIs en low-code/code integratietechnieken.',
      badgeColor: {
        bg: 'bg-amber-500/10',
        text: 'text-amber-700 dark:text-amber-400',
        border: 'border-amber-500/30',
        glow: 'group-hover:shadow-amber-500/10',
      },
      criteria: [
        'Geavanceerd gebruik van LLMs, API-integraties, embeddings of model-fine-tuning.',
        'Kritisch vergelijken van verschillende tools op basis van performance, kosten, latency en geschiktheid.',
        'Effectieve toepassing van prompt engineering (system prompts, few-shot prompting, structured outputs).',
        'Documentatie van technische keuzes en architectuurontwerp.',
      ],
      evidence: [
        {
          id: 'ev-lu4-1',
          title: 'Herbruikbaar promptsjabloon voor procesanalyse',
          storyType: 'User',
          format: 'Document',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 1',
          summary:
            'Werkend promptsjabloon dat AI vraagt om een bedrijfsproces te analyseren (stappen, knelpunten, verbeterpunten), getest op een voorbeeldproces en herbruikbaar in latere sprints.',
          links: SHARED_EVIDENCE.userPromptSjabloon.links,
          tag: 'Prompt engineering',
        },
        {
          id: 'ev-lu4-2',
          title: 'Portfoliowebsite gebouwd met AI Studio',
          storyType: 'User',
          format: 'Website',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 1',
          summary:
            'Deze portfoliowebsite zelf: gebouwd met AI Studio/vibe coding en doorontwikkeld met AI-ondersteuning, met per leeruitkomst een herkenbare sectie en navolgbare opbouw via GitHub/Vercel.',
          links: SHARED_EVIDENCE.userPortfolioSite.links,
          tag: 'AI-tool gebruik',
        },
        {
          id: 'ev-lu4-3',
          title: 'Automatische DEGIRO-import met n8n en Gmail',
          storyType: 'User',
          format: 'Website',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 2',
          summary:
            'n8n-workflow die een DEGIRO-bevestigingsmail via Gmail binnenhaalt, de gegevens eruit haalt en naar mijn beleggingswebsite stuurt.',
          links: [
            ...SHARED_EVIDENCE.sprint2N8nWorkflow.links,
            ...SHARED_EVIDENCE.sprint2Beleggingen.links,
          ],
          tag: 'Workflow-automatisering',
          image: '/images/bewijs/sprint2-n8n-workflow.png',
          imageAlt: 'Screenshot van de n8n-workflow: Gmail-trigger, mail parsen, order herkend?, naar website sturen of melding bij fout',
        },
        {
          id: 'ev-lu4-4',
          title: 'AI-chatbot op de portfoliowebsite',
          storyType: 'User',
          format: 'Website',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 2',
          summary:
            'AI-assistent op deze site die vragen beantwoordt over mijn leeruitkomsten, sprints en stories, met een server-side API-sleutel en een nette melding bij storing.',
          links: SHARED_EVIDENCE.sprint2Chatbot.links,
          tag: 'LLM-integratie',
        },
        {
          id: "ev-lu4-5",
          title: "Actuele koersen in euro's en wekelijks AI-weekrapport",
          storyType: "User",
          format: "Website",
          status: "Afgerond",
          dateOrSprint: 'Sprint 3',
          summary:
            "Koersen uit meerdere bronnen (Twelve Data, Finnhub, justETF, ECB-wisselkoers) met een reservebron. Elke zondagavond schrijft een n8n-workflow met Gemini een kort weekrapport voor mijn mail en de site.",
          links: SHARED_EVIDENCE.sprint2Beleggingen.links,
          tag: "Workflow-automatisering",
        },
        {
          id: "ev-lu4-6",
          title: "Scout: automatische leadbeoordeling in n8n",
          storyType: "User",
          format: "Document",
          status: "Afgerond",
          dateOrSprint: 'Sprint 3',
          summary:
            "n8n-workflow die 36 projectaanvragen beoordeelt met vaste labels (GA, TWIJFEL, NIET), een vast JSON-formaat en lage temperatuur. Bij GA staat een conceptmail klaar in Gmail.",
          tag: "LLM-integratie",
        },
        {
          id: "ev-lu4-7",
          title: "Bouwen met Claude, GitHub en Vercel: de RedPharma-app",
          storyType: "User",
          format: "Website",
          status: "Afgerond",
          dateOrSprint: 'Sprint 4',
          summary:
            "Claude als bouwpartner: opdracht geven, controleren, testen en fouten laten oplossen, zonder VS Code. De app (Next.js met een Postgres-database) staat online via Vercel en Neon, met 58 automatische testen. De opbouw is te volgen in GitHub.",
          tag: "AI-tool gebruik",
        },
        {
          id: "ev-lu4-8",
          title: "Tabletkeuze voor de werkvloer van RedPharma",
          storyType: "Research",
          format: "Document",
          status: "Afgerond",
          dateOrSprint: 'Sprint 5',
          summary:
            "Claude onderzoek laten doen naar welke tablet past op de werkvloer, met bronnen. Waar bronnen elkaar tegenspreken staat dat erbij. Eerste keuze is de Samsung Galaxy Tab Active5 Pro, met de Zebra ET401 als reserve.",
          tag: "AI-tool gebruik",
        },
        {
          id: "ev-lu4-9",
          title: "Claude als bouwpartner: IQ, portfolio en Sonos-app",
          storyType: "User",
          format: "Website",
          status: "Afgerond",
          dateOrSprint: 'Sprint 6',
          summary:
            "Claude heeft de IQ opgesteld op basis van het formulier van RedPharma. Daarna liet ik alles nalopen tegen de DQ en de code, en daar kwamen nog een paar fouten uit die we hebben verbeterd. Mijn portfolio heeft via Claude en GitHub een nieuwe layout en een kopje Documentatie gekregen. De Sonos-app heb ik helemaal met Claude gebouwd, met een koppeling naar Spotify en naar de Sonos-cloud. De developeraccounts heb ik zelf aangemaakt en ingesteld.",
          links: [{ label: "Bekijk Documentatie", url: "#documentatie" }],
          tag: "AI-tool gebruik",
        },
      ],
    },
    {
      id: 'LU5',
      code: 'LU5',
      title: 'Zelfstandig en zelfsturend werken',
      shortDescription:
        'Actief richting geven aan het eigen leerproces, effectief Scrum/Agile hanteren, feedback benutten en methodisch reflecteren.',
      badgeColor: {
        bg: 'bg-rose-500/10',
        text: 'text-rose-700 dark:text-rose-400',
        border: 'border-rose-500/30',
        glow: 'group-hover:shadow-rose-500/10',
      },
      criteria: [
        'Methodische planning en uitvoering van 8 tweewekelijkse sprints volgens Agile/Scrum principes.',
        'Formuleren van heldere doelen en stories per sprint (Research, User en Learning Stories).',
        'Actief ophalen, verwerken en documenteren van feedback van docenten, coaches en peers.',
        'Cyclische reflectie op eigen competentieontwikkeling en professionele groei.',
      ],
      evidence: [
        {
          id: 'ev-lu5-2',
          title: 'Planmatige werkwijze via Research-, User- en Learning Stories',
          storyType: 'Learning',
          format: 'Document',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 1',
          summary:
            'Iedere sprint methodisch gepland en uitgevoerd volgens Scrum/Agile: heldere Research-, User- en Learning Stories met acceptatie- en kwaliteitscriteria, zichtbaar in de sprint-tijdlijn.',
          links: [{ label: 'Bekijk sprint-aanpak', url: '#sprints' }],
          tag: 'Zelfsturing',
        },
        {
          id: 'ev-lu5-3',
          title: 'Deskresearch beleggingsapps & DEGIRO-koppeling',
          storyType: 'Research',
          format: 'Document',
          formats: ['Presentatie', 'Document'],
          status: 'Afgerond',
          dateOrSprint: 'Sprint 2',
          summary:
            'Eerst uitgezocht wat er al bestaat (apps en portfolio-trackers) en hoe DEGIRO-data binnen te halen is, daarna zelf gekozen wat ik ging bouwen en dat stap voor stap gemaakt.',
          links: SHARED_EVIDENCE.sprint2Research.links,
          tag: 'Zelfsturing',
        },
        {
          id: "ev-lu5-4",
          title: "Zelfstandig bouwen, testen en bijsturen",
          storyType: "User",
          format: "Website",
          status: "Afgerond",
          dateOrSprint: 'Sprint 3',
          summary:
            "Zelf bepaald wat ik bouwde, in kleine stappen met een test na elke stap. Werkte een koersbron niet, dan zocht ik een andere en maakte een reserve. Scope bewaakt: wat niet nodig was (presentatiemodus) heb ik laten vallen.",
          links: SHARED_EVIDENCE.sprint2Beleggingen.links,
          tag: "Zelfsturing",
        },
        {
          id: "ev-lu5-5",
          title: "RedPharma: eisen vastleggen, keuzes onderbouwen en afbakenen",
          storyType: "User",
          format: "Document",
          status: "Afgerond",
          dateOrSprint: 'Sprint 4',
          summary:
            "Zelf de opdracht opgepakt: 45 eisen in een lijst, 27 keuzes met de reden erbij en 19 vragen voor RedPharma over wat ik niet zelf kan beslissen. Afgebakend wat nu klaar is en wat later komt. Uren bijgehouden.",
          tag: "Zelfsturing",
        },
        {
          id: 'ev-lu5-6',
          title: 'RedPharma: zelf keuzes maken en vastleggen waarom',
          storyType: 'User',
          format: 'Document',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 5',
          summary:
            'Ik maak de keuzes zelf en schrijf op waarom, zodat ik later nog weet waarom iets zo is. Ik houd mijn uren bij. Het lastigste punt: de app moet straks op de eigen server van RedPharma draaien. Daar ben ik in deze sprint nog niet aan toegekomen.',
          tag: 'Zelfsturing',
        },
        {
          id: 'ev-lu5-1',
          title: 'Sprint-logboek met planning, zelfevaluatie en reflectie',
          storyType: 'Learning',
          format: 'Document',
          status: 'Afgerond',
          dateOrSprint: 'Sprint 1 t/m 6',
          summary:
            'Per sprint houd ik in een Excel-logboek bij welke stories ik plan, hoe ik mezelf per leeruitkomst inschat en wat ik heb geleerd. Het logboek lever ik elke sprint in via Canvas.',
          tag: 'Zelfsturing',
        },
        {
          id: "ev-lu5-7",
          title: "Feedback gebruikt: documentatie van mijn RedPharma-project",
          storyType: "Learning",
          format: "Document",
          status: "Afgerond",
          dateOrSprint: 'Sprint 6',
          summary:
            "Na de vorige sprint kreeg ik als feedback dat ik zelf niet goed wist waar ik het over had binnen mijn RedPharma-project. Dat klopte. Daarom staat er nu op mijn portfolio een kopje Documentatie met alle uitleg en processchema's bij elkaar, zodat ik daarop kan terugvallen. Aan de app zelf heb ik deze sprint minder gedaan. Dat vind ik niet erg, want de volgende stap, de validatie, ligt nu klaar.",
          links: [{ label: "Bekijk Documentatie", url: "#documentatie" }],
          tag: "Feedback",
        },
      ],
    },
  ],

  projects: [
    {
      id: 'proj-redpharma',
      title: 'RedPharma e-protocollen',
      status: 'In ontwikkeling',
      sprint: 'Sprint 4 – 6',
      description:
        'Een webapp waarmee productiemedewerkers van RedPharma het verpakkingsprotocol op een tablet invullen en tekenen, in plaats van op papier. Met een eigen code per handtekening, controle door een tweede persoon, vrijgave door QA en een audit trail die niemand kan aanpassen. De app leest de merge-lijst zelf in. Gebouwd met Claude en getest met nepdata. Voor de overstap naar de eigen server van RedPharma heb ik een IQ-document gemaakt en uitgezocht wat er moet veranderen. Volgende stap: de validatie en de verhuizing zelf.',
      learningOutcomes: ['LU2', 'LU3', 'LU4', 'LU5'],
      techStack: ['Claude', 'Next.js', 'Postgres', 'GitHub', 'Vercel (prototype)'],
      demoUrl: undefined,
      githubUrl: undefined,
      docsUrl: '#documentatie',
      note: 'Besloten opdracht, daarom geen openbare link naar de app.',
    },
    {
      id: 'proj-beleggingen',
      title: 'Beleggingswebsite met automatische DEGIRO-import',
      status: 'On hold',
      sprint: 'Sprint 2 – 3',
      description:
        'Mijn eigen beleggingswebsite. Uitgevoerde DEGIRO-orders komen automatisch binnen via Gmail en n8n. De site toont actuele koersen in euro\'s en elke zondag schrijft een n8n-workflow met Gemini een kort weekrapport. De site zit achter een wachtwoord. Sinds november ligt dit project stil, omdat ik me richt op RedPharma.',
      learningOutcomes: ['LU3', 'LU4', 'LU5'],
      techStack: ['n8n', 'Gmail', 'Gemini', 'Supabase', 'Vercel'],
      demoUrl: 'https://beleggingen-seven.vercel.app/',
      githubUrl: undefined,
    },
    {
      id: 'proj-scout',
      title: 'Scout: leads automatisch beoordelen',
      status: 'Afgerond',
      sprint: 'Sprint 3',
      description:
        'Een n8n-workflow die 36 projectaanvragen beoordeelt met vaste labels (GA, TWIJFEL of NIET) en een korte uitleg. Bij GA staat een conceptmail klaar in Gmail. De AI verstuurt zelf niets, een mens houdt de controle. Ik heb ook getest of de AI te misleiden is met een slimme tekst (prompt injection).',
      learningOutcomes: ['LU3', 'LU4'],
      techStack: ['n8n', 'Gemini', 'Gmail'],
      demoUrl: undefined,
      githubUrl: undefined,
    },
    {
      id: 'proj-sonos',
      title: 'Sonos-app voor in huis',
      status: 'Afgerond',
      sprint: 'Sprint 6',
      description:
        'Een eigen webapp waarmee mijn huisgenoten en ik al onze Sonos-speakers vanuit één plek bedienen: een kamer kiezen, het volume regelen en muziek starten en stoppen. De app staat online en werkt ook als er thuis geen server aanstaat. Als mijn MacBook open is, komen er extra functies bij, zoals Spotify zoeken en de wachtrij. Helemaal met Claude gebouwd, met een koppeling naar Spotify en de Sonos-cloud. Alleen wij kunnen inloggen.',
      learningOutcomes: ['LU3', 'LU4'],
      techStack: ['Claude', 'Spotify API', 'Sonos API', 'GitHub', 'Vercel'],
      demoUrl: undefined,
      githubUrl: undefined,
      note: 'Alleen voor mij en mijn huisgenoten, daarom geen openbare link.',
    },
  ],

  sprints: [
    {
      sprintNumber: 1,
      title: 'Start: onderzoek en portfoliosite',
      period: 'Week 1 - 2',
      theme: 'Prompting & diepgaand onderzoek, vibe coding: van idee naar portfoliowebsite',
      researchStories: {
        linkedLUs: ['LU1', 'LU4'],
        stories: [
          {
            role: 'student Technische Bedrijfskunde',
            goal: 'via deskresearch onderzoeken welke kerntaken van een procesmanager gaan veranderen door generatieve AI',
            value: 'ik onderbouwd kan bepalen welke kennis en vaardigheden ik verder moet ontwikkelen.',
            status: 'Afgerond',
            linkedLUs: ['LU1'],
            evidenceLinks: SHARED_EVIDENCE.researchKerntaken.links,
            acceptanceCriteria: [
              'Minimaal 3 kerntaken van een procesmanager zijn geïdentificeerd en onderzocht',
              'Per kerntaak zijn de kansen én risico\'s van AI beschreven',
              'De resultaten zijn verwerkt in één overzichtelijk eindproduct (bv. een impactoverzicht)',
            ],
            qualityCriteria: [
              'Minimaal 5 betrouwbare, herleidbare bronnen gebruikt (APA 7)',
              'Gebruikte prompt/onderzoeksaanpak is kort beschreven',
              'Elke kerntaak is op dezelfde manier beoordeeld, zodat resultaten vergelijkbaar zijn',
            ],
          },
          {
            role: 'student Technische Bedrijfskunde',
            goal: 'via deskresearch onderzoeken welke AI-functionaliteiten beschikbaar zijn binnen n8n en Power Automate',
            value: 'ik onderbouwd kan bepalen hoe ik deze tools in de toekomst effectiever kan inzetten.',
            status: 'Afgerond',
            linkedLUs: ['LU1', 'LU4'],
            evidenceLinks: SHARED_EVIDENCE.researchN8nPowerAutomate.links,
            acceptanceCriteria: [
              'Voor beide tools is onderzocht welke AI-functionaliteiten beschikbaar zijn',
              'Per functionaliteit is beschreven welk type processtap hiermee geautomatiseerd of verbeterd kan worden',
              'Onderzoek eindigt met een vergelijking en een conclusie welke AI-mogelijkheid het meest waardevol is voor jou',
            ],
            qualityCriteria: [
              'Minimaal 5 betrouwbare bronnen gebruikt (bv. officiële documentatie), APA 7 verwijzingen',
              'Beide tools zijn op dezelfde criteria vergeleken',
              'Gebruikte prompt/onderzoeksaanpak is kort beschreven',
            ],
          },
        ],
      },
      userStories: {
        linkedLUs: ['LU4', 'LU5'],
        stories: [
          {
            role: 'student',
            goal: 'met AI Studio/Lovable een eigen portfoliowebsite bouwen',
            value: 'ik daar mijn bewijs per leeruitkomst op kan verzamelen.',
            status: 'Afgerond',
            linkedLUs: ['LU4', 'LU5'],
            evidenceLinks: SHARED_EVIDENCE.userPortfolioSite.links,
            acceptanceCriteria: [
              'De website is online en heeft per leeruitkomst een eigen, herkenbare sectie',
              'Bewijsstukken (documenten, links, screenshots) kunnen per leeruitkomst worden toegevoegd en bekeken',
              'Elk bewijsstuk is via een directe link te bereiken',
            ],
            qualityCriteria: [
              'Website functioneert zonder fouten, op laptop én mobiel',
              'Indeling is consistent en ook voor een buitenstaander te begrijpen',
              'Opbouw is via versiebeheer (Github/Vercel) navolgbaar',
            ],
          },
          {
            role: 'procesmanager',
            goal: 'een herbruikbaar promptsjabloon ontwikkelen waarmee ik AI kan inzetten om processen te analyseren',
            value: 'ik dit sjabloon in latere sprints steeds opnieuw kan gebruiken.',
            status: 'Afgerond',
            linkedLUs: ['LU4'],
            evidenceLinks: SHARED_EVIDENCE.userPromptSjabloon.links,
            acceptanceCriteria: [
              'Er is een werkend promptsjabloon dat AI vraagt om een proces te analyseren (stappen, knelpunten, verbeterpunten)',
              'Het sjabloon is minimaal 1 keer getest op een voorbeeldproces',
              'Het resultaat van die test is bijgevoegd als bewijs',
            ],
            qualityCriteria: [
              'Het sjabloon is duidelijk opgebouwd (rol, context, vraag, gewenste output)',
              'Kort toegelicht waarom deze opbouw goed werkt (welke prompttechniek toegepast is)',
            ],
          },
        ],
      },
      learningStories: {
        linkedLUs: ['LU5'],
        stories: [
          {
            role: 'student',
            goal: 'eerste leerervaringen en methodische reflectie vormgeven',
            value: 'ik doelgericht kan bijsturen in de opvolgende sprints.',
            status: 'Afgerond',
            linkedLUs: ['LU5'],
            evidenceNote:
              'Mijn zelfevaluatie en reflectie staan in mijn sprint-logboek, dat ik via Canvas inlever.',
          },
        ],
      },
    },
    {
      sprintNumber: 2,
      title: 'Beleggingswebsite en DEGIRO-koppeling',
      period: 'Week 3 - 4',
      theme: 'AI-ondersteund programmeren (IDE, GitHub) & LLM\'s integreren in eigen applicaties',
      researchStories: {
        linkedLUs: ['LU5'],
        stories: [
          {
            role: 'student Technische Bedrijfskunde',
            goal: 'via deskresearch onderzoeken welke beleggingsapps en portfolio-trackers er zijn, wat ze niet kunnen en hoe ik transactiedata uit DEGIRO kan binnenhalen',
            value: 'ik onderbouwd kan bepalen welke functies mijn eigen beleggingswebsite krijgt.',
            status: 'Afgerond',
            linkedLUs: ['LU5'],
            evidenceLinks: SHARED_EVIDENCE.sprint2Research.links,
            acceptanceCriteria: [
              'Minimaal 4 bestaande apps of tools zijn vergeleken op wat ze wel en niet kunnen (o.a. AI, uitleg van eigen beslissingen, koppeling met broker).',
              'De manieren om DEGIRO-data binnen te halen zijn vergeleken (bevestigingsmail via Gmail, CSV-export, onofficiële API) en er is één gekozen.',
              'Het onderzoek eindigt met 3 functies die ik ga bouwen en waarom.',
            ],
            qualityCriteria: [
              'Minimaal 5 betrouwbare bronnen gebruikt (bv. officiële documentatie en helpdesk), APA 7 verwijzingen.',
              'Alle apps en opties zijn op dezelfde criteria beoordeeld.',
              'Onderzoeksaanpak is kort beschreven.',
            ],
          },
        ],
      },
      userStories: {
        linkedLUs: ['LU3', 'LU4'],
        stories: [
          {
            role: 'belegger',
            goal: 'een eerste versie van een beleggingswebsite met een overzicht van mijn transacties per aandeel',
            value: 'ik op één plek zie wat ik heb gekocht en verkocht.',
            status: 'Afgerond',
            linkedLUs: ['LU4', 'LU3'],
            evidenceLinks: SHARED_EVIDENCE.sprint2Beleggingen.links,
            acceptanceCriteria: [
              'De website is online en toont een startpagina met bovenaan: totale waarde, resultaat (winst/verlies) en aantal aandelen; ingelegd bedrag alleen als de data dat toelaat.',
              'De startpagina toont een verdeling per aandeel (grafiek), een waardeverloop-grafiek over tijd en de laatste transacties.',
              'Het transactieoverzicht toont per transactie datum, aandeel, kopen/verkopen, aantal en prijs; kopen groen, verkopen rood.',
              'Je kunt filteren op aandeel, zoeken op naam en sorteren op datum (nieuwste eerst).',
              'De website werkt op mobiel en desktop.',
              'Voor v1: demodata of een paar eigen transacties (CSV). Pagina per aandeel, beleggingsdagboek, chatbot en automatische import volgen later.',
            ],
            qualityCriteria: [
              'De site is afgeschermd (inlog) of toont alleen demodata (AVG).',
              'Tekst en contrast voldoen aan WCAG 2.2 AA.',
              'Opbouw is navolgbaar via GitHub/Vercel.',
              'Rustige, moderne uitstraling: veel wit, weinig kleuren, duidelijke lettergroottes. Dark mode is een bonus, geen vereiste voor v1.',
            ],
          },
          {
            role: 'belegger',
            goal: 'dat mijn uitgevoerde DEGIRO-orders automatisch via Gmail en n8n op mijn website komen',
            value: 'ik geen handwerk heb.',
            status: 'Afgerond',
            linkedLUs: ['LU4', 'LU3'],
            evidenceLinks: [
              ...SHARED_EVIDENCE.sprint2N8nWorkflow.links,
              ...SHARED_EVIDENCE.sprint2Beleggingen.links,
            ],
            acceptanceCriteria: [
              'Een nieuwe bevestigingsmail van DEGIRO verschijnt automatisch als transactie op de website.',
              'Dezelfde mail wordt nooit twee keer verwerkt.',
              'Een mail die niet herkend wordt, geeft een melding en breekt niets.',
            ],
            qualityCriteria: [
              'n8n leest alleen mails van de DEGIRO-afzender (minimale toegang tot mijn mailbox).',
              'Er staan geen sleutels of persoonsgegevens in de workflow-export of op het openbare portfolio.',
              'Getest met minimaal 3 mails, waaronder 1 die niet herkend wordt.',
            ],
          },
          {
            role: 'bezoeker van mijn portfolio-website (bv. docent of assessor)',
            goal: 'vragen stellen aan een AI-assistent over mijn leeruitkomsten, sprints en stories',
            value: 'ik sneller vind wat ik zoek.',
            status: 'Afgerond',
            linkedLUs: ['LU4'],
            evidenceLinks: SHARED_EVIDENCE.sprint2Chatbot.links,
            acceptanceCriteria: [
              'De chatbot staat op mijn portfolio-website en beantwoordt vragen over mijn leeruitkomsten, sprints en stories (bv. "welk bewijs is er voor LU4?") op basis van de inhoud van de site.',
              'Bij een vraag waar de site het antwoord niet op heeft, zegt de bot dat hij het niet weet en verzint niets.',
              'Bij een storing toont de bot een nette melding.',
            ],
            qualityCriteria: [
              'De bot meldt dat het AI is en dat antwoorden fout kunnen zijn.',
              'API-sleutel staat alleen server-side (OWASP API Security Top 10) en de bot gebruikt alleen publieke portfolio-inhoud, geen privégegevens.',
              'Getest met minimaal 5 vragen, waaronder 1 buiten het onderwerp en 1 waarvan het antwoord niet in de site staat.',
            ],
          },
        ],
      },
      learningStories: {
        linkedLUs: ['LU5'],
        stories: [],
      },
    },
    {
      sprintNumber: 3,
      title: 'Koersen, weekrapport en Scout',
      period: 'Week 5 - 6',
      theme: 'Procesautomatisering met no-code workflows & machine learning/neurale netwerken',
      researchStories: {
        linkedLUs: ['LU1', 'LU3'],
        stories: [
          {
            role: "toekomstig procesmanager",
            goal: "weten welke impact AI heeft op het rapportageproces van een vermogensbeheerder",
            value: "ik onderbouwd kan beoordelen welke taken AI kan overnemen en welke mensenwerk blijven.",
            status: "Afgerond",
            linkedLUs: ["LU1", "LU3"],
            evidenceLinks: SHARED_EVIDENCE.sprint3Research.links,
            acceptanceCriteria: [
              "Het rapportageproces staat in stappen: wat er gebeurt en wie het doet.",
              "Bij elke stap staat of AI het overneemt, helpt of dat een mens het moet doen, met een korte reden.",
              "Een tabel vergelijkt mijn AI-weekrapport met een rapport dat ik zelf maak: hoeveel tijd het kost en hoeveel fouten erin zitten.",
              "Een conclusie van maximaal 1 A4: kansen, risico's en wat mensenwerk blijft.",
            ],
            qualityCriteria: [
              "Minimaal 3 betrouwbare bronnen, netjes vermeld (APA 7), waaronder het AI-rapport van AFM en DNB (2024).",
              "Wat de AI heeft gevonden, is gecheckt met een tweede AI-tool of een andere bron.",
              "De conclusie is goed te volgen en eindigt in een duidelijk oordeel.",
            ],
          },
        ],
      },
      userStories: {
        linkedLUs: ['LU3', 'LU4', 'LU5'],
        stories: [
          {
            role: "belegger",
            goal: "de actuele waarde van mijn aandelen en ETF's in euro's zien",
            value: "ik weet hoeveel mijn portefeuille nu echt waard is.",
            status: "Afgerond",
            linkedLUs: ["LU4", "LU5"],
            evidenceLinks: SHARED_EVIDENCE.sprint2Beleggingen.links,
            acceptanceCriteria: [
              "Elke positie toont de huidige koers. Lukt dat niet, dan staat er dat het de laatste aankoopprijs is.",
              "Koersen in dollars zijn omgerekend naar euro's (wisselkoers van de ECB).",
              "De site laat zien wanneer de koersen voor het laatst zijn bijgewerkt. Elke werkdag na beurssluiting gebeurt dat vanzelf.",
              "Per aandeel is er een grafiek met mijn koop- en verkoopmomenten.",
            ],
            qualityCriteria: [
              "Je ziet altijd hoe actueel de gegevens zijn (principe van Nielsen: laat zien wat het systeem doet).",
              "De site blijft binnen de gratis limiet van de koersbron (8 per minuut, 800 per dag).",
              "Alles is goed te lezen, ook op mijn telefoon (toegankelijkheidsregels WCAG).",
            ],
          },
          {
            role: "belegger",
            goal: "elke week een kort AI-rapport over mijn portefeuille in mijn mail en op mijn website",
            value: "ik zonder zelf te zoeken weet wat er die week veranderde.",
            status: "Afgerond",
            linkedLUs: ["LU4", "LU3"],
            evidenceLinks: SHARED_EVIDENCE.sprint2Beleggingen.links,
            acceptanceCriteria: [
              "Elke zondagavond staat het rapport in mijn mail en op het tabblad Weekrapport.",
              "Het rapport laat zien wat er die week het meest steeg en daalde, hoe mijn geld verdeeld is en wat er per positie veranderde.",
              "Ontbreekt er data, dan staat dat in het rapport. Ontbreekt er veel, dan toont het rapport geen weekpercentage.",
              "Gaat er iets mis, dan krijg ik een foutmelding per mail.",
            ],
            qualityCriteria: [
              "Het rapport geeft geen advies om te kopen of te verkopen en doet geen voorspellingen (anders is het beleggingsadvies, Wft).",
              "De AI krijgt alleen namen en percentages, geen bedragen of aantallen (privacy, AVG).",
              "De cijfers komen uit code, niet van de AI. Het rapport zegt dat de tekst door AI is geschreven (EU-richtlijnen voor betrouwbare AI).",
            ],
          },
          {
            role: "medewerker van Scout",
            goal: "dat binnenkomende projectaanvragen automatisch worden beoordeeld en afgehandeld",
            value: "ik minder tijd kwijt ben aan handmatig beoordelen en de beoordeling niet per persoon verschilt.",
            status: "Afgerond",
            linkedLUs: ["LU4", "LU3"],
            acceptanceCriteria: [
              "Alle 36 leads zijn verwerkt. Elke lead krijgt één label (GA, TWIJFEL of NIET) met een uitleg van 1 of 2 zinnen.",
              "Bij GA staat een conceptmail klaar in Gmail (niet verstuurd). Bij TWIJFEL gaat een mail naar de accountmanager. Bij NIET wordt de lead alleen opgeslagen.",
              "Tabblad Uitvoer heeft 36 regels met label, uitleg en wat er daarna gebeurt. De lijst met leads is niet veranderd.",
              "De workflow draait in n8n en kan met één klik opnieuw, zonder dubbele regels.",
            ],
            qualityCriteria: [
              "De AI kiest alleen uit de vaste labels en antwoordt altijd in hetzelfde vaste formaat (JSON). Temperatuur: 0 voor het label, 0,7 voor de mail.",
              "De AI mag niets zelf versturen: mails blijven concept (anders krijgt de AI te veel rechten, OWASP LLM06).",
              "Ik heb getest of iemand de AI kan misleiden met een slimme tekst in een aanvraag (prompt injection), met L-024 en L-025. Ik beschrijf 2 maatregelen en wat die kosten (OWASP LLM01).",
            ],
          },
        ],
      },
      learningStories: {
        linkedLUs: ['LU5'],
        stories: [],
      },
    },
    {
      sprintNumber: 4,
      title: 'Bedrijfsdata in Claude en start RedPharma',
      period: 'Week 7 - 8',
      theme: 'Geavanceerde AI-workflows (n8n, agents) & AI-oplossingen specificeren en afbakenen',
      researchStories: {
        linkedLUs: ['LU3'],
        stories: [
          {
            role: "student",
            goal: "weten welke bedrijfsdata ik wel en niet in Claude mag zetten",
            value: "ik onderbouwd kan kiezen welke data ik gebruik in mijn minoropdracht en later in de praktijk.",
            status: "Afgerond",
            linkedLUs: ["LU3"],
            evidenceLinks: SHARED_EVIDENCE.sprint4Research.links,
            acceptanceCriteria: [
              "Minimaal 3 accounttypes zijn vergeleken (Free/Pro/Max, Team/Enterprise, API) op training, bewaartermijn en verwerkersovereenkomst.",
              "Bedrijfsdata is ingedeeld in groen, oranje en rood, met minimaal 3 voorbeelden per kleur.",
              "Er is een conclusie: welke data wel en niet in Claude, per accounttype.",
              "De conclusie is toegepast op mijn eigen opdracht, met concrete vervolgstappen.",
            ],
            qualityCriteria: [
              "Elke bewering over dataverwerking is herleidbaar naar een officiële Anthropic-bron, met de datum waarop ik het controleerde (3 nov 2026).",
              "De indeling past bij de AVG: wat is een persoonsgegeven (art. 4) en wanneer is een verwerkersovereenkomst nodig (art. 28).",
              "Bronnen van derden die elkaar tegenspreken of niet officieel bevestigd zijn, staan als \"te verifiëren\" in het onderzoek.",
            ],
          },
        ],
      },
      userStories: {
        linkedLUs: ['LU2', 'LU3', 'LU4', 'LU5'],
        stories: [
          {
            role: "productiemedewerker van RedPharma",
            goal: "het verpakkingsprotocol van de tube op een tablet invullen en ondertekenen",
            value: "ik niet meer op papier hoef te werken en altijd te zien is wie welke stap heeft getekend.",
            status: "Afgerond",
            linkedLUs: ["LU2", "LU4"],
            evidenceNote:
              "Besloten opdracht van een bedrijf, daarom geen openbare link. Er is alleen nepdata gebruikt. De app laat ik zien tijdens de presentatie op school (4 november).",
            acceptanceCriteria: [
              "Het tube-protocol (M7.5-3) staat digitaal in de app, met dezelfde stappen als het Word-protocol.",
              "Ik meld me aan met naam en wachtwoord en teken elke stap met mijn naam en een eigen code van 4 cijfers.",
              "Bij stappen die een tweede persoon moet controleren, kan ik mijn eigen werk niet zelf controleren.",
              "Aan het eind kan ik het protocol als PDF opslaan.",
            ],
            qualityCriteria: [
              "Er is alleen nepdata gebruikt. De echte merge-lijst staat niet in de app en niet in Claude (zie de research story over bedrijfsdata).",
              "De app is makkelijk te gebruiken op een tablet: grote knoppen, en status in kleur, icoon én tekst.",
              "De opbouw is te volgen via GitHub en Vercel, en de automatische testen slagen.",
            ],
          },
          {
            role: "QA-medewerker van RedPharma",
            goal: "afwijkingen en correcties kunnen beoordelen en het protocol zelf vrijgeven",
            value: "de mens de laatste keuze houdt en alles terug te vinden is.",
            status: "Afgerond",
            linkedLUs: ["LU3", "LU2"],
            evidenceNote:
              "Besloten opdracht van een bedrijf, daarom geen openbare link. De werking is te zien in de demo met nepdata tijdens de presentatie op school (4 november).",
            acceptanceCriteria: [
              "Een afwijkende keuze moet eerst door QA worden beoordeeld.",
              "Een correctie kan alleen met een reden. De oude waarde blijft zichtbaar.",
              "De audit trail laat zien wie wat wanneer deed en kan door niemand worden aangepast.",
              "QA geeft het protocol vrij met een wachtwoord.",
            ],
            qualityCriteria: [
              "De app beslist niets zelf: alleen een mens tekent, controleert en geeft vrij.",
              "Er wordt niets overschreven of verwijderd: alles wat gewijzigd is, blijft terug te vinden.",
              "De regels komen uit de eisen van RedPharma (DQ-formulier en URS).",
            ],
          },
          {
            role: "student",
            goal: "de eisen van RedPharma vastleggen en duidelijk afbakenen wat de app wel en nog niet kan",
            value: "RedPharma en mijn docent snel zien wat er klaar is en wat nog moet.",
            status: "Afgerond",
            linkedLUs: ["LU2", "LU5"],
            evidenceNote:
              "Bewijs volgt na de presentatie op school op 4 november.",
            acceptanceCriteria: [
              "Alle 45 eisen (URS) staan in een lijst met status en bewijs.",
              "Er is een lijst met vragen voor RedPharma en een lijst met mijn keuzes, met de reden erbij.",
              "Er staat duidelijk wat nog niet gebouwd is (bijvoorbeeld het uploaden van de merge-lijst en de beheerschermen).",
              "Op 4 november laat ik de app zien in de presentatiemodus.",
            ],
            qualityCriteria: [
              "De lijsten zijn te begrijpen voor iemand zonder IT-achtergrond.",
              "De demo gebruikt alleen nepdata en slaat niets op.",
              "Ik werk zelfstandig aan de opdracht en houd mijn uren bij.",
            ],
          },
        ],
      },
      learningStories: {
        linkedLUs: ['LU4', 'LU5'],
        stories: [],
      },
    },
    {
      sprintNumber: 5,
      title: 'RedPharma: merge-lijst en tabletkeuze',
      period: 'Week 9 - 10',
      theme: 'Verantwoord AI-gebruik: ethiek en duurzaamheid & posterpresentatie',
      researchStories: {
        linkedLUs: ['LU3', 'LU4'],
        stories: [
          {
            role: "student",
            goal: "weten wat er onbedoeld mis kan gaan met mijn RedPharma-app",
            value: "ik de app daarop kan aanpassen.",
            status: "Afgerond",
            linkedLUs: ["LU3"],
            evidenceNote: "Besloten opdracht van een bedrijf, daarom geen openbare link.",
            acceptanceCriteria: [
              "Ik beschrijf wat de app moet doen en voor wie.",
              "Ik noem minimaal 5 dingen die onbedoeld mis kunnen gaan en wie dat raakt.",
              "Ik kies één regel die dit voorkomt en zet die bij de eisen.",
            ],
            qualityCriteria: [
              "Ik gebruik de les over bedoelde en onbedoelde effecten als bron.",
              "Ik bespreek het met een medestudent.",
            ],
          },
          {
            role: "student",
            goal: "weten welke tablet het beste past op de werkvloer van RedPharma",
            value: "ik een goede keuze kan maken voor de app.",
            status: "Afgerond",
            linkedLUs: ["LU4", "LU2"],
            evidenceNote: "Besloten opdracht van een bedrijf, daarom geen openbare link.",
            acceptanceCriteria: [
              "Ik beschrijf waar de tablet aan moet voldoen, zoals stevig, schoon te maken en een camera voor foto's.",
              "Ik vergelijk minimaal twee tablets.",
              "Ik kies één tablet en leg uit waarom.",
            ],
            qualityCriteria: [
              "Ik gebruik bronnen, zoals de regels voor computersystemen in de farmacie.",
              "Waar bronnen elkaar tegenspreken, zet ik dat erbij.",
            ],
          },
        ],
      },
      userStories: {
        linkedLUs: ['LU2', 'LU4'],
        stories: [
          {
            role: "QA-medewerker van RedPharma",
            goal: "dat batches uit de merge-lijst vanzelf in de app staan",
            value: "ik niets hoef over te typen.",
            status: "Afgerond",
            linkedLUs: ["LU2", "LU4"],
            evidenceNote: "Besloten opdracht van een bedrijf, daarom geen openbare link. Er is alleen nepdata gebruikt.",
            acceptanceCriteria: [
              "De app leest de lijst zelf en past hem nooit aan.",
              "Ik zie per rij of die klaar is om te starten.",
              "Alleen QA kan een batch starten.",
            ],
            qualityCriteria: [
              "Er is alleen nepdata gebruikt.",
              "De automatische testen slagen.",
            ],
          },
          {
            role: "QA-medewerker van RedPharma",
            goal: "een melding krijgen als een protocol klaar is",
            value: "ik niet zelf hoef te zoeken.",
            status: "Afgerond",
            linkedLUs: ["LU4", "LU5"],
            evidenceNote: "Besloten opdracht van een bedrijf, daarom geen openbare link.",
            acceptanceCriteria: [
              "Ik krijg een melding zodra een protocol klaar is.",
              "In de melding staan het protocol en de batchcode.",
              "Als de melding mislukt, gaat de app niet kapot.",
            ],
            qualityCriteria: [
              "De koppeling is beveiligd en er staat geen wachtwoord in de code.",
              "Ik test alleen met nepdata.",
            ],
          },
        ],
      },
      learningStories: {
        linkedLUs: ['LU4', 'LU5'],
        stories: [],
      },
    },
    {
      sprintNumber: 6,
      title: 'RedPharma: IQ-document, documentatie en Sonos-app',
      period: 'Week 11 - 12',
      theme: 'AI-agents en multi-agent systemen & design thinking voor AI-oplossingen',
      researchStories: {
        linkedLUs: ['LU1', 'LU3'],
        stories: [
          {
            role: "student",
            goal: "weten wat er nodig is om mijn app van Vercel naar de server van RedPharma te verhuizen",
            value: "ik goed voorbereid het gesprek met hun IT in kan.",
            status: "Afgerond",
            linkedLUs: ["LU2", "LU4"],
            evidenceLinks: [{ label: "Bekijk Documentatie", url: "#documentatie" }],
            acceptanceCriteria: [
              "Ik kijk zelf op de server welke Windows-versie en welke database erop staan, en hoeveel ruimte er vrij is.",
              "Ik zet op een rij wat er aan de app moet veranderen, bijvoorbeeld omdat er SQL Server op staat en mijn app nu Postgres gebruikt.",
              "Ik maak een lijst met wat IT moet regelen en wat ik zelf kan doen.",
              "De uitleg staat bij Documentatie op mijn portfolio.",
            ],
            qualityCriteria: [
              "Ik verander niets op de server zonder overleg met IT.",
              "Er gaan geen bestanden van de server naar mijn laptop of naar Claude.",
            ],
          },
        ],
      },
      userStories: {
        linkedLUs: ['LU2', 'LU4'],
        stories: [
          {
            role: "QA-medewerker van RedPharma",
            goal: "een IQ-document voor de e-protocollen-app",
            value: "we straks kunnen controleren of de app goed op onze server wordt geïnstalleerd.",
            status: "Afgerond",
            linkedLUs: ["LU2", "LU3"],
            evidenceNote: "Besloten opdracht van een bedrijf, daarom geen openbare link.",
            acceptanceCriteria: [
              "De IQ gebruikt hetzelfde formulier als de IQ van Blending, maar dan voor mijn app en een stuk kleiner.",
              "Elke controle in de IQ hoort bij een eis uit de DQ (U001 t/m U045).",
              "Alles over hoe de app werkt (inloggen, paraferen, vrijgeven) gaat door naar de OQ en PQ.",
            ],
            qualityCriteria: [
              "Ik heb de IQ nagelopen tegen de DQ, het validatieprotocol en de code van de app.",
              "Ik bespreek de IQ met RedPharma voordat de app op de server komt.",
            ],
          },
          {
            role: "bewoner van mijn studentenhuis",
            goal: "al onze Sonos-speakers met één eigen webapp bedienen",
            value: "mijn huisgenoten en ik de oude en nieuwe speakers vanuit één plek kunnen regelen.",
            status: "Afgerond",
            linkedLUs: ["LU4", "LU3"],
            evidenceNote: "Alleen voor mij en mijn huisgenoten, daarom geen openbare link.",
            acceptanceCriteria: [
              "Ik heb een Spotify- en een Sonos-developeraccount aangemaakt en gekoppeld aan de app.",
              "De app staat online en werkt zonder dat er thuis een server aan hoeft te staan.",
              "Ik kan een kamer kiezen, het volume regelen en muziek starten en stoppen.",
              "Als mijn MacBook open is, werkt die als bridge en komen er extra functies bij, zoals Spotify zoeken en de wachtrij.",
            ],
            qualityCriteria: [
              "Alleen mijn huisgenoten en ik kunnen inloggen.",
              "Er staan geen wachtwoorden of sleutels in de code.",
              "De app werkt goed op een telefoon.",
            ],
          },
        ],
      },
      learningStories: {
        linkedLUs: ['LU4', 'LU5'],
        stories: [
          {
            role: "student",
            goal: "mijn RedPharma-project zelf goed kunnen uitleggen",
            value: "ik weet waar ik het over heb en de lijnen in het project voor mij duidelijk zijn.",
            status: "Afgerond",
            linkedLUs: ["LU5", "LU3"],
            evidenceLinks: [{ label: "Bekijk Documentatie", url: "#documentatie" }],
            acceptanceCriteria: [
              "Op mijn portfolio staat een kopje Documentatie, met alle uitleg over RedPharma bij elkaar.",
              "Er staan processchema's in die laten zien hoe het werk in de app loopt voor productie en QA.",
              "Mijn portfolio heeft een nieuwe layout en alle sprints zijn bijgewerkt, zodat alles makkelijk te vinden is.",
            ],
            qualityCriteria: [
              "Ik heb dit gedaan op basis van de feedback van de vorige sprint.",
              "Er staat geen bedrijfsinformatie in, want mijn portfolio is openbaar.",
              "Ik kan het project in mijn eigen woorden uitleggen, met de documentatie erbij.",
            ],
          },
        ],
      },
    },
    {
      sprintNumber: 7,
      title: 'Nog te plannen',
      period: 'Week 13 - 14',
      theme: 'AI en recht (AI Act, AVG) & businesscase: van prototype naar waarde',
      isCurrent: true,
      researchStories: {
        linkedLUs: ['LU1', 'LU3'],
        stories: [],
      },
      userStories: {
        linkedLUs: ['LU2', 'LU4'],
        stories: [],
      },
      learningStories: {
        linkedLUs: ['LU4', 'LU5'],
        stories: [],
      },
    },
    {
      sprintNumber: 8,
      title: 'Nog te plannen',
      period: 'Week 15 - 16',
      theme: 'Kennistoets, eindpresentatie minor, assessmentsessie en afronding portfolio',
      isUpcoming: true,
      researchStories: {
        linkedLUs: ['LU1', 'LU3'],
        stories: [],
      },
      userStories: {
        linkedLUs: ['LU2', 'LU4'],
        stories: [],
      },
      learningStories: {
        linkedLUs: ['LU4', 'LU5'],
        stories: [],
      },
    },
  ],

  contact: {
    email: 'max.devries1@student.hu.nl',
    institution: 'Hogeschool Utrecht',
    programme: 'Technische Bedrijfskunde',
    minor: 'Minor Futureproof met AI! (2026)',
    location: 'Utrecht, Nederland',
    socialLinks: {
      // Structuur voorbereid voor latere activatie:
      linkedinUrl: undefined, // bv. 'https://linkedin.com/in/max-devries'
      githubUrl: undefined,   // bv. 'https://github.com/max-devries'
    },
  },
};
