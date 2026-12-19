<script setup lang="ts">
import { useContent } from '@/composables/useContent'

defineProps<{ showRecruiter?: boolean, textPage?: boolean }>()
const emit = defineEmits<{ recruiter: [] }>()
const content = useContent()
</script>

<template>
  <header class="top">
    <RouterLink :to="content.ui.homeHref" class="brand">
      <span class="brand-name">João Pedro Oliveira</span>
      <span class="brand-role">&gt; {{ content.ui.role }} · {{ content.ui.city }}<span class="caret">_</span></span>
    </RouterLink>
    <nav class="top-links">
      <RouterLink v-if="textPage" class="pill solid" :to="content.ui.homeHref">← {{ content.ui.backToRoom }}</RouterLink>
      <RouterLink v-else class="pill" :to="content.ui.textHref">{{ content.ui.textVersion }}</RouterLink>
      <RouterLink class="pill" :to="textPage ? content.ui.otherLangTextHref : content.ui.otherLangHref" :hreflang="content.lang === 'pt' ? 'en' : 'pt-BR'">{{ content.ui.otherLang }}</RouterLink>
      <button v-if="showRecruiter" type="button" class="pill solid" @click="emit('recruiter')">{{ content.ui.recruiter }}</button>
    </nav>
  </header>
</template>
