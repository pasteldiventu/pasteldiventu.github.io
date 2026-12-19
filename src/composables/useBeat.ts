import { onBeforeUnmount, onMounted, watch } from 'vue'
import { stage } from './useStage'

/**
 * Pulso visual no tempo do disco: liga a classe `beat` no <html> a cada batida.
 * Não depende do áudio, então funciona com qualquer fonte de música (inclusive Spotify).
 */
export function useBeat() {
  let raf = 0
  let start = 0
  let last = -1
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop)
    if (stage.phase !== 'playing' || !stage.bpm) return
    if (!start) start = t
    const n = Math.floor(((t - start) / 60000) * stage.bpm)
    if (n !== last) {
      last = n
      const el = document.documentElement
      el.classList.add('beat')
      setTimeout(() => el.classList.remove('beat'), 110)
    }
  }
  onMounted(() => (raf = requestAnimationFrame(loop)))
  onBeforeUnmount(() => cancelAnimationFrame(raf))
  watch(
    () => [stage.discId, stage.phase],
    () => {
      start = 0
      last = -1
    },
  )
}
