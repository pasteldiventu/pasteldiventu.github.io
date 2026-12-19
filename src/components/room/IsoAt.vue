<script setup lang="ts">
import { computed } from 'vue'
import { at } from '@/lib/iso'

/** Posiciona arte em coordenadas de tela a partir de um ponto 3D do quarto. */
const p = defineProps<{ x: number; y: number; z?: number }>()
const transform = computed(() => at(p.x, p.y, p.z ?? 0))
</script>

<template>
  <g :transform="transform"><slot /></g>
</template>
