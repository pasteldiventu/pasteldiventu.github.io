<script setup lang="ts">
import { ref } from 'vue'
import type { ObjectId, SectionId } from '@/data/types'
import { stage } from '@/composables/useStage'
import { useContent } from '@/composables/useContent'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { usePageHead } from '@/composables/usePageHead'
import { sfx } from '@/audio/sfx'
import { SHEET_TOP, isPhone } from '@/lib/sheet'
import Room from '@/components/room/Room.vue'
import AppHeader from '@/components/ui/AppHeader.vue'
import DiscBar from '@/components/ui/DiscBar.vue'
import SectionDrawer from '@/components/ui/SectionDrawer.vue'
import SectionMenu from '@/components/ui/SectionMenu.vue'
import IntroOverlay from '@/components/ui/IntroOverlay.vue'

usePageHead()
const content = useContent()
const reduced = useReducedMotion()
const room = ref<InstanceType<typeof Room>>()
const bar = ref<InstanceType<typeof DiscBar>>()

/** objeto do quarto que "representa" cada seção, pra câmera saber onde olhar */
const ANCHOR: Partial<Record<SectionId, ObjectId>> = {
  about: 'poster',
  experience: 'notebook',
  projects: 'console',
  skills: 'cards',
  education: 'corkboard',
  contact: 'phone',
  ozzy: 'ozzy',
  turntable: 'turntable',
}

/* o que a seção aberta cobre do quarto: gaveta à direita (desktop) ou painel de baixo (celular) */
function cover() {
  if (!isPhone()) return { right: Math.min(480, window.innerWidth) }
  return { coverTop: window.innerHeight * SHEET_TOP }
}

function open(section: SectionId, obj?: ObjectId) {
  stage.section = section
  const target = obj ?? ANCHOR[section]
  /* no celular o quarto precisa estar no topo da tela, acima do painel */
  if (isPhone()) window.scrollTo({ top: 0, behavior: 'smooth' })
  if (target) room.value?.focusOn(target, cover())
  if (section === 'turntable') bar.value?.focusFirst()
}

function close() {
  stage.section = null
  room.value?.resetCamera()
}

function enter() {
  sfx.switch()
  stage.introDone = true
  room.value?.lightsOn()
  try {
    sessionStorage.setItem('lights', 'on')
  } catch {
    /* ok */
  }
}

function hover(obj: ObjectId | null) {
  document.querySelectorAll('.obj').forEach((el) => el.classList.toggle('hl', !!obj && (el as HTMLElement).dataset.obj === obj))
}
</script>

<template>
  <div class="home">
    <AppHeader show-recruiter @recruiter="open('recruiter')" />
    <main>
      <h1 class="sr-only">{{ content.meta.title }}</h1>
      <Room ref="room" :reduced-motion="reduced" @open="open" />
      <p class="hint"><span class="h-mouse">{{ content.ui.hint }}</span><span class="h-touch">{{ content.ui.hintTouch }}</span></p>
      <SectionMenu @open="open" @hover="hover" />
    </main>
    <SectionDrawer :section="stage.section" @close="close" />
    <DiscBar ref="bar" :reduced-motion="reduced" @open="open" />
    <Transition name="intro">
      <IntroOverlay v-if="!stage.introDone" @enter="enter" />
    </Transition>
  </div>
</template>
