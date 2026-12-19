<script setup lang="ts">
import { computed } from 'vue'
import { cardText, type SkillCard } from '@/data/cards'
import type { Locale } from '@/data/types'

/** Uma carta estilo Magic. Tudo em unidades da largura da carta (cqi): escala junto com ela. */
const p = defineProps<{ card: SkillCard; lang: Locale; index: number; total: number; tierLabel: string }>()
const t = computed(() => cardText(p.card, p.lang))
const pips = computed(() => p.card.cost.split(''))
const no = computed(() => `${String(p.index + 1).padStart(2, '0')}/${p.total}`)
</script>

<template>
  <div class="mtg-c">
  <div class="mtg" :class="[`c-${card.color}`, `r-${card.tier}`]">
    <div class="mtg-frame">
      <div class="mtg-bar mtg-name">
        <span class="mtg-title">{{ card.name }}</span>
        <span class="mtg-cost" :aria-label="card.cost">
          <i v-for="(x, i) in pips" :key="i" class="pip" :class="/\d/.test(x) ? 'p-n' : `p-${x}`">{{ /\d/.test(x) ? x : '' }}</i>
        </span>
      </div>
      <div class="mtg-art" aria-hidden="true">
        <span class="mtg-mono">{{ card.mono }}</span>
      </div>
      <div class="mtg-bar mtg-type">
        <span>{{ t.type }}</span>
        <!-- símbolo da coleção: a cor diz a raridade -->
        <svg class="mtg-set" viewBox="0 0 24 16" aria-hidden="true"><path d="M8 2 L2 8 L8 14 M16 2 L22 8 L16 14 M13.5 1 L10.5 15" /></svg>
      </div>
      <div class="mtg-box">
        <p class="mtg-text">{{ t.text }}</p>
        <hr />
        <p class="mtg-flavor">{{ t.flavor }}</p>
      </div>
      <div class="mtg-foot">
        <span>{{ no }} · {{ tierLabel }}</span>
        <span>Ilus. João Pedro</span>
      </div>
      <div v-if="card.pt" class="mtg-pt">{{ card.pt }}</div>
    </div>
    <div v-if="card.tier === 'prod'" class="mtg-foil" aria-hidden="true" />
  </div>
  </div>
</template>
