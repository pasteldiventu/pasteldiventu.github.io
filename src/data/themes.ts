import type { ThemeId } from './types'

/** Tokens de cor/fonte que cada disco aplica ao quarto inteiro (inclusive o céu da janela). */
export interface Theme {
  page: string
  wl: string
  wr: string
  fl: string
  sky1: string
  sky2: string
  moon: string
  stars: number
  glow: string
  lc1: string
  lc2: string
  lc3: string
  lava: string
  acc: string
  panel: string
  title: string
}

export const THEMES: Record<ThemeId, Theme> = {
  night: { page: '#0d0a1a', wl: '#2d2a5c', wr: '#3a3672', fl: '#5a3b2c', sky1: '#05081f', sky2: '#1b2350', moon: '#f4f0d0', stars: 1, glow: '#8a6bff', lc1: '#ff5fd2', lc2: '#39ff14', lc3: '#ffd34d', lava: '#ff5fd2', acc: '#39ff14', panel: '#140f26', title: 'Rubik, sans-serif' },
  metal: { page: '#07040c', wl: '#1d0f2e', wr: '#29143f', fl: '#2a1e24', sky1: '#0a0214', sky2: '#3a0d5c', moon: '#39ff14', stars: 0.6, glow: '#39ff14', lc1: '#8a2be2', lc2: '#39ff14', lc3: '#8a2be2', lava: '#39ff14', acc: '#39ff14', panel: '#120a1c', title: '"Metal Mania", serif' },
  goth: { page: '#0e0a12', wl: '#24182e', wr: '#2e1f3a', fl: '#2a2024', sky1: '#0b0710', sky2: '#3a1f4a', moon: '#f2e6ff', stars: 0.9, glow: '#ff6fae', lc1: '#ff6fae', lc2: '#c9a7ff', lc3: '#ffffff', lava: '#ff6fae', acc: '#ff6fae', panel: '#160f1c', title: 'Creepster, cursive' },
  industrial: { page: '#141618', wl: '#3a3d42', wr: '#4a4e54', fl: '#3b3430', sky1: '#2a1408', sky2: '#ff7a1a', moon: '#ffb36b', stars: 0, glow: '#ff7a1a', lc1: '#ff7a1a', lc2: '#ffd0a0', lc3: '#ff7a1a', lava: '#ff7a1a', acc: '#ff7a1a', panel: '#1d2024', title: '"Bebas Neue", sans-serif' },
  indie: { page: '#141826', wl: '#3b4a6b', wr: '#4a5b80', fl: '#3a3340', sky1: '#2b3a67', sky2: '#e8a0a8', moon: '#fff4e0', stars: 0.4, glow: '#f2b5c0', lc1: '#f2b5c0', lc2: '#ffe3b0', lc3: '#b8d0ff', lava: '#f2b5c0', acc: '#f2b5c0', panel: '#1a1f30', title: '"DM Serif Display", serif' },
  lofi: { page: '#2a1a10', wl: '#8a5a3c', wr: '#a06a48', fl: '#6e4a2e', sky1: '#f6c27a', sky2: '#e07a4a', moon: '#fff0c0', stars: 0, glow: '#ffc06a', lc1: '#ffd38a', lc2: '#ffb35a', lc3: '#fff0c0', lava: '#ffb35a', acc: '#ffc06a', panel: '#2e1e14', title: 'Caveat, cursive' },
}

export function themeVars(id: ThemeId): Record<string, string> {
  const t = THEMES[id]
  return {
    '--page': t.page,
    '--wl': t.wl,
    '--wr': t.wr,
    '--fl': t.fl,
    '--sky1': t.sky1,
    '--sky2': t.sky2,
    '--moon': t.moon,
    '--stars': String(t.stars),
    '--glow': t.glow,
    '--lc1': t.lc1,
    '--lc2': t.lc2,
    '--lc3': t.lc3,
    '--lava': t.lava,
    '--acc': t.acc,
    '--panel': t.panel,
    '--tf': t.title,
  }
}
