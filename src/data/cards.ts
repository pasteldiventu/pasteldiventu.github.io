import type { Locale, Tier } from './types'

/**
 * Deck de skills em formato de carta estilo Magic (homenagem: símbolos e moldura próprios).
 * Cor da moldura: W branco (ordem/testes), U azul (intelecto), B preto (poder com custo),
 * R vermelho (velocidade), G verde (força bruta), A artefato (ferramenta), M dourado (multicolor).
 * Raridade = onde usei: prod (mítica, holográfica) · work (rara) · personal (comum).
 */
export type CardColor = 'W' | 'U' | 'B' | 'R' | 'G' | 'A' | 'M'

interface CardText { type: string; text: string; flavor: string }
export interface SkillCard {
  name: string
  tier: Tier
  color: CardColor
  /** custo: dígitos = genérico, letras W U B R G = cor */
  cost: string
  /** força/resistência (só criaturas) */
  pt?: string
  /** monograma da arte */
  mono: string
  pt_BR: CardText
  en: CardText
}

export const CARDS: SkillCard[] = [
  { name: 'Python · FastAPI', tier: 'prod', color: 'U', cost: '2U', pt: '3/4', mono: 'Py',
    pt_BR: { type: 'Criatura — Serpente Assíncrona', text: 'Ímpeto. Quando entra no campo, escreve a própria documentação OpenAPI.', flavor: 'Tipada por fora, rápida por dentro.' },
    en: { type: 'Creature — Async Serpent', text: 'Haste. When it enters the battlefield, it writes its own OpenAPI docs.', flavor: 'Typed on the outside, fast on the inside.' } },
  { name: 'PostgreSQL', tier: 'prod', color: 'G', cost: '4GG', pt: '6/6', mono: 'Pg',
    pt_BR: { type: 'Criatura — Elefante', text: 'Atropelar. Transações não podem ser desfeitas pela metade.', flavor: 'Se sentir o chão tremer, é um JOIN de seis tabelas.' },
    en: { type: 'Creature — Elephant', text: "Trample. Transactions can't be half undone.", flavor: "If the ground shakes, it's a six-table JOIN." } },
  { name: 'Docker', tier: 'prod', color: 'U', cost: '3U', pt: '4/5', mono: 'Dk',
    pt_BR: { type: 'Criatura — Baleia Portuária', text: 'Quando entra no campo, empacote uma permanente que você controla. Ela funciona igual em qualquer mesa.', flavor: 'Na minha máquina funciona. Na sua também.' },
    en: { type: 'Creature — Harbor Whale', text: 'When it enters the battlefield, package a permanent you control. It works the same at any table.', flavor: 'Works on my machine. And on yours.' } },
  { name: 'TypeScript · NestJS', tier: 'prod', color: 'W', cost: '2WW', pt: '3/5', mono: 'Ts',
    pt_BR: { type: 'Criatura — Guardião Tipado', text: 'Vigilância. Não pode ser atacada por erros de tipo.', flavor: 'undefined não passará.' },
    en: { type: 'Creature — Typed Guardian', text: "Vigilance. Can't be attacked by type errors.", flavor: 'undefined shall not pass.' } },
  { name: 'Express · Knex · MinIO', tier: 'prod', color: 'R', cost: '1RR', pt: '3/2', mono: 'Ex',
    pt_BR: { type: 'Criatura — Mensageiro', text: 'Ímpeto. Pode carregar arquivos de qualquer tamanho até o balde.', flavor: 'Middleware, query e bucket: o trio da Infocorp.' },
    en: { type: 'Creature — Courier', text: 'Haste. Can carry files of any size to the bucket.', flavor: 'Middleware, query and bucket: the Infocorp trio.' } },
  { name: 'PHP · Laravel', tier: 'prod', color: 'R', cost: '2R', pt: '3/3', mono: 'Lv',
    pt_BR: { type: 'Criatura — Artesão Veterano', text: 'Quando entra no campo, crie uma ficha de Migration.', flavor: 'Velho de guerra. Ainda paga as contas.' },
    en: { type: 'Creature — Veteran Artisan', text: 'When it enters the battlefield, create a Migration token.', flavor: 'Battle-worn. Still pays the bills.' } },
  { name: 'Flutter · SQLite', tier: 'prod', color: 'M', cost: '1GU', pt: '2/4', mono: 'Fl',
    pt_BR: { type: 'Criatura — Andarilho Offline', text: 'Continua jogando sem sinal. Ao reconectar, sincronize: a última escrita vence.', flavor: 'Feito pros geólogos no meio do mato.' },
    en: { type: 'Creature — Offline Wanderer', text: 'Keeps playing with no signal. On reconnect, sync: last write wins.', flavor: 'Built for geologists in the middle of nowhere.' } },
  { name: 'Vue.js', tier: 'prod', color: 'G', cost: '1G', pt: '2/2', mono: 'Vu',
    pt_BR: { type: 'Criatura — Elfo Reativo', text: 'Sempre que um estado muda, esta criatura se atualiza sozinha.', flavor: 'Este quarto inteiro é ela.' },
    en: { type: 'Creature — Reactive Elf', text: 'Whenever a state changes, this creature updates itself.', flavor: 'This whole room is her.' } },
  { name: 'Pytest', tier: 'prod', color: 'W', cost: 'W', mono: 'Pt',
    pt_BR: { type: 'Instantânea', text: 'Previna todo bug que seria causado neste turno. Se todos os testes passarem, compre um card.', flavor: 'Verde ou não sobe.' },
    en: { type: 'Instant', text: 'Prevent all bugs that would be dealt this turn. If every test passes, draw a card.', flavor: "Green or it doesn't ship." } },
  { name: 'Pandas', tier: 'work', color: 'G', cost: '2G', pt: '2/3', mono: 'Pd',
    pt_BR: { type: 'Criatura — Panda', text: 'Quando entra no campo, transforme até três planilhas em um DataFrame.', flavor: 'Come CSV no café da manhã.' },
    en: { type: 'Creature — Panda', text: 'When it enters the battlefield, turn up to three spreadsheets into one DataFrame.', flavor: 'Eats CSV for breakfast.' } },
  { name: 'Nginx', tier: 'work', color: 'A', cost: '2', mono: 'Nx',
    pt_BR: { type: 'Artefato — Portal', text: 'Todo dano destinado à porta 80 é redirecionado para a 443.', flavor: 'Todo request passa por aqui primeiro.' },
    en: { type: 'Artifact — Gate', text: 'All damage that would be dealt to port 80 is redirected to 443.', flavor: 'Every request passes through here first.' } },
  { name: 'MySQL', tier: 'work', color: 'U', cost: '2U', pt: '2/3', mono: 'My',
    pt_BR: { type: 'Criatura — Golfinho', text: 'Consultas simples voltam para a mão do dono antes do fim do turno.', flavor: 'Mergulha fundo, volta rápido.' },
    en: { type: 'Creature — Dolphin', text: "Simple queries return to their owner's hand before end of turn.", flavor: 'Dives deep, comes back fast.' } },
  { name: 'TypeORM · Prisma', tier: 'work', color: 'M', cost: '1WU', mono: 'Or',
    pt_BR: { type: 'Artefato — Prisma', text: 'Transforme uma tabela alvo em objeto. Ou o contrário.', flavor: 'SQL sem escrever SQL. Até precisar.' },
    en: { type: 'Artifact — Prism', text: 'Turn target table into an object. Or the other way around.', flavor: 'SQL without writing SQL. Until you have to.' } },
  { name: 'Jest', tier: 'work', color: 'R', cost: '1R', mono: 'Js',
    pt_BR: { type: 'Instantânea', text: 'Tire um snapshot da criatura alvo. Se ela mudar, você é avisado.', flavor: 'Quebrou? Eu vi.' },
    en: { type: 'Instant', text: "Take a snapshot of target creature. If it changes, you're warned.", flavor: 'Broke it? I saw.' } },
  { name: 'AWS Lambda', tier: 'personal', color: 'B', cost: 'B', mono: 'λ',
    pt_BR: { type: 'Feitiço', text: 'Adicione λλλ ao seu pool de servidores. Eles somem quando ninguém está olhando.', flavor: 'Toda sexta, o bot acorda.' },
    en: { type: 'Sorcery', text: "Add λλλ to your server pool. They vanish when nobody's looking.", flavor: 'Every Friday, the bot wakes up.' } },
  { name: 'C# · .NET', tier: 'personal', color: 'B', cost: '3B', pt: '3/4', mono: 'C#',
    pt_BR: { type: 'Criatura — Arquiteto Sombrio', text: 'Quando entra no campo, olhe as músicas do topo do grimório e recomende uma.', flavor: 'Tudo tem uma interface. Até a playlist.' },
    en: { type: 'Creature — Shadow Architect', text: 'When it enters the battlefield, look at the top songs of your library and recommend one.', flavor: 'Everything has an interface. Even the playlist.' } },
  { name: 'OpenCV', tier: 'personal', color: 'U', cost: '1U', mono: 'Cv',
    pt_BR: { type: 'Encantamento', text: 'Você vê todo movimento no campo de batalha.', flavor: 'O olho que tudo detecta.' },
    en: { type: 'Enchantment', text: 'You see every movement on the battlefield.', flavor: 'The all-detecting eye.' } },
  { name: 'Rust', tier: 'personal', color: 'R', cost: '2R', pt: '2/5', mono: 'Rs',
    pt_BR: { type: 'Criatura — Caranguejo', text: 'Não pode ser emprestada duas vezes ao mesmo tempo. Imune a vazamento de memória.', flavor: 'O borrow checker manda lembranças.' },
    en: { type: 'Creature — Crab', text: "Can't be borrowed twice at once. Immune to memory leaks.", flavor: 'The borrow checker sends its regards.' } },
  { name: 'Go', tier: 'personal', color: 'U', cost: '1U', pt: '2/2', mono: 'Go',
    pt_BR: { type: 'Criatura — Gopher', text: 'Pode atacar em várias goroutines ao mesmo tempo.', flavor: 'Simples de propósito.' },
    en: { type: 'Creature — Gopher', text: 'Can attack in several goroutines at once.', flavor: 'Simple on purpose.' } },
]

export const cardText = (c: SkillCard, lang: Locale): CardText => (lang === 'en' ? c.en : c.pt_BR)
