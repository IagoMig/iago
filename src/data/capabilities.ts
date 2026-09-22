export interface Capability {
  id: string;
  title: string;
  isFeatured?: boolean;
  keywords: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'frontend',
    title: 'FRONTEND & UI',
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
    keywords: [
      'TIPAGEM ESTRITA',
      'REFATORAÇÃO DE CÓDIGO',
      'CI/CD & DEPLOYS',
      'AUDITORIA TÉCNICA',
      'ESCALABILIDADE',
    ],
  },
];
