export interface ProjectPillar {
  number: string;
  label: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  type: string;
  year: string;
  tag: string;
  statusText: string;
  bottomMeta: string;
  githubUrl?: string;
  stack: string[];
  description: string;
  pillars: ProjectPillar[];
}

export const PROJECTS: Project[] = [
  {
    id: 'arkon-platform',
    name: 'ARKON PLATFORM',
    category: 'CONSTRUCTION & REPORTING PLATFORM',
    type: 'Web Application / SaaS',
    year: '2026',
    tag: 'SYSTEM / 2026',
    statusText: 'PLATAFORMA ATIVA',
    bottomMeta: 'SISTEMA SAAS · 2026',
    githubUrl: 'https://github.com/IagoMig/arkon-platform',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind'],
    description: 'Landing page e sistema completo de gestão da obra por admin, visualização de etapas e geração de relatórios técnicos para clientes.',
    pillars: [
      {
        number: '01',
        label: 'GESTÃO DA OBRA',
        title: 'Painel Admin Operacional',
        description: 'Administração centralizada do canteiro de obras, controle de etapas físicas e acompanhamento diário.',
      },
      {
        number: '02',
        label: 'RELATÓRIOS',
        title: 'Geração Para Clientes',
        description: 'Visualização estruturada do progresso e geração automatizada de relatórios técnicos de avanço para os clientes.',
      },
      {
        number: '03',
        label: 'EXPERIÊNCIA',
        title: 'Landing Page & Interface',
        description: 'Presença digital de alta conversão integrada ao sistema interno de acompanhamento e controle de acessos.',
      },
    ],
  },
  {
    id: 'lunaris-gest',
    name: 'LUNARIS GEST',
    category: 'FINANCIAL ERP & FINTECH INTEGRATION',
    type: 'SaaS / ERP Integrado',
    year: '2026',
    tag: 'SYSTEM / 2026',
    statusText: 'FINTECH & ERP',
    bottomMeta: 'FINTECH ERP · 2026',
    githubUrl: 'https://github.com/IagoMig/LunarisGest',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    description: 'ERP de gestão financeira robusta com conciliação automatizada e integrações bancárias diretas com Grafeno e Vortx.',
    pillars: [
      {
        number: '01',
        label: 'INTEGRAÇÃO BANCÁRIA',
        title: 'Grafeno & Vortx',
        description: 'Conexão direta com APIs bancárias e financeiras para conciliação estruturada, liquidação e controle de contas.',
      },
      {
        number: '02',
        label: 'ARQUITETURA ERP',
        title: 'Persistência & Auditoria',
        description: 'Modelagem relacional em PostgreSQL para consistência contábil, auditoria contínua de transações e fluxo de caixa.',
      },
    ],
  },
  {
    id: 'bullprime-premium',
    name: 'BULLPRIME',
    category: 'PREMIUM WEBSITE & NO-CODE ADMIN',
    type: 'Website & CMS Custom',
    year: '2026',
    tag: 'PLATFORM / 2026',
    statusText: 'PRODUÇÃO ATIVA',
    bottomMeta: 'NO-CODE CMS · 2026',
    githubUrl: 'https://github.com/IagoMig/BullPrime-Premium',
    stack: ['React', 'TypeScript', 'Tailwind', 'Supabase'],
    description: 'Website com painel admin completo para modificação 100% sem código, garantindo autonomia total para a empresa alterar o que desejar.',
    pillars: [
      {
        number: '01',
        label: 'PAINEL ADMIN',
        title: 'Modificação 100% No-Code',
        description: 'Painel administrativo intuitivo onde a empresa gerencia textos, imagens, seções e banners sem tocar em uma linha de código.',
      },
      {
        number: '02',
        label: 'ARQUITETURA',
        title: 'Gestão Dinâmica de Conteúdo',
        description: 'Integração em tempo real com banco de dados para renderização instantânea das alterações realizadas pelo cliente.',
      },
    ],
  },
  {
    id: 'clinica-perfeita',
    name: 'CLÍNICA PERFEITA',
    category: 'HEALTHCARE DIGITAL EXPERIENCE',
    type: 'Landing Page & Web',
    year: '2026',
    tag: 'EXPERIENCE / 2026',
    statusText: 'LANDING PAGE',
    bottomMeta: 'LANDING PAGE · 2026',
    githubUrl: 'https://github.com/IagoMig/clinica-perfeita',
    stack: ['React', 'TypeScript', 'Tailwind'],
    description: 'Landing page focada em autoridade clínica, carregamento instantâneo e fluxo otimizado de agendamento de pacientes.',
    pillars: [
      {
        number: '01',
        label: 'CONVERSÃO',
        title: 'Landing Page de Alta Fidelidade',
        description: 'Apresentação institucional refinada com rotas claras para canais diretos de atendimento e agendamento.',
      },
      {
        number: '02',
        label: 'PERFORMANCE',
        title: 'Carregamento Instantâneo',
        description: 'Componentização modular em React focada em Core Web Vitals, resposta tátil rápida e zero travamento.',
      },
      {
        number: '03',
        label: 'RESPONSIVIDADE',
        title: 'Design Mobile-First',
        description: 'Experiência adaptada para dispositivos móveis com ergonomia de polegar e legibilidade sem atritos.',
      },
    ],
  },
];
