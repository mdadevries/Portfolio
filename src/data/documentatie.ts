import { DocumentItem } from '../types.ts';

// Naslag bij mijn projecten. Een nieuw document: zet de pagina in
// public/documentatie/ en voeg hier een regel toe (nieuwste bovenaan).
export const documenten: DocumentItem[] = [
  {
    id: 'redpharma-e-protocollen',
    title: 'Zo werken de e-protocollen',
    category: "Processchema's",
    project: 'RedPharma e-protocollen',
    summary:
      'Hoe een batch door de app loopt, van een nieuwe rij in de merge-lijst tot de vrijgave door QA. Met een swimlane per rol en een stroomschema voor QA, productie, beheer en de koppeling met de merge-lijst.',
    updated: '19 november 2026',
    topics: ['Verloop per rol', 'QA', 'Productie', 'Beheer', 'Merge-lijst', 'Wie mag wat'],
    href: '/documentatie/redpharma-e-protocollen.html',
  },
];
