<script setup lang="ts">
import { computed } from 'vue'
import type { ObjectId, SectionId } from '@/data/types'
import { useContent } from '@/composables/useContent'

/** Atalho acessível: as mesmas seções do quarto, em botões. Passar o mouse acende o objeto. */
const emit = defineEmits<{ open: [section: SectionId, obj: ObjectId]; hover: [obj: ObjectId | null] }>()
const content = useContent()
const ORDER: ObjectId[] = ['poster', 'notebook', 'console', 'cards', 'corkboard', 'phone', 'ozzy']
const items = computed(() =>
  ORDER.map((id) => {
    const [obj, sec] = content.value.objects[id].label.split(' · ')
    /* o Ozzy é o próprio nome da seção */
    if (id === 'ozzy') return { id, obj: sec, sec: obj, section: content.value.objects[id].section }
    return { id, obj, sec: sec.charAt(0).toUpperCase() + sec.slice(1), section: content.value.objects[id].section }
  }),
)
</script>

<template>
  <nav class="menu" :aria-label="content.ui.menu">
    <button
      v-for="it in items"
      :key="it.id"
      type="button"
      @click="emit('open', it.section, it.id)"
      @mouseenter="emit('hover', it.id)"
      @mouseleave="emit('hover', null)"
      @focus="emit('hover', it.id)"
      @blur="emit('hover', null)"
    >
      <b>{{ it.sec }}</b> · {{ it.obj }}
    </button>
  </nav>
</template>
