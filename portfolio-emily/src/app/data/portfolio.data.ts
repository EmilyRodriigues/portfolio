// ============================================================
//  TODOS OS TEXTOS DO SITE FICAM AQUI.
//  Para mudar algo do portfólio, edite só este arquivo.
// ============================================================

export const PERFIL = {
  nome: 'Emily',
  sobrenome: 'Rodrigues',
  saudacao: 'Olá! Eu sou',
  cargo: ['Desenvolvedora', 'Full Stack'],
  stackCurta: 'front-end · back-end · mobile',
  linkedin: 'https://www.linkedin.com/in/emily-rodrigues-b92281314',
  github: 'https://github.com/EmilyRodriigues',
  githubUser: 'EmilyRodriigues',
  horasDeCurso: 270,
};

/** Ícones que aparecem embaixo do cargo, na tela inicial. */
export const STACK_HERO: { nome: string; icone: string; inverter?: boolean }[] = [
  { nome: 'Angular', icone: 'tech/angular.svg' },
  { nome: 'React', icone: 'tech/react.svg' },
  { nome: 'TypeScript', icone: 'tech/typescript.svg' },
  { nome: 'JavaScript', icone: 'tech/javascript.svg' },
  { nome: 'HTML', icone: 'tech/html5.svg' },
  { nome: 'CSS', icone: 'tech/css3.svg' },
  { nome: 'C#', icone: 'tech/csharp.svg' },
  { nome: '.NET', icone: 'tech/dotnet.svg' },
  { nome: 'Flask', icone: 'tech/flask.svg', inverter: true },
  { nome: 'Node.js', icone: 'tech/nodejs.svg' },
  { nome: 'Firebase', icone: 'tech/firebase.svg' },
  { nome: 'Figma', icone: 'tech/figma.svg' },
];

// ---------------------------------------------------------------- Sobre mim
/**
 * Selos que aparecem no meio do texto "Sobre mim" (como o João fez com FIAP, Google e Itaú).
 * Para usar o logo oficial, coloque a imagem em public/logos/ e preencha "logo"
 * (ex.: logo: 'logos/vivo.png'). Sem logo, aparece um selo com o nome nas cores da marca.
 */
export interface Selo { nome: string; cor: string; texto: string; logo?: string; }

export const SELOS: Record<string, Selo> = {
  fatec: { nome: 'FATEC', cor: '#b20000', texto: '#ffffff' },     // logo: 'logos/fatec.png'
  etec: { nome: 'ETEC de Heliópolis', cor: '#7a0a10', texto: '#ffffff' }, // logo: 'logos/etec.png'
  vivo: { nome: 'vivo', cor: '#660099', texto: '#ffffff' },        // logo: 'logos/vivo.png'
};

/** Cada parágrafo é uma lista de pedaços: texto comum ou um selo. */
export const SOBRE: (string | { selo: keyof typeof SELOS })[][] = [
  [
    'Sou estudante de Análise e Desenvolvimento de Sistemas na ', { selo: 'fatec' },
    ' e técnica em Desenvolvimento de Sistemas pela ', { selo: 'etec' },
    '. Gosto muito de front-end e de criar interfaces que facilitam a vida das pessoas.',
  ],
  [
    'Hoje sou estagiária de Inteligência de Rollout na ', { selo: 'vivo' },
    ', onde atuo como desenvolvedora criando soluções para melhorar os processos da área. ',
    'No dia a dia, construo as telas com Angular e HTML, desenvolvo o back-end com C# e Flask ',
    'e uso o GitLab para organizar o código e as branches junto com o time.',
  ],
  [
    'Também participo de projetos com impacto social e tecnológico e sigo sempre aprendendo, ',
    'com mais de 270 horas de cursos em UX, dados e lógica.',
  ],
];

// ---------------------------------------------------------------- O que eu faço
export interface Servico {
  titulo: string;
  descricao: string;
  skills: string[];
}

export const SERVICOS: Servico[] = [
  {
    titulo: 'Design & Front-end',
    descricao:
      'Crio as interfaces no Figma e no Canva e depois dou vida a elas no front-end. Na Vivo, construo as telas das soluções da área de Rollout com Angular e HTML, cuidando para que cada interface seja clara, rápida e agradável de usar.',
    skills: ['Figma', 'Canva', 'Angular', 'React', 'TypeScript', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    titulo: 'Back-end & Banco de dados',
    descricao:
      'Desenvolvo o back-end que dá vida às telas, com regras de negócio, APIs e integrações em C#, Flask e Node.js. Trabalho com bancos relacionais e não relacionais: Firebase, MongoDB, PostgreSQL e MySQL.',
    skills: ['C#', '.NET', 'Flask', 'Python', 'Node.js', 'Express', 'Firebase', 'MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    titulo: 'Versionamento, Equipe & Métodos ágeis',
    descricao:
      'Organizo o código e as branches junto com o time no GitLab e no GitHub. Na maioria dos trabalhos uso Kanban para acompanhar as entregas e, no EloMaterno, sou a Scrum Master: faço toda a organização das sprints e do time.',
    skills: ['Git', 'GitLab', 'GitHub', 'Kanban', 'Scrum', 'Scrum Master'],
  },
  {
    titulo: 'Mobile & UX',
    descricao:
      'Experiência criando aplicativos Android em Kotlin e cursos em UX para pensar cada tela a partir de quem vai usar.',
    skills: ['Kotlin', 'Android', 'UX'],
  },
];

// ---------------------------------------------------------------- Trajetória
export interface Marco {
  ano: string;
  titulo: string;
  lugar: string;
  texto: string;
  destaque?: boolean;
}

export const TRAJETORIA: Marco[] = [
  {
    ano: '2023',
    titulo: 'Início do Técnico em Desenvolvimento de Sistemas',
    lugar: 'Etec Heliópolis',
    texto:
      'Onde tudo começou. Escrevi minhas primeiras linhas de código e criei meu primeiro sistema: uma doceria.',
  },
  {
    ano: '2025',
    titulo: 'Jovem Aprendiz · Faturamento',
    lugar: 'Área administrativa',
    texto:
      'Meu primeiro emprego. Não era o que eu queria seguir, mas eu nunca deixei de sonhar com a minha área.',
  },
  {
    ano: '2025',
    titulo: 'Técnica em Desenvolvimento de Sistemas',
    lugar: 'Etec Heliópolis',
    texto: 'Concluí o técnico e saí com a certeza de que tecnologia era o meu caminho.',
  },
  {
    ano: 'Out · 2026',
    titulo: 'Estagiária de Inteligência de Rollout',
    lugar: 'Vivo',
    texto:
      'Meu primeiro emprego na área! Atuo como desenvolvedora criando soluções para melhorar os processos do time, do front ao back-end.',
    destaque: true,
  },
  {
    ano: 'Hoje',
    titulo: 'Graduação em Análise e Desenvolvimento de Sistemas',
    lugar: 'Fatec Ipiranga',
    texto: 'Sigo me aprofundando na área enquanto trabalho com desenvolvimento e participo de projetos com impacto social.',
  },
];

// ---------------------------------------------------------------- Projetos
export interface TechProjeto { nome: string; icone?: string; simbolo?: string; inverter?: boolean; }
export interface Projeto {
  nome: string;
  selo: string;           // linha pequena acima do nome
  categorias: string;     // linha em itálico lilás
  descricao: string;
  imagem?: string;
  etiqueta: string;       
  tecnologias: TechProjeto[];
  links: { texto: string; url: string }[];
  visual: 'elo' | 'alfa' | 'magia'; // ilustração usada enquanto não houver imagem
}

export const PROJETOS: Projeto[] = [
  {
    nome: 'EloMaterno',
    selo: 'Projeto atual · Scrum Master',
    categorias: 'Plataforma web · Impacto social',
    descricao:
      'Plataforma de apoio para mães solo: consultas gratuitas com psicólogas e advogadas voluntárias por videochamada, fórum de acolhimento, conteúdos, vagas de emprego e a Elô, assistente virtual.',
    imagem: 'tech/elomaterno.jpeg',
    etiqueta: 'No ar',
    tecnologias: [
      { nome: 'Angular', icone: 'tech/angular.svg' },
      { nome: 'TypeScript', icone: 'tech/typescript.svg' },
      { nome: 'Express', icone: 'tech/express.svg', inverter: true },
      { nome: 'RxJS', icone: 'tech/rxjs.svg' },
      { nome: 'Firebase', icone: 'tech/firebase.svg' },
      { nome: 'Chart.js', icone: 'tech/chartjs.svg' },
      { nome: 'Jitsi', simbolo: '🎥' },
      { nome: 'jsPDF', simbolo: '📄' },
      { nome: 'EmailJS', simbolo: '✉' },
      { nome: 'BrasilAPI', simbolo: '{ }' },
      { nome: 'VLibras', simbolo: '✋' },
      { nome: 'Vitest', icone: 'tech/vitest.svg' },
      { nome: 'Netlify', icone: 'tech/netlify.svg' },
    ],
    links: [{ texto: 'Site', url: 'https://elomaterno.netlify.app' }],
    visual: 'elo',
  },
  {
    nome: 'Alfa Play',
    selo: 'Projeto Finalizado',
    categorias: 'Plataforma Web · Aprendizado Infantil ',
    descricao:
      'Cria histórias infantis personalizadas com IA: os responsáveis escolhem personagens, temas e idade e, criam narrativas únicas com imagens. Acessível em Libras com o VLibras.',
    imagem: 'tech/alfaplay.jpg',
    etiqueta: 'No ar',
    tecnologias: [
      { nome: 'HTML', icone: 'tech/html5.svg' },
      { nome: 'CSS', icone: 'tech/css3.svg' },
      { nome: 'JavaScript', icone: 'tech/javascript.svg' },
      { nome: 'React', icone: 'tech/react.svg' },
      { nome: 'Node.js', icone: 'tech/nodejs.svg' },
      { nome: 'Express', icone: 'tech/express.svg', inverter: true },
      { nome: 'Firebase', icone: 'tech/firebase.svg' },
      { nome: 'Gemini API', simbolo: '✦' },
      { nome: 'VLibras', simbolo: '✋' },
    ],
    links: [{ texto: 'Git Hub', url: 'https://github.com/EmilyRodriigues/AlfaPlay' }], 
    visual: 'alfa',
  },
  {
    nome: 'Magia em Cena',
    selo: 'Landing page',
    categorias: 'Plataforma web · Empresa infantil',
    descricao:
      'Landing page para uma empresa de animação de festas infantis: carrossel de personagens, animações ao rolar a página, orçamento enviado direto para o WhatsApp e acessibilidade com VLibras.',
    imagem: 'tech/magiaemcena.png',
    etiqueta: 'No ar',
    tecnologias: [
      { nome: 'HTML', icone: 'tech/html5.svg' },
      { nome: 'CSS', icone: 'tech/css3.svg' },
      { nome: 'JavaScript', icone: 'tech/javascript.svg' },
    ],
    links: [{ texto: 'Site', url: 'https://magiaemcena.netlify.app/' }],
    visual: 'magia',
  },
];

// ---------------------------------------------------------------- Tecnologias
export interface Tech { nome: string; icone: string; usoEm: string; inverter?: boolean; }

export const TECNOLOGIAS: { grupo: string; itens: Tech[] }[] = [
  {
    grupo: 'Front-end',
    itens: [
      { nome: 'HTML', icone: 'tech/html5.svg', usoEm: 'Estrutura de todas as minhas telas' },
      { nome: 'CSS', icone: 'tech/css3.svg', usoEm: 'Estilo, animações e este tema lilás' },
      { nome: 'JavaScript', icone: 'tech/javascript.svg', usoEm: 'Magia em Cena e Alfa Play' },
      { nome: 'TypeScript', icone: 'tech/typescript.svg', usoEm: 'EloMaterno, Vivo e este portfólio' },
      { nome: 'Angular', icone: 'tech/angular.svg', usoEm: 'Telas na Vivo e o EloMaterno' },
      { nome: 'React', icone: 'tech/react.svg', usoEm: 'Front-end do Alfa Play' },
      { nome: 'RxJS', icone: 'tech/rxjs.svg', usoEm: 'Programação reativa no EloMaterno' },
      { nome: 'Chart.js', icone: 'tech/chartjs.svg', usoEm: 'Gráficos de bem-estar no EloMaterno' },
    ],
  },
  {
    grupo: 'Back-end',
    itens: [
      { nome: 'C#', icone: 'tech/csharp.svg', usoEm: 'APIs e regras de negócio na Vivo' },
      { nome: '.NET', icone: 'tech/dotnet.svg', usoEm: 'Plataforma dos meus back-ends em C#' },
      { nome: 'Python', icone: 'tech/python.svg', usoEm: 'Serviços com Flask' },
      { nome: 'Flask', icone: 'tech/flask.svg', usoEm: 'Back-ends na Vivo', inverter: true },
      { nome: 'Node.js', icone: 'tech/nodejs.svg', usoEm: 'Back-end do Alfa Play' },
      { nome: 'Express', icone: 'tech/express.svg', usoEm: 'Servidores do Alfa Play e do EloMaterno', inverter: true },
    ],
  },
  {
    grupo: 'Banco de dados & Cloud',
    itens: [
      { nome: 'Firebase', icone: 'tech/firebase.svg', usoEm: 'Login e banco do EloMaterno e do Alfa Play' },
      { nome: 'MongoDB', icone: 'tech/mongodb.svg', usoEm: 'Banco de dados não relacional' },
      { nome: 'PostgreSQL', icone: 'tech/postgresql.svg', usoEm: 'Banco de dados relacional' },
      { nome: 'MySQL', icone: 'tech/mysql.svg', usoEm: 'Banco de dados relacional' },
      { nome: 'Netlify', icone: 'tech/netlify.svg', usoEm: 'Hospedagem do EloMaterno' },
    ],
  },
  {
    grupo: 'Design, Mobile & Ferramentas',
    itens: [
      { nome: 'Figma', icone: 'tech/figma.svg', usoEm: 'Protótipos das minhas interfaces' },
      { nome: 'Canva', icone: 'tech/canva.svg', usoEm: 'Layouts e materiais visuais' },
      { nome: 'Kotlin', icone: 'tech/kotlin.svg', usoEm: 'Apps Android' },
      { nome: 'Android', icone: 'tech/android.svg', usoEm: 'Apps mobile com Kotlin' },
      { nome: 'Git', icone: 'tech/git.svg', usoEm: 'Versionamento de tudo que eu crio' },
      { nome: 'GitLab', icone: 'tech/gitlab.svg', usoEm: 'Branches e entregas com o time na Vivo' },
      { nome: 'GitHub', icone: 'tech/github.svg', usoEm: 'Meus projetos pessoais', inverter: true },
      { nome: 'Vitest', icone: 'tech/vitest.svg', usoEm: 'Testes unitários do EloMaterno' },
    ],
  },
];
