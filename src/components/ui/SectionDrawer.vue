<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import type { SectionId } from '@/data/types'
import { useContent } from '@/composables/useContent'
import SectionBody from '@/components/sections/SectionBody.vue'

/** Gaveta lateral com a seção aberta. Fecha com Esc, botão ou clique fora (no mobile). */
const p = defineProps<{ section: SectionId | null }>()
const emit = defineEmits<{ close: [] }>()
const content = useContent()
const panel = ref<HTMLElement>()
const closeBtn = ref<HTMLButtonElement>()

watch(
  () => p.section,
  async (s) => {
    if (!s) return
    await nextTick()
    panel.value?.scrollTo({ top: 0 })
    closeBtn.value?.focus({ preventScroll: true })
  },
)
</script>

<template>
  <aside ref="panel" class="drawer" :class="{ on: !!section }" :aria-hidden="!section" :inert="!section" @keydown.esc="emit('close')">
    <button ref="closeBtn" type="button" class="x" :aria-label="content.ui.close" @click="emit('close')">✕</button>
    <Transition name="swap" mode="out-in">
      <SectionBody v-if="section" :id="section" :key="section">
        <template #turntable>
          <p class="hint-arrow">↓ {{ content.ui.discs }}</p>
        </template>
      </SectionBody>
    </Transition>
  </aside>
</template>
