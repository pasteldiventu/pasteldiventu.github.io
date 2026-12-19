<script setup lang="ts">
import { computed } from 'vue'
import type { SectionId } from '@/data/types'
import { useContent } from '@/composables/useContent'
import { CARDS } from '@/data/cards'
import type { Tier } from '@/data/types'
import SkillDeck from './SkillDeck.vue'

/** Conteúdo de uma seção. Usado na gaveta do quarto e na versão em texto. */
/* plain: versão em texto, sem cartas nem enfeites */
const p = defineProps<{ id: SectionId; plain?: boolean }>()
const content = useContent()
const s = computed(() => content.value.sections)
const GH = 'https://github.com/pasteldiventu/'
const TIERS: Tier[] = ['prod', 'work', 'personal']
const byTier = (t: Tier) => CARDS.filter((c) => c.tier === t).map((c) => c.name).join(', ')
</script>

<template>
  <article class="sec" :class="`sec-${id}`">
    <template v-if="id === 'about'">
      <p class="k">{{ s.about.kicker }}</p>
      <h2>{{ s.about.title }}</h2>
      <p v-for="(t, i) in s.about.paragraphs" :key="i">{{ t }}</p>
    </template>

    <template v-else-if="id === 'experience'">
      <p class="k">{{ s.experience.kicker }}</p>
      <h2>{{ s.experience.title }}</h2>
      <section v-for="j in s.experience.jobs" :key="j.company" class="job">
        <h3>{{ j.company }} · {{ j.role }}</h3>
        <p class="d">{{ j.period }}</p>
        <ul>
          <li v-for="(b, i) in j.bullets" :key="i">{{ b }}</li>
        </ul>
      </section>
    </template>

    <template v-else-if="id === 'projects'">
      <p class="k">{{ s.projects.kicker }}</p>
      <h2>{{ s.projects.title }}</h2>
      <p>{{ s.projects.intro }}</p>
      <a v-for="pr in s.projects.items" :key="pr.name" class="cart" :style="{ '--c': pr.color }" :href="GH + pr.name" target="_blank" rel="noopener">
        <i aria-hidden="true" />
        <span><b>{{ pr.name }}</b><small>{{ pr.desc }}</small></span>
        <span class="go" aria-hidden="true">↗</span>
      </a>
    </template>

    <template v-else-if="id === 'skills'">
      <p v-if="!plain" class="k">{{ s.skills.kicker }}</p>
      <h2>{{ s.skills.title }}</h2>
      <dl v-if="plain" class="skill-list">
        <div v-for="t in TIERS" :key="t">
          <dt>{{ s.skills.tiers[t] }}</dt>
          <dd>{{ byTier(t) }}</dd>
        </div>
      </dl>
      <SkillDeck v-else />
    </template>

    <template v-else-if="id === 'education'">
      <p class="k">{{ s.education.kicker }}</p>
      <h2>{{ s.education.title }}</h2>
      <section v-for="it in s.education.items" :key="it.title" class="job">
        <h3>{{ it.title }}</h3>
        <p class="d">{{ it.period }}</p>
      </section>
      <p>{{ s.education.languages }}</p>
    </template>

    <template v-else-if="id === 'contact'">
      <p class="k">{{ s.contact.kicker }}</p>
      <h2>{{ s.contact.title }}</h2>
      <p>{{ s.contact.text }}</p>
      <a v-for="l in s.contact.links" :key="l.href" class="link" :href="l.href" target="_blank" rel="noopener">
        <b>{{ l.label }} ↗</b><small>{{ l.sub }}</small>
      </a>
    </template>

    <template v-else-if="id === 'ozzy'">
      <p class="k">{{ s.ozzy.kicker }}</p>
      <h2>{{ s.ozzy.title }}</h2>
      <img class="ozzy-photo" src="/ozzy.jpg" :alt="s.ozzy.alt" width="520" height="760" loading="lazy" />
      <p class="ozzy-text">{{ s.ozzy.text }}</p>
    </template>

    <template v-else-if="id === 'recruiter'">
      <p class="k">{{ s.recruiter.kicker }}</p>
      <h2>{{ s.recruiter.title }}</h2>
      <p>{{ s.recruiter.summary }}</p>
      <dl class="rows">
        <template v-for="r in s.recruiter.rows" :key="r.label">
          <dt>{{ r.label }}</dt>
          <dd>{{ r.value }}</dd>
        </template>
      </dl>
      <a v-for="l in s.contact.links" :key="l.href" class="link" :href="l.href" target="_blank" rel="noopener">
        <b>{{ l.label }} ↗</b><small>{{ l.sub }}</small>
      </a>
    </template>

    <template v-else-if="id === 'turntable'">
      <p class="k">{{ s.turntable.kicker }}</p>
      <h2>{{ s.turntable.title }}</h2>
      <p>{{ s.turntable.text }}</p>
      <slot name="turntable" />
    </template>
  </article>
</template>
