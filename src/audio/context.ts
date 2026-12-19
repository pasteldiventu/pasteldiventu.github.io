let ac: AudioContext | null = null
let master: GainNode | null = null
let noise: AudioBuffer | null = null

/** AudioContext preguiçoso: só nasce depois de um gesto do usuário (regra dos navegadores). */
export function audio() {
  if (typeof window === 'undefined') return null
  try {
    if (!ac) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ac = new Ctx()
      master = ac.createGain()
      master.gain.value = 0.45
      master.connect(ac.destination)
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate)
      const d = noise.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    }
    void ac.resume()
    return { ac, master: master!, noise: noise! }
  } catch {
    return null
  }
}

export function noiseHit(t: number, dur: number, freq: number, vol: number, type: BiquadFilterType = 'highpass') {
  const a = audio()
  if (!a) return
  const s = a.ac.createBufferSource()
  const f = a.ac.createBiquadFilter()
  const g = a.ac.createGain()
  s.buffer = a.noise
  f.type = type
  f.frequency.value = freq
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
  s.connect(f).connect(g).connect(a.master)
  s.start(t, Math.random() * 0.5)
  s.stop(t + dur + 0.02)
}
