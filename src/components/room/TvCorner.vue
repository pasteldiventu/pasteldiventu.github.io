<script setup lang="ts">
import IsoBox from './IsoBox.vue'
import IsoPlane from './IsoPlane.vue'
import RoomObject from './RoomObject.vue'

/* vaga-lumes da caverna azul na tela */
const motes = [[46, 50, 1.2], [58, 30, 0.9], [96, 52, 1.3], [88, 12, 0.8], [36, 20, 1], [70, 56, 0.9], [102, 34, 1.1], [14, 14, 0.8]].map(([x, y, r], i) => ({ x, y, r, delay: `-${(i * 0.7).toFixed(1)}s` }))
const pad =
  'M4 4 C10 1 26 1 32 4 C36 8 37 18 34 22 C32 24 29 23 27 19 C24 15 12 15 9 19 C7 23 4 24 2 22 C-1 18 0 8 4 4Z'
</script>

<template>
  <RoomObject id="console">
    <!-- rack -->
    <IsoBox :x="0" :y="88" :w="64" :d="160" :h="30" color="#3b2c4f" />
    <IsoPlane plane="faceY" :x="0" :y="248" :z="30">
      <rect x="6" y="8" width="52" height="3" fill="#00000040" />
    </IsoPlane>
    <!-- TV de tela fina -->
    <IsoBox :x="10" :y="138" :z="30" :w="24" :d="30" :h="3" color="#1a1a1e" />
    <IsoBox :x="17" :y="150" :z="33" :w="4" :d="6" :h="20" color="#1a1a1e" />
    <IsoBox :x="20" :y="98" :z="50" :w="6" :d="110" :h="66" color="#141418" />
    <IsoPlane plane="faceX" :x="26" :y="208" :z="116">
      <rect x="4" y="4" width="102" height="58" class="tv-screen" fill="#18304d" />
      <!-- paródia: "Hollow Commit", o bugzinho que vive no código -->
      <g class="tv-game hk">
        <defs>
          <linearGradient id="hkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#081238" />
            <stop offset=".6" stop-color="#1c4aa3" />
            <stop offset="1" stop-color="#a8dcff" />
          </linearGradient>
          <clipPath id="hkClip"><rect x="4" y="4" width="102" height="58" /></clipPath>
        </defs>
        <g clip-path="url(#hkClip)">
        <rect x="4" y="4" width="102" height="58" fill="url(#hkSky)" />
        <ellipse cx="70" cy="63" rx="44" ry="10" fill="#d8f2ff" opacity=".55" />
        <path d="M4 40 C10 34 8 22 16 12 M8 62 C14 50 10 44 18 36" stroke="#08163a" stroke-width="2.4" fill="none" />
        <path d="M106 18 C98 26 102 40 96 52" stroke="#08163a" stroke-width="2.4" fill="none" />
        <circle v-for="(m, i) in motes" :key="i" class="hk-mote" :cx="m.x" :cy="m.y" :r="m.r" fill="#8ff0ff" :style="{ animationDelay: m.delay }" />
        <ellipse cx="22" cy="61" rx="19" ry="6" fill="#0a1a46" />
        <!-- o cavaleiro: máscara de chifres, capa, agulha -->
        <g class="hk-knight" transform="translate(22 38) scale(1.2)">
          <path class="hk-cloak" d="M-7 4 Q-10 13 -6 17 L-2 15 L1 18 L4 15 L7 17 Q10 12 7 4 Z" fill="#1d3576" stroke="#0a1430" stroke-width=".6" />
          <rect x="-3" y="15" width="2" height="4" fill="#0b0b12" />
          <rect x="1" y="15" width="2" height="4" fill="#0b0b12" />
          <line x1="6" y1="11" x2="15" y2="7" stroke="#e8e8f0" stroke-width="1.1" stroke-linecap="round" />
          <path d="M-3.5 -5 C-5.5 -9 -6.5 -12 -4.5 -15 C-3.8 -12 -2.8 -9 -1.5 -6.5Z M3.5 -5 C5.5 -9 6.5 -12 4.5 -15 C3.8 -12 2.8 -9 1.5 -6.5Z" fill="#f4f4f8" />
          <ellipse cx="0" cy="-1" rx="6" ry="5.5" fill="#f4f4f8" />
          <ellipse cx="-2.2" cy="-.6" rx="1.5" ry="2.2" fill="#000" />
          <ellipse cx="2.2" cy="-.6" rx="1.5" ry="2.2" fill="#000" />
        </g>
        </g>
        <!-- título com arabescos -->
        <g fill="#fff" stroke="#fff" font-family="'DM Serif Display', serif">
          <path d="M52 16 H66 M76 16 H90" stroke-width=".6" />
          <circle cx="71" cy="16" r="1.4" stroke="none" />
          <circle cx="51" cy="16" r=".9" stroke="none" />
          <circle cx="91" cy="16" r=".9" stroke="none" />
          <text x="71" y="28" text-anchor="middle" font-size="11" stroke="none" textLength="50" lengthAdjust="spacingAndGlyphs">HOLLOW</text>
          <text x="71" y="40" text-anchor="middle" font-size="11" stroke="none" textLength="52" lengthAdjust="spacingAndGlyphs">COMMIT</text>
          <path d="M50 45 Q60 42 66 45 M76 45 Q82 42 92 45" stroke-width=".6" fill="none" />
          <ellipse cx="71" cy="46" rx="3" ry="2" stroke-width=".6" fill="none" />
        </g>
      </g>
    </IsoPlane>
    <!-- videogame -->
    <IsoBox :x="16" :y="214" :z="30" :w="40" :d="30" :h="8" color="#bdb8c9" />
    <IsoPlane plane="faceY" :x="16" :y="244" :z="38">
      <circle cx="6" cy="4" r="1.6" class="t-acc power" />
      <rect x="14" y="3" width="18" height="2" fill="#888" />
    </IsoPlane>
    <!-- controle sem fio -->
    <IsoPlane plane="flat" :x="32" :y="164" :z="30">
      <g transform="scale(1.3) translate(26 1) rotate(90)">
        <path :d="pad" fill="#8a8d94" transform="translate(0 1.4)" />
        <path :d="pad" fill="#f2f2f2" stroke="#b9bcc2" stroke-width=".6" />
        <circle cx="9" cy="8" r="3.3" fill="#2a2a2e" /><circle cx="9" cy="8" r="2.1" fill="#3a3a40" />
        <circle cx="13.5" cy="14.5" r="2.9" fill="#4a4f5a" />
        <rect x="12.9" y="12.3" width="1.2" height="4.4" fill="#8a8f9a" /><rect x="11.3" y="13.9" width="4.4" height="1.2" fill="#8a8f9a" />
        <circle cx="23" cy="14.5" r="3.3" fill="#2a2a2e" /><circle cx="23" cy="14.5" r="2.1" fill="#3a3a40" />
        <ellipse cx="14.6" cy="6.8" rx="1.3" ry=".8" fill="#d0d2d6" /><ellipse cx="21.4" cy="6.8" rx="1.3" ry=".8" fill="#d0d2d6" />
        <circle cx="18" cy="6.6" r="2.3" fill="#e4e6ea" stroke-width="1" class="guide" />
        <circle cx="28" cy="5.6" r="1.4" fill="#f0a020" /><circle cx="30.4" cy="8" r="1.4" fill="#d8262e" />
        <circle cx="28" cy="10.4" r="1.4" fill="#3aa53a" /><circle cx="25.6" cy="8" r="1.4" fill="#2a62c9" />
      </g>
    </IsoPlane>
  </RoomObject>
</template>
