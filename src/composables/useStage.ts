import { reactive } from 'vue'
import type { ObjectId, SectionId, ThemeId } from '@/data/types'

export type Phase = 'idle' | 'lifting' | 'returning' | 'searching' | 'inserting' | 'dropping' | 'playing' | 'paused'

/** Estado global da cena: tema ativo, disco, seção aberta, luz acesa, foco da câmera. */
export const stage = reactive({
  theme: 'night' as ThemeId,
  discId: null as string | null,
  phase: 'idle' as Phase,
  section: null as SectionId | null,
  focus: null as ObjectId | null,
  lightsOn: false,
  introDone: false,
  bpm: 0,
})

export function useStage() {
  return stage
}
