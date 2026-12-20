<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import gsap from 'gsap'
import { ROOM as R, WALL as H, YAW_LIMIT, PITCH_MIN, PITCH_MAX, paintOrder, pts, project, view, type Footprint } from '@/lib/iso'
import type { ObjectId, SectionId } from '@/data/types'
import { useContent } from '@/composables/useContent'
import { stage } from '@/composables/useStage'
import { sfx } from '@/audio/sfx'
import RoomShell from './RoomShell.vue'
import WallDecor from './WallDecor.vue'
import DeskArea from './DeskArea.vue'
import MusicCorner from './MusicCorner.vue'
import TvCorner from './TvCorner.vue'
import FloorAndBed from './FloorAndBed.vue'

const props = defineProps<{ reducedMotion: boolean }>()
const emit = defineEmits<{ open: [section: SectionId, obj: ObjectId] }>()
const content = useContent()

/* móveis que mudam de ordem conforme o ângulo (ver paintOrder) */
type Piece = { key: string; comp: object; part: string; box: Footprint }
const PIECES: Piece[] = [
  { key: 'desk', comp: DeskArea, part: 'desk', box: { x0: 36, x1: 252, y0: 0, y1: 80 } },
  { key: 'chair', comp: DeskArea, part: 'chair', box: { x0: 174, x1: 228, y0: 94, y1: 143 } },
  { key: 'tv', comp: TvCorner, part: '', box: { x0: 0, x1: 64, y0: 88, y1: 248 } },
  { key: 'rack', comp: MusicCorner, part: 'rack', box: { x0: 282, x1: 382, y0: 0, y1: 74 } },
  { key: 'speaker', comp: MusicCorner, part: 'speaker', box: { x0: 386, x1: 414, y0: 4, y1: 32 } },
  { key: 'bass', comp: WallDecor, part: 'bass', box: { x0: 460, x1: 488, y0: 14, y1: 38 } },
  { key: 'dog', comp: FloorAndBed, part: 'dog', box: { x0: 372, x1: 468, y0: 78, y1: 164 } },
  { key: 'bed', comp: FloorAndBed, part: 'bed', box: { x0: 0, x1: 194, y0: 358, y1: 472 } },
]
const ordered = computed(() => paintOrder(PIECES))

const svg = ref<SVGSVGElement>()
const stageEl = ref<HTMLElement>()
const sceneEl = ref<HTMLElement>()
const tip = reactive({ text: '', x: 0, y: 0, on: false, left: false })
const touchLike = () => window.matchMedia('(hover: none)').matches

/* ---------- câmera (viewBox animado) ---------- */
const HOME = { x: 40, y: 0, w: 1000, h: 850 }
const vb = reactive({ ...HOME })
const viewBox = computed(() => `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`)

/**
 * Zoom no objeto, centralizado na parte do quarto que fica visível:
 * right = largura da gaveta lateral (px); coverTop = y na página onde começa o painel de baixo (celular).
 */
function focusOn(obj: ObjectId, cover: { right?: number; coverTop?: number } = {}) {
  const el = svg.value?.querySelector<SVGGElement>(`[data-obj="${obj}"]`)
  if (!el || !svg.value) return
  stage.focus = obj
  const r = svg.value.getBoundingClientRect()
  const top = r.top + window.scrollY
  const b = el.getBBox()
  const w = Math.max(b.width * 2.8, 360)
  const h = w * (HOME.h / HOME.w)
  const visX = Math.max(0.35, 1 - (cover.right ?? 0) / r.width)
  const visY = cover.coverTop == null ? 1 : Math.min(1, Math.max(0.3, (cover.coverTop - top) / r.height))
  const cx = b.x + b.width / 2
  const cy = b.y + b.height / 2
  gsap.to(vb, { x: cx - (w * visX) / 2, y: cy - (h * visY) / 2, w, h, duration: props.reducedMotion ? 0 : 0.9, ease: 'power3.inOut' })
}

function resetCamera() {
  stage.focus = null
  gsap.to(vb, { ...HOME, duration: props.reducedMotion ? 0 : 0.8, ease: 'power3.inOut' })
}

/* ---------- luz apagada → acesa ---------- */
const dark = ref(0.86)
const windowPts = computed(() => pts([[0, 170, 262], [0, 290, 262], [0, 290, 152], [0, 170, 152]]))
const beamPts = computed(() => pts([[0, 170, 0], [0, 290, 0], [120, 330, 0], [120, 210, 0]]))
const maskRect = { x: -200, y: -200, w: 1500, h: 1300 }

function lightsOn(instant = false) {
  stage.lightsOn = true
  if (instant || props.reducedMotion) {
    dark.value = 0
    return
  }
  gsap
    .timeline()
    .to(dark, { value: 0.25, duration: 0.06 })
    .to(dark, { value: 0.8, duration: 0.08 })
    .to(dark, { value: 0.15, duration: 0.05, delay: 0.12 })
    .to(dark, { value: 0.55, duration: 0.07 })
    .to(dark, { value: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 })
}

/* ---------- onda de luz quando o disco troca ---------- */
const ripple = ref<SVGCircleElement>()
const rp = computed(() => project(328, 37, 66))
watch(
  () => stage.theme,
  () => {
    if (!ripple.value || props.reducedMotion) return
    gsap.fromTo(ripple.value, { attr: { r: 10 }, opacity: 0.7 }, { attr: { r: 1100 }, opacity: 0, duration: 1.6, ease: 'power2.out' })
  },
)

/* ---------- interação com objetos ---------- */
function objectFrom(e: Event) {
  return (e.target as Element).closest<SVGGElement>('.obj')
}

async function activate(el: SVGGElement) {
  const obj = el.dataset.obj as ObjectId
  const section = content.value.objects[obj].section
  if (!props.reducedMotion) {
    if (obj === 'ozzy') {
      sfx.bark()
      const dog = el.querySelector('.dog')
      const bubble = el.querySelector('.bubble')
      gsap.timeline()
        .to(dog, { y: -10, duration: 0.16, ease: 'power2.out' })
        .to(dog, { y: 0, duration: 0.22, ease: 'bounce.out' })
        .to(dog, { y: -6, duration: 0.12, ease: 'power2.out' })
        .to(dog, { y: 0, duration: 0.2, ease: 'bounce.out' })
      gsap.fromTo(bubble, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.2, yoyo: true, repeat: 1, repeatDelay: 0.7 })
      await new Promise((r) => setTimeout(r, 450))
    } else {
      sfx.click()
      gsap.fromTo(el, { y: 0 }, { y: -6, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' })
    }
  }
  emit('open', section, obj)
}

function onClick(e: MouseEvent) {
  const o = objectFrom(e)
  if (o) void activate(o)
}
function onKey(e: KeyboardEvent) {
  const o = objectFrom(e)
  if (o && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault()
    void activate(o)
  }
}

/* ---------- tooltip, parallax e luz do cursor ---------- */
let raf = 0
let mx = 0.5
let my = 0.5
function onMove(e: MouseEvent) {
  const o = objectFrom(e)
  /* no toque não existe "passar o mouse": a dica ficaria presa e podia vazar da tela */
  tip.on = !!o && !touchLike()
  if (o && tip.on) {
    tip.text = o.dataset.l ?? ''
    tip.left = e.clientX > window.innerWidth * 0.6
    tip.x = tip.left ? e.clientX - 16 : e.clientX + 16
    tip.y = e.clientY + 16
  }
  const r = stageEl.value!.getBoundingClientRect()
  mx = (e.clientX - r.left) / r.width
  my = (e.clientY - r.top) / r.height
  if (!raf) raf = requestAnimationFrame(applyMove)
}
function applyMove() {
  raf = 0
  const s = stageEl.value
  if (!s) return
  s.style.setProperty('--mx', `${(mx * 100).toFixed(1)}%`)
  s.style.setProperty('--my', `${(my * 100).toFixed(1)}%`)
  if (sceneEl.value) {
    const tilt = props.reducedMotion || stage.focus ? 0 : 1
    sceneEl.value.style.transform = `rotateY(${((mx - 0.5) * 6 * tilt).toFixed(2)}deg) rotateX(${(-(my - 0.5) * 4 * tilt).toFixed(2)}deg)`
  }
}
function onLeave() {
  tip.on = false
  mx = 0.5
  my = 0.5
  applyMove()
}

/* ---------- arrastar pra girar (lado) e inclinar (cima/baixo) o quarto ---------- */
const PX = 0.0042 // radianos por pixel arrastado
const AXES = {
  yaw: { min: -YAW_LIMIT, max: YAW_LIMIT },
  pitch: { min: PITCH_MIN, max: PITCH_MAX },
} as const
type Axis = keyof typeof AXES
const soft = (a: Axis) => ({ min: AXES[a].min * 0.8, max: AXES[a].max * 0.8 })
const drag = reactive({ on: false, moved: false })
const start = { x: 0, y: 0, yaw: 0, pitch: 0 }
const last = { x: 0, y: 0, t: 0 }
const vel = { yaw: 0, pitch: 0 }
let spinRaf = 0
const pending = { yaw: view.yaw, pitch: view.pitch }
let viewRaf = 0
let suppressClick = false

/* passou do limite suave? resiste como elástico até o limite duro */
function rubber(a: Axis, v: number) {
  const s = soft(a)
  const hard = AXES[a]
  if (v > s.max) return s.max + (hard.max - s.max) * (1 - Math.exp(-(v - s.max) / (hard.max - s.max)))
  if (v < s.min) return s.min - (s.min - hard.min) * (1 - Math.exp(-(s.min - v) / (s.min - hard.min)))
  return v
}
function setView(yaw: number, pitch: number) {
  pending.yaw = yaw
  pending.pitch = pitch
  if (!viewRaf) viewRaf = requestAnimationFrame(() => {
    viewRaf = 0
    view.yaw = pending.yaw
    view.pitch = pending.pitch
  })
}
const canSpin = () => stage.lightsOn && !stage.focus

function onDown(e: PointerEvent) {
  if (!canSpin() || e.button !== 0) return
  cancelAnimationFrame(spinRaf)
  gsap.killTweensOf(view)
  drag.on = true
  drag.moved = false
  start.x = last.x = e.clientX
  start.y = last.y = e.clientY
  start.yaw = view.yaw
  start.pitch = view.pitch
  last.t = performance.now()
  vel.yaw = vel.pitch = 0
}
function onDragMove(e: PointerEvent) {
  if (!drag.on) return
  const dx = e.clientX - start.x
  const dy = e.clientY - start.y
  if (!drag.moved && (e.pointerType === 'touch' ? Math.abs(dx) : Math.hypot(dx, dy)) < 6) return
  if (!drag.moved) {
    drag.moved = true
    tip.on = false
    stageEl.value?.setPointerCapture(e.pointerId)
  }
  const now = performance.now()
  const dt = Math.max(1, now - last.t)
  vel.yaw = 0.8 * vel.yaw + 0.2 * (((e.clientX - last.x) * PX) / dt) // rad/ms suavizado
  vel.pitch = e.pointerType === 'touch' ? 0 : 0.8 * vel.pitch + 0.2 * (((e.clientY - last.y) * PX * 0.7) / dt)
  last.x = e.clientX
  last.y = e.clientY
  last.t = now
  /* arrastar pra baixo sobe o olhar (mais chão), como girar uma maquete na mão */
  const tilt = e.pointerType === 'touch' ? 0 : 1
  setView(rubber('yaw', start.yaw + dx * PX), rubber('pitch', start.pitch + dy * PX * 0.7 * tilt))
}
function onUp(e: PointerEvent) {
  if (!drag.on) return
  drag.on = false
  if (!drag.moved) return
  /* o clique que o navegador dispara logo após soltar não deve abrir objeto */
  suppressClick = true
  setTimeout(() => (suppressClick = false), 0)
  stageEl.value?.releasePointerCapture?.(e.pointerId)
  if (props.reducedMotion) return settle()
  coast()
}
/* inércia: continua girando e desacelera, depois volta pra dentro do limite */
function coast() {
  let vy = vel.yaw * 16 // rad por quadro
  let vp = vel.pitch * 16
  const step = () => {
    vy *= 0.93
    vp *= 0.9
    view.yaw = rubber('yaw', view.yaw + vy)
    view.pitch = rubber('pitch', view.pitch + vp)
    if (Math.abs(vy) + Math.abs(vp) > 0.0008) spinRaf = requestAnimationFrame(step)
    else settle()
  }
  spinRaf = requestAnimationFrame(step)
}
function settle() {
  const clamp = (a: Axis, v: number) => Math.min(soft(a).max, Math.max(soft(a).min, v))
  const yaw = clamp('yaw', view.yaw)
  const pitch = clamp('pitch', view.pitch)
  if (yaw === view.yaw && pitch === view.pitch) return
  gsap.to(view, { yaw, pitch, duration: props.reducedMotion ? 0 : 0.6, ease: 'elastic.out(1, 0.6)' })
}
/* duplo clique: volta pra vista original */
function resetView() {
  if (!canSpin()) return
  gsap.to(view, { yaw: 0, pitch: 0, duration: props.reducedMotion ? 0 : 0.9, ease: 'power3.inOut' })
}
function eatClick(e: MouseEvent) {
  if (suppressClick) {
    suppressClick = false
    e.stopPropagation()
    e.preventDefault()
  }
}
/* teclado: [ ] giram, - = inclinam */
function onSpinKey(e: KeyboardEvent) {
  if (!canSpin()) return
  const k = { '[': ['yaw', -0.2], ']': ['yaw', 0.2], '-': ['pitch', -0.12], '=': ['pitch', 0.12] }[e.key] as [Axis, number] | undefined
  if (!k) return
  const [a, d] = k
  gsap.to(view, { [a]: Math.min(soft(a).max, Math.max(soft(a).min, view[a] + d)), duration: 0.4, ease: 'power2.out' })
}

onMounted(() => {
  window.addEventListener('keydown', onSpinKey)
  /* quem já entrou nesta sessão não precisa acender a luz de novo */
  try {
    if (sessionStorage.getItem('lights') === 'on') {
      stage.introDone = true
      lightsOn(true)
    }
  } catch {
    /* sem storage, segue com a intro */
  }
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  cancelAnimationFrame(spinRaf)
  cancelAnimationFrame(viewRaf)
  window.removeEventListener('keydown', onSpinKey)
  gsap.killTweensOf(view)
})

defineExpose({ focusOn, resetCamera, lightsOn })
</script>

<template>
  <div
    ref="stageEl"
    class="stage"
    :class="{ off: !stage.lightsOn, focused: !!stage.focus, grabbing: drag.moved && drag.on }"
    @mousemove="onMove"
    @mouseleave="onLeave"
    @pointerdown="onDown"
    @pointermove="onDragMove"
    @pointerup="onUp"
    @pointercancel="onUp"
    @click.capture="eatClick"
    @dblclick="resetView"
  >
    <div ref="sceneEl" class="scene">
      <svg
        ref="svg"
        class="room"
        :viewBox="viewBox"
        role="group"
        :aria-label="content.ui.hint"
        @click="onClick"
        @keydown="onKey"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" class="stop-sky1" />
            <stop offset="1" class="stop-sky2" />
          </linearGradient>
          <radialGradient id="glowG" cx="60%" cy="45%" r="60%">
            <stop offset="0" class="stop-glow" />
            <stop offset="1" class="stop-glow" stop-opacity="0" />
          </radialGradient>
          <mask id="darkMask" maskUnits="userSpaceOnUse" :x="maskRect.x" :y="maskRect.y" :width="maskRect.w" :height="maskRect.h">
            <rect :x="maskRect.x" :y="maskRect.y" :width="maskRect.w" :height="maskRect.h" fill="#fff" />
            <polygon :points="windowPts" fill="#000" />
            <polygon :points="beamPts" fill="#555" />
          </mask>
        </defs>

        <RoomShell />
        <WallDecor part="wall" />
        <FloorAndBed part="rug" />
        <component :is="p.comp" v-for="p in ordered" :key="p.key" :part="p.part" />

        <!-- luz ambiente do tema, pulsa na batida -->
        <polygon class="glow-layer" :points="pts([[0, 0, H], [R, 0, H], [R, 0, 0], [R, R, 0], [0, R, 0], [0, R, H]])" fill="url(#glowG)" pointer-events="none" />
        <circle ref="ripple" class="ripple" :cx="rp[0]" :cy="rp[1]" r="0" pointer-events="none" />
        <!-- escuridão da intro (a janela continua acesa) -->
        <rect
          class="darkness"
          :x="maskRect.x"
          :y="maskRect.y"
          :width="maskRect.w"
          :height="maskRect.h"
          fill="#04020a"
          :opacity="dark"
          mask="url(#darkMask)"
          pointer-events="none"
        />
      </svg>
    </div>
    <div class="cursor-light" aria-hidden="true" />
    <div class="tip" :class="{ on: tip.on, left: tip.left }" :style="{ left: `${tip.x}px`, top: `${tip.y}px` }" aria-hidden="true">{{ tip.text }}</div>
  </div>
</template>
