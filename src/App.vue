<script setup lang="ts">
import { watch, watchEffect } from 'vue'
import { DISCS } from '@/data/discs'
import { themeVars } from '@/data/themes'
import { stage } from '@/composables/useStage'
import { useBeat } from '@/composables/useBeat'

useBeat()

/* aplica o tema do disco como variáveis CSS no <html> (só no navegador) */
if (typeof document !== 'undefined') {
  watchEffect(() => {
    const root = document.documentElement
    for (const [k, v] of Object.entries(themeVars(stage.theme))) root.style.setProperty(k, v)
    root.dataset.theme = stage.theme
  })
  watchEffect(() => {
    const d = DISCS.find((x) => x.id === stage.discId)
    document.documentElement.style.setProperty('--lab', d ? d.label : '#888')
    document.documentElement.classList.toggle('playing', stage.phase === 'playing')
  })
  watch(
    () => stage.lightsOn,
    (on) => document.documentElement.classList.toggle('lights-on', on),
    { immediate: true },
  )
}
</script>

<template>
  <RouterView />
</template>
