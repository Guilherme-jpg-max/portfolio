import type { Education, Experience, ResumeProject } from "./types";

export const summary =
  "Desenvolvedor Full Stack Jr e estudante de Sistemas de Informação no IFCE, motivado pela resolução de problemas e pela criação de soluções que resolvam problemas reais de negócio. Atuei como Desenvolvedor Full Stack na Box3 Software, trabalhando com C#, .NET e React/TypeScript desde o levantamento de requisitos com usuários finais até a entrega de funcionalidades do back-end ao front-end. Como freelancer, desenvolvi o sistema de gestão financeira da Maria Pitanga, que saiu de MVP para a operação do negócio. Antes disso, fui Tutor de Programação na Kodland Brasil, ensinando lógica de programação e Python, e tenho uma trajetória em atendimento ao cliente e gestão administrativa que me deu base sólida em comunicação, resolução de conflitos e organização. Busco constantemente aprender e escrever código eficiente, em times que valorizem colaboração e código bem estruturado.";

export const stack: Record<string, string[]> = {
  "back-end": [
    "C#",
    ".NET (Core/Framework)",
    "Node.js",
    "Python",
    "Entity Framework",
    "Dapper",
    "Hono",
  ],
  "front-end": ["React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS"],
  "banco de dados": ["PostgreSQL", "MySQL", "SQLite", "Cloudflare D1", "Otimização de queries"],
  "apis e ferramentas": ["REST APIs", "Axios", "Git/GitHub", "Cloudflare Workers"],
};

export const experiences: Experience[] = [
  {
    id: "maria-pitanga",
    role: "Desenvolvedor Full Stack",
    company: "Maria Pitanga",
    shortName: "Maria Pitanga",
    tag: "Freelance",
    start: "2026-07",
    end: "2026-11",
    highlight: true,
    summary: "Sistema de gestão financeira que saiu de MVP para a operação das lojas.",
    bullets: [
      "Desenvolvimento de um MVP de gerenciamento de finanças, depois expandido com novas funcionalidades e incorporado à operação do negócio.",
      "Modelagem de lojas, produtos, estoque por lotes, despesas, folha de pagamento e metas.",
      "Implementação do fechamento mensal com histórico, reabertura controlada e exportação para Excel.",
    ],
  },
  {
    id: "box3-software",
    role: "Desenvolvedor Full Stack",
    company: "Box3 Software",
    shortName: "Box3",
    tag: "Estágio",
    start: "2025-10",
    end: "2026-07",
    highlight: true,
    summary: "Full stack em C#/.NET e React/TypeScript, do requisito com o cliente à entrega.",
    bullets: [
      "Atuação em regime híbrido no desenvolvimento do sistema de gestão da empresa.",
      "Visitas a empresas parceiras para entender o uso do sistema, mapear fluxos de trabalho e coletar requisitos direto com os usuários finais.",
      "Desenvolvimento de um módulo completo de georreferenciamento fabril para mapeamento de estoque e produção, com lógica de coordenadas cartesianas (X, Y, Z), PostgreSQL e APIs em C#.",
      "Implementação do rateio de pagamentos recorrentes, do back-end à interface.",
      "Migração de código legado em jQuery para componentes React/TypeScript.",
    ],
  },
  {
    id: "kodland",
    role: "Tutor de Programação",
    company: "Kodland Brasil",
    shortName: "Kodland",
    tag: null,
    start: "2025-08",
    end: "2025-09",
    highlight: false,
    summary: "Ensinei lógica de programação e Python para turmas de várias idades.",
    bullets: [
      "Ensino de lógica de programação e Python para diferentes faixas etárias.",
      "Comunicação técnica: explicar conceitos complexos de forma simples e didática, adaptando a linguagem a cada aluno.",
    ],
  },
  {
    id: "ma-romao",
    role: "Atendente / Administrativo",
    company: "M A Romão Costa",
    shortName: "M A Romão",
    tag: null,
    start: "2023-03",
    end: "2024-11",
    highlight: false,
    summary:
      "Fluxo de caixa, conciliações bancárias e atendimento ao cliente — a base de negócio antes do código.",
    bullets: [
      "Atendimento ao cliente e resolução de conflitos.",
      "Transações financeiras e conciliação bancária diária (fluxo de caixa).",
    ],
  },
];

export const resumeProjects: ResumeProject[] = [
  {
    name: "SaaS White-Label de Agendamento para Barbearias",
    tag: "Responsável",
    stack: "React, TypeScript, Tailwind CSS, Cloudflare Pages, Cloudflare D1",
    bullets: [
      "Plataforma de agendamento white-label, com uma base de código por cliente e caminho de migração para domínio próprio.",
      "Desenvolvimento e entrega do MVP para a Araujo Barbearia (Crato), com design mobile-first.",
    ],
  },
  {
    name: "Maria Pitanga — Sistema de Gestão",
    tag: "Responsável",
    stack: "Cloudflare Workers, Hono, D1, React, TypeScript",
    bullets: [
      "Sistema de gestão para restaurante e açaí.",
      "Histórico de compras com cálculo automático de preço unitário.",
      "Auditoria completa do sistema, mapeando 19 problemas para correção.",
    ],
  },
  {
    name: "UpdateNotification Ecosystem",
    tag: "Interno · Box3",
    stack: "C#, .NET, SQLite, React, TypeScript",
    bullets: [
      "API em C# para controle de versões e disparo de alertas com logging.",
      "Interface responsiva com histórico de releases e status.",
    ],
  },
  {
    name: "App de Leitura de Códigos de Barras de Pallets/Caixas",
    tag: null,
    stack: "React, TypeScript, Tailwind CSS, Axios",
    bullets: [
      "Aplicação web para leitura de códigos de barras e tags RFID.",
      "Compatível com smartphones Android, smartwatches e scanners portáteis.",
      "Sincronização de dados em tempo real.",
    ],
  },
];

export const education: Education = {
  degree: "Bacharelado em Sistemas de Informação",
  institution: "Instituto Federal de Ciência e Tecnologia do Ceará (IFCE) — Crato, CE",
  graduation: "Previsão de conclusão: jul/2027",
  note: "Atividade recente: desenvolvimento de TCC focado em Sistema de Georreferenciamento para Monitoramento de Anomalias e Gestão de Zonas de Manejo na Irrigação por Gotejamento da Bananicultura.",
};

export const competencies = [
  "Comunicação clara e objetiva, com facilidade para transmitir conceitos técnicos.",
  "Rapidez e autonomia para aprender novas tecnologias e metodologias.",
  "Proatividade para identificar melhorias, refatorar código legado e propor soluções otimizadas.",
  "Colaboração em equipes multifuncionais e ambientes remotos.",
];

export const languages = [
  "Português — nativo",
  "Inglês — intermediário (boa leitura técnica e escrita de documentação)",
];
