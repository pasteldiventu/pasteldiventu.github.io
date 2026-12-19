<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { DISCS } from '@/data/discs'
import type { Disc, SectionId } from '@/data/types'
import { useContent } from '@/composables/useContent'
import { stage } from '@/composables/useStage'
import { music, spotify } from '@/audio/music'
import { sfx } from '@/audio/sfx'

const props = defineProps<{ reducedMotion: boolean }>()
const emit = defineEmits<{ open: [section: SectionId] }>()
const content = useContent()

const vinyl = ref<HTMLElement>()
const sleeves = ref<HTMLElement>()
const busy = ref(false)
const spHost = ref<HTMLElement>()
const blocked = ref(false)
const status = ref<{ title: string; sub: string } | null>(null)

const current = computed(() => DISCS.find((d) => d.id === stage.discId) ?? null)
const nowTitle = computed(() => {
  if (status.value) return status.value.title
  if (!current.value) return content.value.ui.noDisc
  const t = content.value.discs[current.value.id].title
  return (stage.phase === 'paused' ? '❚❚ ' : '▶ ') + t
})
const nowSub = computed(() => {
  if (status.value) return status.value.sub
  if (!current.value) return content.value.ui.chooseDisc
  return `${current.value.song} — ${current.value.artist}`
})
/* o player do Spotify aparece quando o disco no prato tem faixa */
const showSpotify = computed(() => !!current.value?.spotifyTrackId && ['dropping', 'playing', 'paused'].includes(stage.phase))

onMounted(() => {
  if (spHost.value) spotify.attach(spHost.value)
  /* pausou/despausou pelo player do Spotify: o toca-discos e as luzes acompanham */
  spotify.onBlocked = () => {
    if (!current.value?.spotifyTrackId) return
    blocked.value = true
    stage.phase = 'paused' // o disco para de girar até a pessoa dar play
  }
  spotify.onState = (paused) => {
    if (!paused) blocked.value = false
    if (busy.value || !current.value?.spotifyTrackId) return
    if (stage.phase === 'playing' || stage.phase === 'paused') stage.phase = paused ? 'paused' : 'playing'
  }
})

const wait = (ms: number) => new Promise((r) => setTimeout(r, props.reducedMotion ? Math.min(ms, 50) : ms))
const vinylBg = (d: Disc) =>
  `radial-gradient(circle,#ddd 0 3%,${d.label} 3.5% 30%,#111 31%),repeating-radial-gradient(circle,#161616 0 2px,#222 2px 3px)`
const sleeveEl = (id: string) => sleeves.value?.querySelector<HTMLElement>(`[data-disc="${id}"]`) ?? null

/** Disco voando entre a capa e o prato (GSAP, posição fixa na tela). */
async function fly(d: Disc, inward: boolean) {
  const from = sleeveEl(d.id)
  const to = vinyl.value
  if (!from || !to) return
  const a = from.getBoundingClientRect()
  const b = to.getBoundingClientRect()
  const ghost = document.createElement('div')
  ghost.className = 'fly-vinyl'
  Object.assign(ghost.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px`, background: vinylBg(d) })
  document.body.appendChild(ghost)
  const far = { x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2), scale: (a.width * 0.85) / b.width, rotation: -140, opacity: 0.2 }
  const near = { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 }
  const dur = props.reducedMotion ? 0 : 0.65
  await (inward
    ? gsap.fromTo(ghost, far, { ...near, duration: dur, ease: 'power3.out' })
    : gsap.fromTo(ghost, near, { ...far, duration: dur, ease: 'power2.in' }))
  ghost.remove()
}

async function choose(d: Disc) {
  if (busy.value || stage.discId === d.id) return
  busy.value = true
  blocked.value = false
  const ui = content.value.ui
  const swapping = !!current.value
  if (current.value) {
    const old = current.value
    music.stop()
    music.prepare(d)
    stage.phase = 'lifting'
    status.value = { title: ui.changing, sub: ui.lifting }
    await wait(650)
    stage.phase = 'returning'
    await fly(old, false)
    stage.phase = 'searching'
    status.value = { title: ui.changing, sub: ui.searching }
    sfx.crackle(1400)
    await wait(1500)
  }
  if (!swapping) music.prepare(d) // já começa a carregar a faixa no toque
  sfx.click()
  stage.phase = 'inserting'
  stage.discId = d.id
  await fly(d, true)
  stage.phase = 'dropping'
  await wait(600)
  sfx.needle()
  status.value = null
  stage.theme = d.theme
  stage.bpm = d.bpm
  stage.phase = 'playing'
  music.play(d)
  await wait(700)
  emit('open', d.section)
  busy.value = false
}

function toggle() {
  if (!current.value || busy.value) return
  if (stage.phase === 'playing') {
    stage.phase = 'paused'
    music.pause()
  } else {
    stage.phase = 'playing'
    music.resume(current.value)
  }
}

async function eject() {
  if (!current.value || busy.value) return
  busy.value = true
  const old = current.value
  music.stop()
  stage.phase = 'lifting'
  await wait(600)
  stage.phase = 'returning'
  await fly(old, false)
  stage.discId = null
  stage.phase = 'idle'
  stage.theme = 'night'
  stage.bpm = 0
  busy.value = false
}

function onSleeveKey(e: KeyboardEvent) {
  const list = [...(sleeves.value?.querySelectorAll<HTMLElement>('.sleeve') ?? [])]
  const i = list.indexOf(e.target as HTMLElement)
  if (i < 0) return
  if (e.key === 'ArrowRight') list[(i + 1) % list.length].focus()
  if (e.key === 'ArrowLeft') list[(i - 1 + list.length) % list.length].focus()
}

defineExpose({ focusFirst: () => sleeves.value?.querySelector<HTMLElement>('.sleeve')?.focus() })
</script>

<template>
  <section class="discbar" :aria-label="content.ui.discs">
    <div class="tt" :class="stage.phase">
      <div class="platter" />
      <div ref="vinyl" class="vinyl" :class="{ on: !!current && stage.phase !== 'returning' && stage.phase !== 'inserting' }" :style="current ? { background: vinylBg(current) } : {}" />
      <div class="arm" />
    </div>
    <div class="np" aria-live="polite">
      <div class="np-t">{{ nowTitle }}</div>
      <div class="np-g">{{ nowSub }}</div>
      <div class="np-row">
        <button v-show="!showSpotify" type="button" :aria-label="stage.phase === 'paused' ? content.ui.play : content.ui.pause" :disabled="!current" @click="toggle">
          {{ stage.phase === 'paused' ? '▶' : '❚❚' }}
        </button>
        <div v-show="showSpotify" class="sp-wrap"><p v-if="blocked" class="sp-hint">{{ content.ui.tapPlay }}</p><div ref="spHost" /></div>
        <button type="button" :aria-label="content.ui.eject" :disabled="!current" @click="eject">⏏</button>
      </div>
    </div>
    <div ref="sleeves" class="sleeves" @keydown="onSleeveKey">
      <button
        v-for="d in DISCS"
        :key="d.id"
        type="button"
        class="sleeve"
        :class="{ out: stage.discId === d.id }"
        :data-disc="d.id"
        :style="{ '--art': d.art }"
        :aria-pressed="stage.discId === d.id"
        @click="choose(d)"
      >
        <span class="s">{{ content.discs[d.id].title }}<small>{{ content.discs[d.id].genre }}</small></span>
      </button>
    </div>
  </section>
</template>
