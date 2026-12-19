<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useContent } from '@/composables/useContent'

/** Tela inicial: quarto no escuro, nome digitado e o interruptor. */
const emit = defineEmits<{ enter: [] }>()
const content = useContent()
const typed = ref('')
const full = 'João Pedro Oliveira'
const btn = ref<HTMLButtonElement>()

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    typed.value = full
  } else {
    let i = 0
    const t = setInterval(() => {
      typed.value = full.slice(0, ++i)
      if (i >= full.length) clearInterval(t)
    }, 55)
  }
  btn.value?.focus({ preventScroll: true })
})
</script>

<template>
  <div class="intro">
    <p class="intro-name" aria-hidden="true">{{ typed }}<span class="caret">_</span></p>
    <p class="intro-role">&gt; {{ content.ui.role }} · {{ content.ui.city }}</p>
    <button ref="btn" type="button" class="switch" @click="emit('enter')">
      <span class="switch-plate" aria-hidden="true"><span class="switch-toggle" /></span>
      {{ content.ui.lightsOn }}
    </button>
    <p class="intro-hint">{{ content.ui.lightsHint }}</p>
  </div>
</template>
