import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useContent } from './useContent'

export function usePageHead(text = false) {
  const content = useContent()
  useHead(
    computed(() => {
      const c = content.value
      const pt = c.lang === 'pt'
      const title = text ? `${c.ui.textVersion} · ${c.meta.title}` : c.meta.title
      return {
        htmlAttrs: { lang: pt ? 'pt-BR' : 'en' },
        title,
        meta: [
          { name: 'description', content: c.meta.description },
          { property: 'og:title', content: title },
          { property: 'og:description', content: c.meta.description },
          { property: 'og:type', content: 'website' },
          { property: 'og:locale', content: pt ? 'pt_BR' : 'en_US' },
        ],
        link: [
          { rel: 'alternate', hreflang: 'pt-BR', href: text ? '/texto' : '/' },
          { rel: 'alternate', hreflang: 'en', href: text ? '/en/text' : '/en' },
        ],
      }
    }),
  )
}
