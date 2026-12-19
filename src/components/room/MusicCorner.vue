<script setup lang="ts">
import IsoBox from './IsoBox.vue'
import IsoPlane from './IsoPlane.vue'
import RoomObject from './RoomObject.vue'

const spines = Array.from({ length: 14 }, (_, i) => ({ x: 8 + i * 6, c: ['#8a2be2', '#ff4fd8', '#ff7a1a', '#8bac0f', '#e0a44a', '#ddd', '#3bc8ff'][i % 7] }))

/** Qual pedaço desenhar: o Room ordena os pedaços pela profundidade do ângulo atual. */
defineProps<{ part?: string }>()
</script>

<template>
  <template v-if="!part || part === 'rack'">
  <!-- rack com discos + toca-discos -->
  <RoomObject id="turntable">
    <IsoBox :x="282" :y="0" :w="100" :d="74" :h="56" color="#2b2b33" />
    <IsoPlane plane="faceY" :x="282" :y="74" :z="56">
      <rect v-for="s in spines" :key="s.x" class="spine" :x="s.x" y="12" width="4" height="36" :fill="s.c" />
    </IsoPlane>
    <IsoBox :x="290" :y="6" :z="56" :w="84" :d="62" :h="10" color="#8a5a32" />
    <IsoPlane plane="flat" :x="290" :y="6" :z="66">
      <circle cx="38" cy="31" r="27" fill="#222" />
      <g class="rspin">
        <circle cx="38" cy="31" r="25" fill="#111" />
        <circle cx="38" cy="31" r="18" fill="none" stroke="#2a2a2a" stroke-width="1.5" />
        <circle cx="38" cy="31" r="12" fill="none" stroke="#2a2a2a" stroke-width="1.5" />
        <circle cx="38" cy="31" r="8" class="t-lab" />
        <rect x="36" y="24" width="4" height="4" fill="#fff8" />
      </g>
      <circle cx="38" cy="31" r="1.5" fill="#ddd" />
      <g class="room-arm">
        <line x1="76" y1="8" x2="56" y2="40" stroke="#ccc" stroke-width="3" />
        <circle cx="76" cy="8" r="4" fill="#666" />
      </g>
    </IsoPlane>
  </RoomObject>

  
  </template><template v-if="!part || part === 'speaker'">
  <!-- caixa de som -->
  <IsoBox :x="386" :y="4" :w="28" :d="28" :h="78" color="#1d1d22" />
  <IsoPlane plane="faceY" :x="386" :y="32" :z="78">
    <circle cx="14" cy="20" r="7" fill="#333" />
    <circle class="cone" cx="14" cy="50" r="10" fill="#333" stroke="#555" stroke-width="2" />
    <circle class="cone t-acc" cx="14" cy="50" r="4" />
  </IsoPlane>
  </template>
</template>
