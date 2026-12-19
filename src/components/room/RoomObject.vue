<script setup lang="ts">
import { computed } from 'vue'
import type { ObjectId } from '@/data/types'
import { useContent } from '@/composables/useContent'

/** Objeto clicável do quarto: foco por teclado, rótulo acessível e destaque no hover. */
const p = defineProps<{ id: ObjectId }>()
const content = useContent()
const label = computed(() => content.value.objects[p.id].label)
</script>

<template>
  <g class="obj" :data-obj="id" :data-l="label" tabindex="0" role="button" :aria-label="label">
    <slot />
  </g>
</template>
