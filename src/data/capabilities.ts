import type { TechKey } from '../components/ui/TechLogo';

export interface CapabilityTech {
  key: TechKey;
  label: string;
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  techs: CapabilityTech[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'web-interfaces',
    title: 'Web & Interfaces',
    description:
      'Desenvolvimento de aplicações web rápidas, responsivas e escaláveis para portais internos, painéis gerenciais e produtos digitais.',
    techs: [
      { key: 'js', label: 'JS' },
      { key: 'ts', label: 'TS' },
      { key: 'angular', label: 'Angular' },
    ],
  },
  {
    id: 'backend-architecture',
    title: 'Back-end & APIs',
    description:
      'Construção de APIs robustas, microsserviços e integrações corporativas projetadas para estabilidade, performance e manutenção simples.',
    techs: [
      { key: 'java', label: 'Java' },
      { key: 'csharp', label: 'C#' },
      { key: 'node', label: 'Node' },
    ],
  },
  {
    id: 'logistics-sap',
    title: 'Apps para Logística & SAP',
    description:
      'Criação de sistemas sob medida para operações logísticas — recebimento, expedição, estoque e fluxos fabris integrados diretamente ao ambiente SAP.',
    techs: [
      { key: 'sap', label: 'SAP' },
      { key: 'abap', label: 'ABAP' },
    ],
  },
  {
    id: 'devops-automation',
    title: 'DevOps, Dados & Automação',
    description:
      'Rotinas de DevOps, pipelines de entrega, automação de processos operacionais com Python e modelagem de dados SQL para eliminar gargalos manuais.',
    techs: [
      { key: 'python', label: 'Python' },
      { key: 'sql', label: 'SQL' },
    ],
  },
];
