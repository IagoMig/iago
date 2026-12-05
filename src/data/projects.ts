export interface Project {
  id: string;
  name: string;
  techString: string;
  description: string;
  features?: string[];
  githubUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'portal-recebimento-gestamp',
    name: 'Portal de Recebimento (Gestamp)',
    techString: 'Python · SAP Scripting · React · FastAPI',
    description:
      'Portal para dar entrada e transferir mercadorias de um armazém externo para a fábrica. Integrado ao SAP via script Python e API, automatizou a emissão de notas fiscais reduzindo o tempo de processamento de 50 minutos para 1 minuto e 30 segundos.',
  },
  {
    id: 'arkon-platform',
    name: 'Arkon Platform',
    techString: 'React · TypeScript · Supabase · Tailwind',
    description:
      'Plataforma para gestão de obras civis, controle de etapas operacionais e geração automatizada de relatórios técnicos de avanço para clientes.',
    githubUrl: 'https://github.com/IagoMig/arkon-platform',
  },
  {
    id: 'bullprime-premium',
    name: 'BullPrime',
    techString: 'React · TypeScript · Tailwind · Supabase',
    description:
      'Website institucional com painel administrativo no-code para edição de imagens, textos e banners sem necessidade de alteração em código.',
    githubUrl: 'https://github.com/IagoMig/BullPrime-Premium',
  },
  {
    id: 'knarr-capital',
    name: 'Knarr Capital',
    techString: 'Node.js · TypeScript · APIs Bancárias · Cloud Storage',
    description:
      'Gerenciamento financeiro com integração aos bancos Grafeno e Vortx, salvamento automático de arquivos em nuvem e infraestrutura em servidor próprio.',
  },
  {
    id: 'aplicacao-gestao-rh',
    name: 'Aplicação de Gestão de RH',
    techString: 'Horas Extras · Banco de Horas · Veículos · Brindes',
    description:
      'Aplicação corporativa para centralizar rotinas de recursos humanos e aprovações internas em um fluxo único, reunindo solicitação de horas extras, controle de banco de horas, gestão de brindes e solicitação de veículos.',
    features: [
      'Solicitação de horas extras',
      'Banco de horas',
      'Gestão de brindes',
      'Solicitação de veículos',
    ],
  },
];
