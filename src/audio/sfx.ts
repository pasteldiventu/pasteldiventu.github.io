import { audio, noiseHit } from './context'

/** Efeitos sonoros da cena (independentes da música). */
export const sfx = {
  /** interruptor de luz */
  switch() {
    const a = audio()
    if (!a) return
    const t = a.ac.currentTime
    noiseHit(t, 0.025, 3200, 0.6, 'bandpass')
    noiseHit(t + 0.05, 0.02, 1800, 0.35, 'bandpass')
  },
  /** clique curto (tampa, capa, botão) */
  click() {
    const a = audio()
    if (!a) return
    noiseHit(a.ac.currentTime, 0.03, 2500, 0.45, 'bandpass')
  },
  /** chiado de vinil enquanto procura o disco */
  crackle(ms: number) {
    const a = audio()
    if (!a) return
    const t = a.ac.currentTime
    for (let i = 0; i < ms / 55; i++) noiseHit(t + i * 0.055 + Math.random() * 0.05, 0.012, 2500, 0.12, 'bandpass')
  },
  /** agulha encostando no disco */
  needle() {
    const a = audio()
    if (!a) return
    const t = a.ac.currentTime
    noiseHit(t, 0.07, 300, 0.6, 'lowpass')
    noiseHit(t, 0.02, 3000, 0.3, 'bandpass')
  },
  /** latido curtinho e fofo do Ozzy */
  bark() {
    const a = audio()
    if (!a) return
    const t = a.ac.currentTime
    for (const off of [0, 0.16]) {
      const o = a.ac.createOscillator()
      const g = a.ac.createGain()
      const f = a.ac.createBiquadFilter()
      o.type = 'sawtooth'
      o.frequency.setValueAtTime(420, t + off)
      o.frequency.exponentialRampToValueAtTime(240, t + off + 0.09)
      f.type = 'bandpass'
      f.frequency.value = 900
      g.gain.setValueAtTime(0.0008, t + off)
      g.gain.exponentialRampToValueAtTime(0.25, t + off + 0.015)
      g.gain.exponentialRampToValueAtTime(0.0008, t + off + 0.11)
      o.connect(f).connect(g).connect(a.master)
      o.start(t + off)
      o.stop(t + off + 0.12)
    }
  },
}
