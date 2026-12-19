<script setup lang="ts">
import { computed } from 'vue'
import { ROOM as R, WALL as H, pts, project } from '@/lib/iso'
import IsoPlane from './IsoPlane.vue'
import IsoBox from './IsoBox.vue'

const wallL = computed(() => pts([[0, 0, H], [0, R, H], [0, R, 0], [0, 0, 0]]))
const wallR = computed(() => pts([[0, 0, H], [R, 0, H], [R, 0, 0], [0, 0, 0]]))
const floor = computed(() => pts([[0, 0, 0], [R, 0, 0], [R, R, 0], [0, R, 0]]))
const baseL = computed(() => pts([[0, 0, 10], [0, R, 10], [0, R, 0], [0, 0, 0]]))
const baseR = computed(() => pts([[0, 0, 10], [R, 0, 10], [R, 0, 0], [0, 0, 0]]))
const beam = computed(() => pts([[0, 170, 0], [0, 290, 0], [120, 330, 0], [120, 210, 0]]))
const planks = Array.from({ length: 12 }, (_, i) => i * 40)

/* pseudo-aleatório determinístico: mesmo resultado no SSG e no navegador */
const rnd = (i: number) => {
  const s = Math.sin(i * 12.9898) * 43758.5453
  return s - Math.floor(s)
}
const stars = Array.from({ length: 16 }, (_, i) => ({ cx: 8 + ((i * 37) % 114), cy: 8 + ((i * 53) % 94), r: i % 3 ? 1.2 : 2, delay: `-${i * 0.4}s` }))
const bulbs = Array.from({ length: 11 }, (_, i) => ({ cx: 20 + i * 40, cy: i % 2 ? 12 : 16, i }))

/* poeira flutuando no feixe de luz da janela */
const dust = computed(() => Array.from({ length: 18 }, (_, i) => {
  const u = rnd(i + 1)
  const v = rnd(i + 31)
  const [x, y] = project(10 + u * 100, 185 + v * 120, 20 + rnd(i + 7) * 120)
  return { x, y, r: 0.8 + rnd(i + 3) * 1.6, dur: `${6 + rnd(i + 9) * 8}s`, delay: `-${rnd(i + 5) * 10}s` }
}))
</script>

<template>
  <g class="shell">
    <!-- o "bloco": espessura das paredes e a base do diorama, aparecem ao girar -->
    <IsoBox :x="-12" :y="-12" :z="-26" :w="R + 12" :h="H + 26" :d="12" color="#cfc6dd" />
    <IsoBox :x="-12" :y="-12" :z="-26" :w="12" :d="R + 12" :h="H + 26" color="#cfc6dd" />
    <IsoBox :x="0" :y="0" :z="-26" :w="R" :d="R" :h="26" color="#3a2d4a" />
    <polygon :points="wallL" class="t-wl" />
    <polygon :points="wallR" class="t-wr" />
    <polygon :points="floor" class="t-fl" />
    <IsoPlane plane="flat" :x="0" :y="0">
      <line v-for="x in planks" :key="x" :x1="x" y1="0" :x2="x" :y2="R" stroke="#0000002e" stroke-width="2" />
    </IsoPlane>
    <polygon :points="baseL" fill="#00000040" />
    <polygon :points="baseR" fill="#00000030" />

    <!-- luz da janela no chão -->
    <polygon :points="beam" class="t-sky2 beam" opacity=".16" />

    <!-- luzinhas -->
    <IsoPlane plane="wallR" :x="20" :y="0" :z="292">
      <path d="M0 0 Q110 26 220 4 T440 6" stroke="#111" fill="none" />
      <circle v-for="b in bulbs" :key="b.i" class="bulb" :class="`t-lc${(b.i % 3) + 1}`" :cx="b.cx" :cy="b.cy" r="5.5" :style="{ '--d': `${b.i * 0.06}s` }" />
    </IsoPlane>
    <IsoPlane plane="wallL" :x="0" :y="470" :z="292">
      <path d="M0 6 Q110 28 220 4 T440 6" stroke="#111" fill="none" />
      <circle v-for="b in bulbs" :key="b.i" class="bulb" :class="`t-lc${((b.i + 1) % 3) + 1}`" :cx="b.cx" :cy="b.cy" r="5.5" :style="{ '--d': `${0.7 + b.i * 0.06}s` }" />
    </IsoPlane>

    <!-- janela: o céu muda com o disco -->
    <IsoPlane plane="wallL" :x="0" :y="290" :z="262">
      <rect width="120" height="110" fill="url(#sky)" />
      <circle cx="84" cy="34" r="16" class="t-moon moon" />
      <g class="stars">
        <circle v-for="(s, i) in stars" :key="i" class="star" :cx="s.cx" :cy="s.cy" :r="s.r" fill="#fff" :style="{ animationDelay: s.delay }" />
        <line class="shooting" x1="20" y1="10" x2="34" y2="17" stroke="#fff" stroke-width="1.5" stroke-linecap="round" />
      </g>
      <path d="M0 96 L18 84 L30 92 L46 78 L64 90 L84 80 L100 92 L120 84 V110 H0Z" fill="#00000066" />
      <rect width="120" height="110" fill="none" stroke="#c9c2e8" stroke-width="6" />
      <line x1="60" y1="0" x2="60" y2="110" stroke="#c9c2e8" stroke-width="4" />
      <line x1="0" y1="55" x2="120" y2="55" stroke="#c9c2e8" stroke-width="4" />
    </IsoPlane>

    <g class="dust" aria-hidden="true">
      <circle v-for="(p, i) in dust" :key="i" :cx="p.x" :cy="p.y" :r="p.r" class="t-moon" :style="{ animationDuration: p.dur, animationDelay: p.delay }" />
    </g>
  </g>
</template>
