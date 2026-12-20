export const NAV = [['sobre', 'SOBRE'], ['ficha', 'FICHA'], ['skills', 'SKILLS'], ['historico', 'HISTÓRICO'], ['fases', 'FASES'], ['contato', 'CONTATO']]
export const PHRASES = ['Desenvolvedor Front-end júnior', 'React e JavaScript', 'Formando em ADS em dez/2026']
export const THEMES = [['', 'PÔR DO SOL'], ['noite', 'NOITE'], ['neon', 'NEON']]

export const FICHA = [
  ['NOME', 'Lucas Amaral'], ['CLASSE', 'Dev Full Stack'], ['NÍVEL', 'Júnior, subindo de XP'],
  ['GUILDA', 'Descomplica · ADS'], ['PARCEIRO', 'Meu cachorro (clique nele!)'], ['PODER', 'PHP + SQL Server'],
]
export const ATTRS = [['FOCO', 92, 'var(--gold)'], ['DISCIPLINA', 88, 'var(--orange)'], ['CORAGEM', 85, 'var(--red)'], ['PERSEVERANÇA', 96, 'var(--green)']]

// [nome, nível %, cor opcional]
export const SKILLS = [
  { title: 'FRONT-END', items: [['REACT', 78], ['JAVASCRIPT', 80], ['TAILWIND', 82], ['FIGMA', 65]] },
  { title: 'BACK-END', color: 'var(--green)', items: [['NODE.JS', 70], ['PHP', 72], ['LARAVEL', 68], ['SQL SERVER', 66], ['GIT', 75, 'var(--orange)']] },
  { title: 'FERRAMENTAS', items: [['VS CODE', 85, 'var(--orange)'], ['REDES', 55, 'var(--red)'], ['MANUTENÇÃO', 70, 'var(--red)']] },
]

export const JOBS = [
  { title: 'NTL · Nova Tecnologia LTDA', date: 'MAR 2023 – MAI 2024', items: [
    'Desenvolvi e mantive sistemas web dinâmicos em PHP, JavaScript e SQL Server, com foco em desempenho, segurança e experiência do usuário.',
    'Criei procedures e consultas otimizadas, e cuidei da melhoria contínua da arquitetura de dados.',
    'Construí em equipe um sistema de login para o SAMU, com JavaScript, Node.js e SQL Server e autenticação segura.'] },
  { title: 'BRISA', date: 'FEV 2024 – AGO 2024', concurrent: true, items: [
    'Desenvolvi e mantive o módulo de contratação: integração com banco de dados, interfaces dinâmicas e versionamento de código.',
    'Contribuí para automatizar processos internos e ganhar eficiência na plataforma.',
    'Integrei e manipulei dados em SQL Server com PHP, pensando em desempenho e segurança.'] },
  { title: 'Técnico em Informática', date: 'FORMAÇÃO TÉCNICA', items: [
    'Foco em PHP, Laravel e SQL Server.', 'Projeto final integrando back-end e boas práticas de desenvolvimento.'] },
  { title: 'Descomplica · Análise e Desenvolvimento de Sistemas', date: 'EM ANDAMENTO · FORMATURA DEZ 2026', now: true, items: [
    'Graduação em andamento, com o Projeto de Extensão Maná Burger.'] },
]
export const BADGES = [['LOGIN DO SAMU'], ['PROCEDURES SQL'], ['MÓDULO DE CONTRATAÇÃO'], ['TÉCNICO EM INFORMÁTICA'], ['DIPLOMA · DEZ 2026', true]]

export const PROJECTS = [
  { tag: 'FASE 1-1', title: 'NutriLeve', text: 'App de emagrecimento que conta calorias por foto e guarda dieta e histórico.', chips: ['APP', 'IA', 'SAÚDE'], repo: 'https://github.com/AmaralRage?tab=repositories' },
  { tag: 'FASE 2-1', title: 'PBH', text: 'Aplicativo mobile feito em Flutter, com troféus e conquistas dentro do app.', chips: ['FLUTTER', 'MOBILE'], repo: 'https://github.com/AmaralRage?tab=repositories' },
  { tag: 'FASE 3-1', title: 'Maná Burger', text: 'Projeto de extensão da faculdade: site e fluxo de pedidos de uma hamburgueria.', chips: ['REACT', 'UX', 'PEX'], repo: 'https://github.com/AmaralRage?tab=repositories' },
  { tag: 'BOSS', title: 'Seu projeto aqui', text: 'A próxima fase está aberta. Bora desenhar o mapa juntos?', chips: ['VOCÊ + EU'], boss: true },
]

export const CODE = [
  [['const', 'k'], [' lucas = {']],
  [['\u00a0\u00a0classe: '], ['"Full Stack"', 's'], [',']],
  [['\u00a0\u00a0stack: ['], ['"React"', 's'], [', '], ['"Node"', 's'], [', '], ['"PHP"', 's'], [', '], ['"SQL Server"', 's'], ['],']],
  [['\u00a0\u00a0parceiro: '], ['"o melhor cachorro"', 's'], [',']],
  [['\u00a0\u00a0lema: '], ['"foco, disciplina, coragem e perseverança"', 's'], [',']],
  [['\u00a0\u00a0status: '], ['"aberto a novas missões"', 's']],
  [['};']],
]

// estrelas fixas (posição pseudo-aleatória, sempre igual)
let seed = 7
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
export const STARS = Array.from({ length: 18 }, (_, k) => ({
  big: k % 5 === 0, left: `${Math.floor(rnd() * 95 + 2)}%`, top: `${Math.floor(rnd() * 78 + 2)}%`, delay: `-${(rnd() * 3.5).toFixed(1)}s`,
}))
