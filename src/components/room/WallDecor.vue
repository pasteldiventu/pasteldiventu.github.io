<script setup lang="ts">
import IsoPlane from './IsoPlane.vue'
import IsoAt from './IsoAt.vue'
import RoomObject from './RoomObject.vue'

const drips = [40, 54, 72, 84].map((x, i) => ({ x, h: 6 + i * 3 }))
const mansionWindows = [[46, 108], [84, 108], [56, 98], [74, 98]]
const pins = [[30, 12], [79, 10], [37, 48], [81, 50]]
const inlays = [-200, -188, -176, -163, -148, -132, -120]
const frets = Array.from({ length: 14 }, (_, i) => -206 + i * 9.5)
const tuners = [-212, -219, -226, -233]
const knobs = [[13, -30], [17, -26], [21, -22]]
const strings = [-2.4, -0.8, 0.8, 2.4]
const bassBody =
  'M-4 -8 C-22 -8 -31 -18 -29 -33 C-28 -43 -21 -47 -22 -57 C-23 -67 -31 -76 -25 -86 C-21 -92 -14 -88 -11 -81 L7 -79 C11 -94 22 -97 25 -86 C27 -77 20 -67 20 -57 C21 -47 30 -39 28 -25 C26 -12 14 -8 -4 -8Z'

/** Qual pedaço desenhar: o Room ordena os pedaços pela profundidade do ângulo atual. */
defineProps<{ part?: string }>()
</script>

<template>
  <template v-if="!part || part === 'wall'">
  <!-- pôster paródia -->
  <RoomObject id="poster">
    <IsoPlane plane="wallL" :x="0" :y="446" :z="268">
      <rect width="130" height="150" fill="#0a0a0a" />
      <rect x="5" y="5" width="120" height="140" fill="#140606" stroke="#7a0a0a" stroke-width="2" />
      <text x="65" y="34" text-anchor="middle" font-family="Creepster, 'Metal Mania', serif" font-size="21" fill="#e8e8e8">RESIDENT</text>
      <text x="65" y="66" text-anchor="middle" font-family="Creepster, 'Metal Mania', serif" font-size="34" fill="#c8102e">DEV</text>
      <rect v-for="d in drips" :key="d.x" class="drip" :x="d.x" y="64" width="2.5" :height="d.h" fill="#c8102e" />
      <path d="M40 130 L40 104 L52 96 L52 88 L65 80 L78 88 L78 96 L90 104 L90 130Z" fill="#2a2a2a" />
      <rect x="60" y="112" width="10" height="18" fill="#e0a020" />
      <rect v-for="([x, y], i) in mansionWindows" :key="i" class="mwin" :x="x - 3" :y="y" width="6" height="7" fill="#e0a020" />
      <text x="65" y="140" text-anchor="middle" font-family="VT323, monospace" font-size="11" fill="#bbb" textLength="108" lengthAdjust="spacingAndGlyphs">SURVIVAL DEBUGGING</text>
    </IsoPlane>
  </RoomObject>

  <!-- mural de cortiça -->
  <RoomObject id="corkboard">
    <IsoPlane plane="wallR" :x="150" :y="0" :z="240">
      <rect width="110" height="78" rx="4" fill="#b3824f" stroke="#6b4423" stroke-width="5" />
      <rect x="10" y="10" width="40" height="30" fill="#fff8e6" transform="rotate(-4 30 25)" />
      <rect x="58" y="8" width="42" height="34" fill="#e6f0ff" />
      <rect x="20" y="46" width="34" height="24" fill="#ffe1ec" transform="rotate(5 37 58)" />
      <rect x="62" y="48" width="38" height="22" fill="#fff8e6" />
      <circle v-for="([x, y], i) in pins" :key="i" :cx="x" :cy="y" r="3" fill="#e2333b" />
      <text x="79" y="30" text-anchor="middle" font-family="VT323" font-size="11" fill="#225">AWS</text>
      <text x="30" y="30" text-anchor="middle" font-family="VT323" font-size="10" fill="#522">UFMT</text>
    </IsoPlane>
  </RoomObject>

  
  </template><template v-if="!part || part === 'bass'">
  <!-- contrabaixo sunburst no pedestal -->
  <RoomObject id="bass">
    <IsoAt :x="474" :y="26">
      <g class="bass">
        <defs>
          <radialGradient id="burst" cx="45%" cy="55%" r="60%">
            <stop offset="0" stop-color="#f0b43a" />
            <stop offset=".55" stop-color="#b4521c" />
            <stop offset=".85" stop-color="#4a1a0a" />
            <stop offset="1" stop-color="#140604" />
          </radialGradient>
        </defs>
        <path d="M-16 0 L-2 -40 M16 0 L2 -40 M0 -8 L0 -36" stroke="#1a1a1a" stroke-width="3" fill="none" />
        <rect x="-3.5" y="-210" width="7" height="134" rx="1" fill="#e8c070" />
        <rect v-for="y in inlays" :key="y" x="-2.6" :y="y" width="5.2" :height="y > -150 ? 5 : 3.5" fill="#111" />
        <line v-for="y in frets" :key="y" x1="-3.5" x2="3.5" :y1="y" :y2="y" stroke="#a88a50" stroke-width=".6" />
        <path d="M-3.5 -208 L-6 -236 C-6 -242 3 -244 7 -239 L5 -226 L3.5 -208Z" fill="#e8c070" stroke="#b8904a" stroke-width=".8" />
        <g v-for="y in tuners" :key="y">
          <rect x="-12" :y="y - 1.5" width="7" height="3" rx="1.5" fill="#d8d8d8" />
          <circle cx="-12" :cy="y" r="2.4" fill="#eee" stroke="#999" stroke-width=".5" />
        </g>
        <path :d="bassBody" fill="url(#burst)" stroke="#0d0402" stroke-width="1" />
        <path d="M-17 -77 L8 -76 C14 -71 15 -61 12 -53 L15 -31 C10 -27 5 -25 0 -25 L-15 -31 C-19 -45 -21 -62 -17 -77Z" fill="#111" stroke="#444" stroke-width=".6" />
        <rect x="-8.5" y="-53" width="17" height="4.5" rx="1" fill="#1a1a1a" stroke="#555" stroke-width=".5" />
        <rect x="-9.5" y="-38" width="19" height="4.5" rx="1" fill="#1a1a1a" stroke="#555" stroke-width=".5" />
        <rect x="-7" y="-22" width="14" height="6" rx="1" fill="#d0d0d0" />
        <path d="M11 -34 L24 -24 L19 -17 L7 -26Z" fill="#d0d0d0" />
        <circle v-for="([x, y], i) in knobs" :key="i" :cx="x" :cy="y" r="2" fill="#222" stroke="#ccc" stroke-width=".6" />
        <line v-for="x in strings" :key="x" class="string" :x1="x" y1="-208" :x2="x" y2="-18" stroke="#eee" stroke-width=".55" />
      </g>
    </IsoAt>
  </RoomObject>
  </template>
</template>
