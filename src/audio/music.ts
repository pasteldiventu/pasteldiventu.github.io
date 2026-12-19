import type { Disc } from '@/data/types'
import { audio, noiseHit } from './context'
import { SpotifyPlayer } from './spotify'

/**
 * Fonte de música de um disco: o Spotify quando o disco tem faixa,
 * senão um loop sintetizado provisório.
 */
export interface MusicSource {
  prepare(disc: Disc): void
  play(disc: Disc): void
  pause(): void
  resume(disc: Disc): void
  stop(): void
}

interface Pattern {
  dist: number
  bass: (number | null)[]
  bw: OscillatorType
  lead?: (number | null)[]
  lw?: OscillatorType
  chords?: number[][]
  kick: string
  snare: string
  hat: string
  crackle?: boolean
}

/* Loops provisórios, só pra dar o clima até as faixas reais chegarem. */
const PATTERNS: Record<string, Pattern> = {
  metal: { dist: 60, bass: [38, null, 38, 38, null, 41, null, 38, 36, null, 36, null, 43, null, 41, null], bw: 'sawtooth', kick: 'x..x..x.x..x....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.' },
  goth: { dist: 0, bass: [33, 33, 45, 33, 33, 45, 33, 45, 31, 31, 43, 31, 29, 29, 41, 29], bw: 'square', lead: [69, null, 72, null, 76, null, 72, null, 67, null, 71, null, 74, null, 71, null], lw: 'sawtooth', kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.' },
  industrial: { dist: 25, bass: [28, 28, 28, 28, 28, 28, 31, 28, 26, 26, 26, 26, 26, 26, 29, 26], bw: 'sawtooth', kick: 'x...x...x...x...', snare: '....x..x....x...', hat: 'xxxxxxxxxxxxxxxx' },
  indie: { dist: 0, bass: [45, null, 45, null, 48, null, 48, null, 43, null, 43, null, 40, null, 43, null], bw: 'triangle', lead: [81, 84, 88, 84, 81, 84, 88, 91, 79, 83, 86, 83, 76, 79, 83, 79], lw: 'square', kick: 'x.......x.......', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.' },
  lofi: { dist: 0, bass: [45, null, null, null, null, null, null, null, 41, null, null, null, 43, null, null, null], bw: 'sine', chords: [[57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65], [52, 55, 59, 62]], kick: 'x.......x..x....', snare: '....x.......x...', hat: '..x...x...x...xx', crackle: true },
}

const hz = (m: number) => 440 * 2 ** ((m - 69) / 12)

function curve(k: number) {
  const n = 1024
  const c = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1
    c[i] = ((3 + k) * x * 20 * Math.PI) / 180 / (Math.PI + k * Math.abs(x))
  }
  return c
}

class SynthSource {
  private timer: ReturnType<typeof setInterval> | null = null
  private step = 0
  private next = 0

  play(disc: Disc) {
    this.stop()
    const a = audio()
    const p = PATTERNS[disc.id]
    if (!a || !p) return
    const { ac, master } = a
    const sp = 60 / disc.bpm / 4
    const tone = (f: number, t: number, d: number, type: OscillatorType, vol: number, dist = 0) => {
      const o = ac.createOscillator()
      const g = ac.createGain()
      o.type = type
      o.frequency.value = f
      g.gain.setValueAtTime(vol, t)
      g.gain.exponentialRampToValueAtTime(0.0008, t + d)
      let out: AudioNode = o
      if (dist) {
        const w = ac.createWaveShaper()
        const lp = ac.createBiquadFilter()
        w.curve = curve(dist)
        lp.frequency.value = 2200
        o.connect(w).connect(lp)
        out = lp
      }
      out.connect(g).connect(master)
      o.start(t)
      o.stop(t + d + 0.05)
    }
    const kick = (t: number) => {
      const o = ac.createOscillator()
      const g = ac.createGain()
      o.frequency.setValueAtTime(150, t)
      o.frequency.exponentialRampToValueAtTime(40, t + 0.15)
      g.gain.setValueAtTime(0.9, t)
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
      o.connect(g).connect(master)
      o.start(t)
      o.stop(t + 0.32)
    }
    this.step = 0
    this.next = ac.currentTime + 0.05
    this.timer = setInterval(() => {
      while (this.next < ac.currentTime + 0.12) {
        const i = this.step % 16
        const t = this.next
        const b = p.bass[i]
        if (b != null) {
          tone(hz(b), t, sp * 1.7, p.bw, p.dist ? 0.2 : 0.28, p.dist)
          if (p.dist) tone(hz(b + 7), t, sp * 1.7, p.bw, 0.1, p.dist)
        }
        const l = p.lead?.[i]
        if (l != null && p.lw) tone(hz(l), t, sp * 0.9, p.lw, 0.06)
        if (p.chords && i === 0) p.chords[(this.step >> 4) % 4].forEach((m, j) => tone(hz(m), t + j * 0.02, sp * 15, 'triangle', 0.05))
        if (p.kick[i] === 'x') kick(t)
        if (p.snare[i] === 'x') noiseHit(t, 0.18, 1500, 0.32)
        if (p.hat[i] === 'x') noiseHit(t, 0.04, 7000, 0.1)
        if (p.crackle && Math.random() < 0.5) noiseHit(t + Math.random() * sp, 0.01, 3000, 0.05, 'bandpass')
        this.next += sp
        this.step++
      }
    }, 25)
  }

  stop() {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
  }
}

export const spotify = new SpotifyPlayer()

class DiscPlayer implements MusicSource {
  private synth = new SynthSource()

  prepare(d: Disc) {
    if (d.spotifyTrackId) spotify.prepare(d).catch(() => {})
  }
  play(d: Disc) {
    this.stop()
    if (!d.spotifyTrackId) return this.synth.play(d)
    /* se o Spotify não carregar (bloqueador, offline), cai no loop provisório */
    spotify.play(d).catch(() => this.synth.play(d))
  }
  pause() {
    this.synth.stop()
    spotify.pause()
  }
  resume(d: Disc) {
    if (d.spotifyTrackId) spotify.resume()
    else this.synth.play(d)
  }
  stop() {
    this.synth.stop()
    spotify.pause()
  }
}

export const music: MusicSource = new DiscPlayer()
