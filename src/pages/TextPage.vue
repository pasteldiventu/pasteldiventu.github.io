<script setup lang="ts">
import type { SectionId } from '@/data/types'
import { useContent } from '@/composables/useContent'
import { usePageHead } from '@/composables/usePageHead'
import AppHeader from '@/components/ui/AppHeader.vue'
import SectionBody from '@/components/sections/SectionBody.vue'

/** Versão em texto: tudo numa página só, rápida de ler e fácil pro Google. */
usePageHead(true)
const content = useContent()
const ORDER: SectionId[] = ['recruiter', 'about', 'experience', 'projects', 'skills', 'education', 'contact', 'ozzy']
</script>

<template>
  <div class="textpage">
    <AppHeader text-page />
    <main class="text-main">
      <h1>{{ content.meta.title }}</h1>
      <SectionBody v-for="id in ORDER" :id="id" :key="id" plain />
    </main>
  </div>
</template>
