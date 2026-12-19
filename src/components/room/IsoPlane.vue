<script setup lang="ts">
import { computed } from 'vue'
import { planeTransform, type Plane } from '@/lib/iso'

/** Desenha o conteúdo do slot "colado" num plano isométrico (parede, chão ou face de caixa). */
const p = defineProps<{ plane: Plane; x: number; y: number; z?: number }>()
const transform = computed(() => planeTransform(p.plane, p.x, p.y, p.z ?? 0))
</script>

<template>
  <g :transform="transform"><slot /></g>
</template>
