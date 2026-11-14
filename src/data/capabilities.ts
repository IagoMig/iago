export interface Capability {
  id: string;
  title: string;
  description: string;
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'frontend',
    title: 'Frontend & Interfaces',
    description:
      'Desenvolvimento de interfaces web com React, TypeScript e Tailwind CSS. Foco em velocidade de carregamento, responsividade e usabilidade.',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack & Integrações',
    description:
      'Criação de APIs, modelagem de bancos de dados PostgreSQL e integração com serviços externos e sistemas corporativos como SAP.',
  },
  {
    id: 'automation',
    title: 'Automação de Processos',
    description:
      'Scripts e rotinas em Python para eliminar tarefas manuais lentas, geração de relatórios e sincronização de dados entre plataformas.',
  },
];
