<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { CARDS } from '@/data/cards'
import { useContent } from '@/composables/useContent'
import MtgCard from './MtgCard.vue'

/** Grade de cartas + visão ampliada (carta na mão, inclinando com o mouse e reflexo de luz). */
const content = useContent()
const s = computed(() => content.value.sections.skills)
const open = ref<number | null>(null)
const big = ref<HTMLElement>()
const closeBtn = ref<HTMLButtonElement>()
let opener: HTMLElement | null = null

function show(i: number, e: MouseEvent | KeyboardEvent) {
  opener = e.currentTarget as HTMLElement
  open.value = i
}
function close() {
  open.value = null
  opener?.focus()
}
function step(d: number) {
  if (open.value === null) return
  open.value = (open.value + d + CARDS.length) % CARDS.length
}
function onKey(e: KeyboardEvent) {
  if (open.value === null) return
  if (e.key === 'Escape') {
    e.stopPropagation()
    close()
  } else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}
/* inclina a carta seguindo o ponteiro; o reflexo acompanha */
function tilt(e: PointerEvent) {
  const el = big.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${((0.5 - y) * 18).toFixed(2)}deg`)
  el.style.setProperty('--ry', `${((x - 0.5) * 22).toFixed(2)}deg`)
  el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
  el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
}
function untilt() {
  big.value?.style.setProperty('--rx', '0deg')
  big.value?.style.setProperty('--ry', '0deg')
}

watch(open, async (v, old) => {
  if (v === null) return document.removeEventListener('keydown', onKey, true)
  if (old === null) document.addEventListener('keydown', onKey, true)
  await nextTick()
  closeBtn.value?.focus()
})
onBeforeUnmount(() => document.removeEventListener('keydown', onKey, true))
</script>

<template>
  <ul class="deck">
    <li v-for="(c, i) in CARDS" :key="c.name">
      <button type="button" class="deck-card" :aria-label="c.name" @click="show(i, $event)">
        <MtgCard :card="c" :lang="content.lang" :index="i" :total="CARDS.length" :tier-label="s.tiers[c.tier]" />
      </button>
    </li>
  </ul>
  <p class="legend">{{ s.hint }} {{ s.legend }}</p>

  <Teleport to="body">
    <Transition name="inspect">
      <div v-if="open !== null" class="inspect" role="dialog" aria-modal="true" :aria-label="CARDS[open].name" @click.self="close">
        <button ref="closeBtn" type="button" class="x inspect-x" :aria-label="content.ui.close" @click="close">✕</button>
        <button type="button" class="inspect-nav prev" aria-label="←" @click="step(-1)">‹</button>
        <div ref="big" class="inspect-card" @pointermove="tilt" @pointerleave="untilt">
          <Transition name="flip" mode="out-in">
            <MtgCard :key="open" :card="CARDS[open]" :lang="content.lang" :index="open" :total="CARDS.length" :tier-label="s.tiers[CARDS[open].tier]" />
          </Transition>
          <div class="inspect-glare" aria-hidden="true" />
        </div>
        <button type="button" class="inspect-nav next" aria-label="→" @click="step(1)">›</button>
      </div>
    </Transition>
  </Teleport>
</template>
