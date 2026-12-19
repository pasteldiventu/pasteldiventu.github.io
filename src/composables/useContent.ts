import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { pt } from '@/data/content.pt'
import { en } from '@/data/content.en'

export function useContent() {
  const route = useRoute()
  return computed(() => (route.meta.lang === 'en' ? en : pt))
}
