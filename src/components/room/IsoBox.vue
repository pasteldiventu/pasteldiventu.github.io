<script setup lang="ts">
import { computed } from 'vue'
import { facing, pts, shade } from '@/lib/iso'

/** Caixa isométrica: tampo + face frontal-esquerda (+y) + face frontal-direita (+x). */
const p = defineProps<{ x: number; y: number; z?: number; w: number; d: number; h: number; color: string }>()
const faces = computed(() => {
  const { x, y, w, d, h, color } = p
  const z = p.z ?? 0
  const fc = facing()
  return {
    top: pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]),
    left: pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]),
    right: pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]),
    cTop: shade(color, 0.18),
    /* a face que vira pra câmera clareia, a outra escurece */
    cLeft: shade(color, -0.08 - (1 - fc.y) * 0.5),
    cRight: shade(color, -0.3 + (fc.x - 0.707) * 0.75),
  }
})
</script>

<template>
  <polygon :points="faces.top" :fill="faces.cTop" />
  <polygon :points="faces.left" :fill="faces.cLeft" />
  <polygon :points="faces.right" :fill="faces.cRight" />
</template>
