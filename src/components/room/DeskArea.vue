<script setup lang="ts">
import { computed } from 'vue'
import { project } from '@/lib/iso'
import IsoBox from './IsoBox.vue'
import IsoPlane from './IsoPlane.vue'
import IsoAt from './IsoAt.vue'
import RoomObject from './RoomObject.vue'

const keys = Array.from({ length: 30 }, (_, i) => ({ x: 2.5 + (i % 10) * 5.3, y: 2.5 + Math.floor(i / 10) * 5.8 }))
/* rodinhas da cadeira: 5 pés em estrela, projetados no chão */
const legs = computed(() => [0, 72, 144, 216, 288].map((a) => {
  const r = (a * Math.PI) / 180
  const [cx, cy] = project(200, 118)
  const [px, py] = project(200 + Math.cos(r) * 22, 118 + Math.sin(r) * 22)
  return { x: +(px - cx).toFixed(1), y: +(py - cy).toFixed(1) }
}))

/** Qual pedaço desenhar: o Room ordena os pedaços pela profundidade do ângulo atual. */
defineProps<{ part?: string }>()
</script>

<template>
  <template v-if="!part || part === 'desk'">
  <!-- mesa -->
  <IsoBox :x="40" :y="0" :w="8" :d="72" :h="72" color="#6b4423" />
  <IsoBox :x="240" :y="0" :w="8" :d="72" :h="72" color="#6b4423" />
  <IsoBox :x="36" :y="0" :z="72" :w="216" :d="80" :h="7" color="#8a5a32" />

  <!-- notebook -->
  <RoomObject id="notebook">
    <IsoBox :x="84" :y="10" :z="79" :w="62" :d="4" :h="42" color="#2a2c33" />
    <IsoPlane plane="faceY" :x="84" :y="14" :z="121">
      <rect x="3" y="3" width="56" height="36" rx="2" class="screen" fill="#0b1220" />
      <g class="screen-text">
        <text x="7" y="14" font-family="VT323" font-size="9" class="t-acc">$ cat exp.log</text>
        <text x="7" y="24" font-family="VT323" font-size="9" class="t-acc">mineral_net: ok</text>
        <text x="7" y="34" font-family="VT323" font-size="9" class="t-acc caret">_</text>
      </g>
    </IsoPlane>
    <IsoBox :x="84" :y="14" :z="79" :w="62" :d="40" :h="3" color="#3a3d46" />
    <IsoPlane plane="flat" :x="87" :y="18" :z="82">
      <rect width="56" height="20" rx="2" fill="#1c1e24" />
      <rect v-for="(k, i) in keys" :key="i" class="key" :x="k.x" :y="k.y" width="4.4" height="4.6" rx=".8" fill="#555a66" />
      <rect x="19" y="24" width="18" height="10" rx="2" fill="#2c2f38" />
    </IsoPlane>
  </RoomObject>

  <!-- lava lamp -->
  <IsoAt :x="180" :y="40" :z="79">
    <path d="M-8 0 L-12 -8 L-6 -48 L6 -48 L12 -8 L8 0Z" fill="#331155" />
    <path d="M-6 -10 L-5 -46 L5 -46 L6 -10Z" class="t-lava" opacity=".35" />
    <ellipse class="blob t-lava" cx="0" cy="-16" rx="4" ry="5" />
    <ellipse class="blob b2 t-lava" cx="1" cy="-30" rx="3" ry="4" />
    <ellipse class="lava-glow t-lava" cx="0" cy="-60" rx="44" ry="32" opacity=".1" />
  </IsoAt>

  <!-- fone -->
  <IsoAt :x="222" :y="34" :z="79">
    <path d="M-16 -4 C-18 -34 18 -34 16 -4" stroke="#222" stroke-width="5" fill="none" />
    <rect x="-22" y="-10" width="10" height="16" rx="4" class="t-acc" />
    <rect x="12" y="-10" width="10" height="16" rx="4" class="t-acc" />
  </IsoAt>

  
  </template><template v-if="!part || part === 'chair'">
  <!-- cadeira gamer -->
  <g class="chair">
    <IsoAt :x="200" :y="118">
      <g v-for="(l, i) in legs" :key="i">
        <line x1="0" y1="-8" :x2="l.x" :y2="l.y - 6" stroke="#222" stroke-width="4" stroke-linecap="round" />
        <circle :cx="l.x" :cy="l.y - 2" r="3.2" fill="#111" />
      </g>
    </IsoAt>
    <IsoBox :x="197" :y="115" :z="8" :w="6" :d="6" :h="30" color="#3a3a40" />
    <IsoBox :x="178" :y="94" :z="38" :w="46" :d="44" :h="9" color="#24202e" />
    <IsoPlane plane="flat" :x="182" :y="98" :z="47">
      <rect width="38" height="36" rx="6" fill="#2e2938" />
      <rect x="15" y="0" width="8" height="36" class="t-acc" opacity=".85" />
    </IsoPlane>
    <IsoBox :x="176" :y="100" :z="47" :w="4" :d="30" :h="3" color="#1a1a1e" />
    <IsoBox :x="174" :y="98" :z="50" :w="8" :d="34" :h="3" color="#2a2a30" />
    <IsoBox :x="222" :y="100" :z="47" :w="4" :d="30" :h="3" color="#1a1a1e" />
    <IsoBox :x="220" :y="98" :z="50" :w="8" :d="34" :h="3" color="#2a2a30" />
    <IsoBox :x="178" :y="136" :z="44" :w="46" :d="7" :h="66" color="#24202e" />
    <IsoPlane plane="faceY" :x="178" :y="143" :z="110">
      <rect x="16" y="4" width="14" height="58" rx="3" class="t-acc" opacity=".85" />
      <rect x="10" y="6" width="26" height="10" rx="4" fill="#0004" />
    </IsoPlane>
    <IsoBox :x="184" :y="137" :z="110" :w="34" :d="6" :h="10" color="#24202e" />
  </g>
  </template>
</template>
