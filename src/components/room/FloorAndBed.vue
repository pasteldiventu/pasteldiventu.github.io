<script setup lang="ts">
import IsoBox from './IsoBox.vue'
import IsoPlane from './IsoPlane.vue'
import IsoAt from './IsoAt.vue'
import RoomObject from './RoomObject.vue'
import { useContent } from '@/composables/useContent'

const content = useContent()

const cards = [
  { x: 0, y: 0, r: -12, c: '#ffd34d' },
  { x: 30, y: 6, r: 8, c: '#39ff14' },
  { x: 16, y: 40, r: 24, c: '#3bc8ff' },
  { x: 58, y: 28, r: -30, c: '#ff5fd2' },
  { x: 50, y: 64, r: 5, c: '#8a2be2' },
]

/** Qual pedaço desenhar: o Room ordena os pedaços pela profundidade do ângulo atual. */
defineProps<{ part?: string }>()
</script>

<template>
  <template v-if="!part || part === 'rug'">
  <!-- tapete + cartas TCG -->
  <IsoPlane plane="flat" :x="170" :y="180">
    <rect width="200" height="190" rx="14" fill="#5e1f3c" />
    <rect x="12" y="12" width="176" height="166" rx="10" fill="none" stroke="#d14a7a" stroke-width="4" stroke-dasharray="10 6" />
  </IsoPlane>
  <RoomObject id="cards">
    <IsoPlane plane="flat" :x="210" :y="230">
      <g v-for="(c, i) in cards" :key="i" class="card" :transform="`translate(${c.x} ${c.y}) rotate(${c.r})`">
        <rect width="26" height="36" rx="3" fill="#f4ecff" />
        <rect x="3" y="3" width="20" height="16" :fill="c.c" />
        <rect x="3" y="23" width="20" height="3" fill="#bbb" />
        <rect x="3" y="28" width="14" height="3" fill="#bbb" />
      </g>
    </IsoPlane>
    <IsoBox :x="300" :y="290" :w="22" :d="30" :h="18" color="#1d6b8a" />
  </RoomObject>

  
  </template><template v-if="!part || part === 'dog'">
  <!-- Ozzy, pastor-alemão sentado -->
  <IsoBox :x="372" :y="78" :w="96" :d="86" :h="10" color="#7a1f2e" />
  <RoomObject id="ozzy">
    <IsoAt :x="420" :y="120" :z="10">
      <g transform="scale(1.4)">
        <g class="dog">
          <ellipse cx="0" cy="2" rx="34" ry="8" fill="#0004" />
          <path class="tail" d="M16 -4 q20 6 34 -6" stroke="#1e1712" stroke-width="8" fill="none" stroke-linecap="round" />
          <ellipse class="breath" cx="8" cy="-16" rx="22" ry="16" fill="#1e1712" />
          <ellipse cx="14" cy="-6" rx="14" ry="7" fill="#b9793e" />
          <path d="M-14 -50 C-4 -62 18 -52 22 -30 C24 -18 12 -10 -2 -12Z" fill="#1e1712" />
          <ellipse cx="-8" cy="-34" rx="12" ry="20" fill="#c98a4a" />
          <rect x="-17" y="-30" width="7" height="30" rx="3" fill="#c98a4a" />
          <rect x="-6" y="-30" width="7" height="30" rx="3" fill="#b9793e" />
          <ellipse cx="-14" cy="0" rx="5" ry="3" fill="#d9a066" />
          <ellipse cx="-3" cy="0" rx="5" ry="3" fill="#d9a066" />
          <g class="head">
            <path class="ear" d="M-22 -60 L-27 -90 L-12 -70Z" fill="#1e1712" /><path d="M-21 -64 L-24 -84 L-15 -70Z" fill="#c98a4a" />
            <path d="M2 -60 L5 -90 L-8 -70Z" fill="#1e1712" /><path d="M0 -64 L3 -84 L-5 -70Z" fill="#c98a4a" />
            <ellipse cx="-10" cy="-60" rx="14" ry="12" fill="#c98a4a" />
            <path d="M-18 -70 Q-10 -76 -2 -70 L-4 -62 Q-10 -60 -16 -62Z" fill="#3a2a1e" />
            <ellipse cx="-10" cy="-50" rx="8" ry="7" fill="#1e1712" />
            <ellipse cx="-10" cy="-54" rx="3.5" ry="2.5" fill="#000" />
            <g class="eyes">
              <circle cx="-16" cy="-62" r="1.8" fill="#000" /><circle cx="-4" cy="-62" r="1.8" fill="#000" />
              <circle cx="-15.5" cy="-62.5" r=".6" fill="#fff" /><circle cx="-3.5" cy="-62.5" r=".6" fill="#fff" />
            </g>
            <path class="tongue" d="M-13 -46 Q-10 -36 -7 -46Z" fill="#e8607a" />
          </g>
          <g class="bubble" opacity="0">
            <rect x="-56" y="-118" width="40" height="22" rx="8" fill="#fff" />
            <path d="M-30 -97 L-24 -88 L-24 -97Z" fill="#fff" />
            <text x="-36" y="-102" text-anchor="middle" font-family="VT323" font-size="16" fill="#111" class="bark-text">{{ content.ui.bark }}</text>
          </g>
        </g>
      </g>
    </IsoAt>
  </RoomObject>

  
  </template><template v-if="!part || part === 'bed'">
  <!-- cama -->
  <IsoBox :x="0" :y="358" :w="10" :d="114" :h="92" color="#3a2216" />
  <IsoPlane plane="faceX" :x="10" :y="472" :z="92">
    <rect x="8" y="10" width="98" height="34" rx="6" fill="#00000030" />
    <rect x="8" y="52" width="98" height="20" rx="4" fill="#00000020" />
  </IsoPlane>
  <IsoBox :x="10" :y="360" :w="176" :d="110" :h="24" color="#4a2d1d" />
  <IsoBox :x="12" :y="362" :z="24" :w="172" :d="106" :h="16" color="#efe9f7" />
  <IsoBox :x="18" :y="374" :z="40" :w="38" :d="84" :h="12" color="#ffffff" />
  <IsoBox :x="20" :y="378" :z="52" :w="34" :d="76" :h="2" color="#f3f0fa" />
  <IsoBox :x="64" :y="360" :z="40" :w="120" :d="110" :h="4" color="#6a2bb0" />
  <IsoBox :x="64" :y="470" :z="14" :w="120" :d="3" :h="30" color="#5a2398" />
  <IsoBox :x="64" :y="360" :z="44" :w="12" :d="110" :h="2" color="#9a6be0" />
  <IsoBox :x="186" :y="358" :w="8" :d="114" :h="46" color="#3a2216" />

  <!-- celular flip -->
  <RoomObject id="phone">
    <g class="phone">
      <IsoBox :x="120" :y="404" :z="44" :w="14" :d="26" :h="4" color="#9aa3b5" />
      <IsoPlane plane="faceY" :x="120" :y="430" :z="48">
        <rect x="2" y="0" width="10" height="3" class="t-acc phone-led" />
      </IsoPlane>
    </g>
  </RoomObject>
  </template>
</template>
