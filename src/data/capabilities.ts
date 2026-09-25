export interface Capability {
  id: string;
  title: string;
  description: string;
  isFeatured?: boolean;
  keywords: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'frontend',
    title: 'FRONTEND & UI',
    description: 'Interfaces responsivas, componentes e animações.',
    keywords: [
      'DESIGN SYSTEMS',
      'MICROINTERAÇÕES',
      'CORE WEB VITALS',
      'FLUID ANIMATION',
      'RESPONSIVE UI',
    ],
  },
  {
    id: 'fullstack',
    title: 'FULL-STACK',
    description: 'Aplicações, APIs, bancos de dados e integrações.',
    isFeatured: true,
    keywords: [
      'POSTGRESQL & SUPABASE',
      'TYPESCRIPT APIS',
      'ROW LEVEL SECURITY',
      'INTEGRAÇÕES FINTECH',
      'MODELAGEM RELACIONAL',
    ],
  },
  {
    id: 'architecture',
    title: 'ARQUITETURA & DX',
    description: 'Código organizado, manutenção e evolução de sistemas.',
    keywords: [
      'TIPAGEM ESTRITA',
      'REFATORAÇÃO DE CÓDIGO',
      'CI/CD & DEPLOYS',
      'AUDITORIA TÉCNICA',
      'ESCALABILIDADE',
    ],
  },
];


