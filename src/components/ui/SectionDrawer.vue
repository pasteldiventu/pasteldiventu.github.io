<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import type { SectionId } from '@/data/types'
import { useContent } from '@/composables/useContent'
import { SHEET_TOP } from '@/lib/sheet'
import SectionBody from '@/components/sections/SectionBody.vue'

/**
 * Seção aberta. Desktop: gaveta lateral. Celular: painel que sobe de baixo,
 * com alça pra expandir (tocar/arrastar pra cima) ou fechar (arrastar pra baixo).
 * Fecha com Esc ou com o botão.
 */
const p = defineProps<{ section: SectionId | null }>()
const emit = defineEmits<{ close: [] }>()
const content = useContent()
const panel = ref<HTMLElement>()
const closeBtn = ref<HTMLButtonElement>()
const full = ref(false)
const dragY = ref(0)
let startY = 0
let dragging = false

watch(
  () => p.section,
  async (s) => {
    full.value = false
    dragY.value = 0
    if (!s) return
    await nextTick()
    panel.value?.scrollTo({ top: 0 })
    closeBtn.value?.focus({ preventScroll: true })
  },
)

function onHandleDown(e: PointerEvent) {
  dragging = true
  startY = e.clientY
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function onHandleMove(e: PointerEvent) {
  if (!dragging) return
  dragY.value = e.clientY - startY
}
function onHandleUp() {
  if (!dragging) return
  dragging = false
  const d = dragY.value
  dragY.value = 0
  if (Math.abs(d) < 8) full.value = !full.value // toque na alça: expande/recolhe
  else if (d < -50) full.value = true
  else if (d > 90) {
    if (full.value) full.value = false
    else emit('close')
  }
}
</script>

<template>
  <aside
    ref="panel"
    class="drawer"
    :class="{ on: !!section, full, dragging: dragY !== 0 }"
    :style="{ '--sheet-top': `${SHEET_TOP * 100}svh`, '--drag': `${Math.max(dragY, full ? -9999 : -60)}px` }"
    :aria-hidden="!section"
    :inert="!section"
    @keydown.esc="emit('close')"
  >
    <button
      type="button"
      class="sheet-handle"
      :aria-label="full ? content.ui.collapse : content.ui.expand"
      @pointerdown="onHandleDown"
      @pointermove="onHandleMove"
      @pointerup="onHandleUp"
      @pointercancel="onHandleUp"
    ><span /></button>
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
