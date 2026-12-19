/**
 * Projeção isométrica do quarto.
 * x corre ao longo da parede direita, y ao longo da parede esquerda, z é altura.
 * O canto do fundo fica em (0,0,0); o quarto mede ROOM × ROOM × WALL.
 */
import { reactive } from 'vue'

export const ROOM = 480
export const WALL = 300
const OX = 540
const OY = 330

export type Vec3 = [number, number, number?]

/**
 * Câmera: yaw gira o quarto em torno do eixo vertical (arrastar pro lado);
 * pitch muda a altura do olhar (arrastar pra cima/baixo).
 * yaw = pitch = 0 é a vista isométrica original. Tudo que usa project() re-projeta sozinho.
 */
export const view = reactive({ yaw: 0, pitch: 0 })
export const YAW_LIMIT = 0.66 // ~38°: além de 45° uma das paredes some de perfil
export const PITCH_MIN = -0.26 // olhar a ~15° do chão
export const PITCH_MAX = 0.35 // olhar a ~50°, quase de cima
const C = ROOM / 2
const E0 = Math.PI / 6 // elevação da vista original (30°)
const OYC = OY + C - WALL / 2 // pivô no meio da altura do quarto

function camera() {
  const e = E0 + view.pitch
  const ky = Math.sin(e) / Math.sin(E0)
  const kz = Math.cos(e) / Math.cos(E0)
  /* olhando mais de cima o chão "cresce": encolhe tudo pra caber no quadro */
  const fit = Math.min(1, 840 / (2 * (240 * ky + 150 * kz) + 60))
  return { c: Math.cos(view.yaw), s: Math.sin(view.yaw), ky, kz, fit }
}

/** Parte linear da projeção (vetores, sem a origem). */
function linear(dx: number, dy: number, dz: number): [number, number] {
  const { c, s, ky, kz, fit } = camera()
  const u = dx * c - dy * s
  const v = dx * s + dy * c
  return [(u - v) * fit, ((u + v) / 2 * ky - dz * kz) * fit]
}

export function project(x: number, y: number, z = 0): [number, number] {
  const [sx, sy] = linear(x - C, y - C, z - WALL / 2)
  return [OX + sx, OYC + sy]
}

/** Escala atual da cena (pros desenhos 2D em pé, como o Ozzy e o baixo). */
export function sceneScale(): number {
  return camera().fit
}

/** Quanto cada face frontal está virada pra câmera (1 = de frente, 0 = de perfil). */
export function facing(): { x: number; y: number } {
  const c = Math.cos(view.yaw)
  const s = Math.sin(view.yaw)
  return { x: (c + s) / Math.SQRT2, y: (c - s) / Math.SQRT2 }
}

export function pts(list: Vec3[]): string {
  return list
    .map(([x, y, z]) => project(x, y, z ?? 0).map((n) => +n.toFixed(1)).join(','))
    .join(' ')
}

export function shade(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16)
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(amount < 0 ? v * (1 + amount) : v + (255 - v) * amount),
  )
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('')
}

/**
 * Planos onde dá pra desenhar arte 2D "colada":
 * - wallL: parede esquerda (x=0); origem no canto superior esquerdo visível (maior y, topo)
 * - wallR: parede direita (y=0); origem no menor x, topo
 * - faceY: face frontal-esquerda de uma caixa (plano y constante), mesma orientação de wallR
 * - faceX: face frontal-direita de uma caixa (plano x constante), mesma orientação de wallL
 * - flat:  plano horizontal (chão ou tampo), u segue +x e v segue +y
 */
export type Plane = 'wallL' | 'wallR' | 'faceY' | 'faceX' | 'flat'

/* direções 3D dos eixos u (→) e v (↓) da arte de cada plano */
const AXES: Record<Plane, [[number, number, number], [number, number, number]]> = {
  wallL: [[0, -1, 0], [0, 0, -1]],
  faceX: [[0, -1, 0], [0, 0, -1]],
  wallR: [[1, 0, 0], [0, 0, -1]],
  faceY: [[1, 0, 0], [0, 0, -1]],
  flat: [[1, 0, 0], [0, 1, 0]],
}
const f = (n: number) => +n.toFixed(4)

export function planeTransform(plane: Plane, x: number, y: number, z = 0): string {
  const [px, py] = project(x, y, z)
  const [a, b] = linear(...AXES[plane][0])
  const [c, d] = linear(...AXES[plane][1])
  return `matrix(${f(a)},${f(b)},${f(c)},${f(d)},${+px.toFixed(1)},${+py.toFixed(1)})`
}

export function at(x: number, y: number, z = 0): string {
  const [px, py] = project(x, y, z)
  const k = sceneScale()
  return `translate(${+px.toFixed(1)} ${+py.toFixed(1)})` + (Math.abs(k - 1) > 0.002 ? ` scale(${k.toFixed(3)})` : '')
}

/**
 * Ordem de pintura dos móveis pro ângulo atual (algoritmo do pintor).
 * Cada pedaço tem a pegada no chão (x0..x1, y0..y1). Se um está inteiro
 * atrás do outro num eixo, ele é pintado antes; empates e casos diagonais
 * caem na profundidade do centro, que depende do yaw.
 */
export interface Footprint { x0: number; x1: number; y0: number; y1: number }

export function paintOrder<T extends { box: Footprint }>(items: T[]): T[] {
  const { c, s } = camera()
  const depth = (b: Footprint) => ((b.x0 + b.x1) / 2) * (c + s) + ((b.y0 + b.y1) / 2) * (c - s)
  const before = (a: Footprint, b: Footprint) => {
    const ax = a.x1 <= b.x0
    const ay = a.y1 <= b.y0
    const bx = b.x1 <= a.x0
    const by = b.y1 <= a.y0
    if ((ax && !by) || (ay && !bx)) return true
    if ((bx && !ay) || (by && !ax)) return false
    return depth(a) < depth(b)
  }
  const left = [...items]
  const out: T[] = []
  while (left.length) {
    /* candidatos: ninguém que sobrou precisa vir antes deles; entre eles, o mais ao fundo */
    const free = left.filter((a) => left.every((b) => b === a || !before(b.box, a.box)))
    const pool = free.length ? free : left // ciclo (não deve acontecer): cai na profundidade
    const pick = left.indexOf(pool.reduce((m, a) => (depth(a.box) < depth(m.box) ? a : m)))
    out.push(left.splice(pick, 1)[0])
  }
  return out
}
