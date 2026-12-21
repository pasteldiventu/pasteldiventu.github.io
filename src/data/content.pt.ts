import type { Content } from './types'

const LINKEDIN = 'https://www.linkedin.com/in/joao-pedro-oliveira-dev'
const GITHUB = 'https://github.com/pasteldiventu'
const INSTAGRAM = 'https://www.instagram.com/jp_om_/'

export const pt: Content = {
  lang: 'pt',
  meta: {
    title: 'João Pedro Oliveira · Dev Fullstack',
    description:
      'Portfólio de João Pedro Oliveira, desenvolvedor fullstack em Cuiabá: um quarto anos 2000 interativo onde cada objeto é uma seção e cada disco muda a vibe.',
  },
  ui: {
    role: 'dev fullstack',
    city: 'cuiabá, MT',
    recruiter: 'Modo recrutador',
    close: 'Fechar',
    lightsOn: 'Acender a luz',
    lightsHint: 'Clique pra entrar no quarto',
    skip: 'Pular',
    noDisc: 'Nenhum disco',
    chooseDisc: 'Escolha um disco ao lado',
    changing: 'Trocando disco…',
    lifting: 'levantando a agulha',
    searching: 'procurando na estante',
    pause: 'Pausar',
    play: 'Tocar',
    eject: 'Tirar o disco',
    hint: 'Clique nos objetos · arraste pra girar e inclinar o quarto.',
    expand: 'Expandir seção',
    collapse: 'Recolher seção',
    tapPlay: 'Toque no ▶ pra ouvir',
    hintTouch: 'Toque nos objetos · arraste o quarto pra girar.',
    menu: 'Seções',
    discs: 'Discos',
    textVersion: 'Versão em texto',
    backToRoom: 'Voltar pro quarto',
    otherLang: 'EN',
    otherLangHref: '/en',
    otherLangTextHref: '/en/text',
    textHref: '/texto',
    homeHref: '/',
    musicSoon: 'As trilhas de cada disco chegam em breve.',
    bark: 'au!',
  },
  objects: {
    poster: { label: 'Pôster · sobre mim', section: 'about' },
    bass: { label: 'Contrabaixo · sobre mim', section: 'about' },
    notebook: { label: 'Notebook · experiência', section: 'experience' },
    console: { label: 'Videogame · projetos', section: 'projects' },
    cards: { label: 'Cartas TCG · skills', section: 'skills' },
    corkboard: { label: 'Mural · formação', section: 'education' },
    phone: { label: 'Celular flip · contato', section: 'contact' },
    ozzy: { label: 'Ozzy · o garoto-propaganda', section: 'ozzy' },
    turntable: { label: 'Toca-discos · troque a vibe', section: 'turntable' },
  },
  discs: {
    metal: { title: 'Sobre mim', genre: 'nu-metal · 2000' },
    goth: { title: 'Projetos', genre: 'post-punk · 1983' },
    industrial: { title: 'Experiência', genre: 'post-grunge · 2001' },
    indie: { title: 'Skills', genre: 'indie · melancolia' },
    lofi: { title: 'Contato', genre: 'lo-fi · fim de tarde' },
  },
  sections: {
    about: {
      kicker: 'player 1',
      title: 'Sobre mim',
      paragraphs: [
        'Sou o João Pedro, de Cuiabá. Comecei como backend e hoje sou analista fullstack na Mineral Net, cuidando do projeto do planejamento até ele rodar no servidor.',
        'Estudo Sistemas de Informação na UFMT (conclusão prevista em dez 2027) e ando me aprofundando em arquitetura e sistemas distribuídos.',
        'Fora do código: toco contrabaixo, sou fã de metal dos anos 2000, jogo RPG de mesa e coleciono projeto feito só pela graça.',
      ],
    },
    experience: {
      kicker: '$ cat exp.log',
      title: 'Experiência',
      jobs: [
        {
          role: 'Backend → Analista Fullstack',
          company: 'Mineral Net',
          period: 'out 2024 – atual · Cuiabá',
          bullets: [
            'Credenciamento da EXPOMINERIO (8.000+ pessoas/ano): crachás, e-mails de confirmação, venda de ingressos e check-in por QR code.',
            'App de campo offline-first para geólogos (Flutter + SQLite), com sincronização last-write-wins: acabou a perda de dados em áreas sem sinal.',
            'Paginação que cortou 7 s por requisição.',
            'Fila de e-mails recuperada em ~32 min às 4h da manhã, durante o evento ao vivo.',
            'APIs REST em FastAPI e microsserviços NestJS, tudo em Docker, com deploy e manutenção no servidor.',
          ],
        },
        {
          role: 'Backend (voluntário)',
          company: 'Infocorp Empresa Júnior',
          period: 'out 2025 – out 2026',
          bullets: ['APIs de gestão de documentos em Express/TypeScript com MinIO e Knex, para clientes de fora da UFMT.'],
        },
        {
          role: 'Pesquisa em saúde digital',
          company: 'ViSE · Triagem em saúde mental',
          period: '2026 – atual',
          bullets: [
            'Laravel + Flutter para coleta de indicadores de saúde nas escolas.',
            'Ferramenta de apoio à triagem de saúde mental de adolescentes num CAPSi.',
          ],
        },
        {
          role: 'Suporte técnico',
          company: 'Odeon',
          period: 'ago – out 2024',
          bullets: ['Base de conhecimento que acelerou o atendimento do time.'],
        },
      ],
    },
    projects: {
      kicker: 'INSERT CARTRIDGE',
      title: 'Projetos',
      intro: 'Cada cartucho é um projeto. Todos abertos no GitHub.',
      repo: 'repo',
      items: [
        { name: 'divide-ai', desc: 'Despesas compartilhadas · NestJS, Vue, Docker', color: '#8a2be2' },
        { name: 'aws_lambda_sextou', desc: 'Bot serverless · Lambda, EventBridge, SNS', color: '#ff5fd2' },
        { name: 'chip8_emulator_vascodagama', desc: 'Tela estilo CHIP-8 em pixel art · Rust, SDL2', color: '#ffd34d' },
        { name: 'recomendaMusic', desc: 'Motor de recomendação · C#, ASP.NET Core', color: '#39ff14' },
        { name: 'visao_computacional_basica_bobinha', desc: 'Detecção de movimento · Python, OpenCV', color: '#3bc8ff' },
        { name: 'analise_carteira_investimentos', desc: 'Análise de ações brasileiras · Python', color: '#e2333b' },
      ],
    },
    skills: {
      kicker: 'DECK · 19 cartas',
      title: 'Skills',
      tiers: { prod: '★★★ produção', work: '★★ dia a dia', personal: '★ pessoal' },
      legend: 'Raridade = onde usei. Mítica (símbolo laranja, holográfica): produção. Rara (dourado): dia a dia no trabalho. Comum: projetos pessoais.',
      hint: 'Toque numa carta pra ver de perto.',
    },
    education: {
      kicker: 'mural',
      title: 'Formação',
      items: [
        { title: 'Sistemas de Informação · UFMT', period: '2024 – dez 2027 (previsto)' },
        { title: 'Segurança Digital e Proteção de Dados · Uninter', period: 'abr – out 2026' },
        { title: 'AWS Serverless Demonstrated', period: 'abr 2026 · válida até abr 2028' },
        { title: 'Microsoft Azure Fundamentals', period: 'jul 2026' },
        { title: 'Node.js avançado com Clean Architecture, NestJS e TypeScript · Udemy', period: 'mar 2026' },
      ],
      languages: 'Português nativo · inglês fluente.',
    },
    contact: {
      kicker: '1 nova mensagem',
      title: 'Contato',
      text: 'Conecte-se comigo: minhas redes tão aqui embaixo, bora conversar!',
      links: [
        { label: 'LinkedIn', href: LINKEDIN, sub: 'joao-pedro-oliveira-dev' },
        { label: 'GitHub', href: GITHUB, sub: 'pasteldiventu' },
        { label: 'Instagram', href: INSTAGRAM, sub: '@jp_om_' },
      ],
    },
    ozzy: {
      kicker: 'au au',
      title: 'Ozzy',
      text: 'Esse é o Ozzy, meu cachorro. Tá aqui pra ser o garoto-propaganda.',
      alt: 'Ozzy, um pastor-alemão preto e caramelo, sentado de língua de fora',
    },
    recruiter: {
      kicker: 'em 30 segundos',
      title: 'João Pedro Oliveira',
      summary:
        'Dev fullstack em Cuiabá (UTC−4), analista fullstack na Mineral Net. Procura vagas remotas de backend ou fullstack, júnior a pleno.',
      rows: [
        { label: 'Stack', value: 'Python/FastAPI, TypeScript/NestJS, Vue.js, PostgreSQL, Docker, Flutter, Laravel' },
        { label: 'Destaques', value: 'Evento de 8.000+ pessoas · app offline-first sem perda de dados · −7 s por requisição' },
        { label: 'Formação', value: 'Sistemas de Informação · UFMT (dez 2027)' },
        { label: 'Idiomas', value: 'Português nativo · inglês fluente' },
      ],
    },
    turntable: {
      kicker: 'toca-discos',
      title: 'Troque a vibe',
      text: 'Cada disco lá embaixo é uma seção com a sua própria trilha. Trocar o disco muda as cores do quarto, as luzes e até o céu da janela.',
    },
  },
}
