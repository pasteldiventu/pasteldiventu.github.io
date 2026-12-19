import type { Disc } from '@/data/types'

/**
 * Player do Spotify via iFrame API (embed oficial).
 * Sem login: toca o trecho de ~30 s. Logado no Spotify: a faixa inteira.
 * O script do Spotify só é carregado quando alguém escolhe um disco.
 */
interface PlaybackUpdate { data: { isPaused: boolean; position: number; duration: number } }
interface Controller {
  loadUri(uri: string): void
  play(): void
  pause(): void
  resume(): void
  seek(seconds: number): void
  addListener(event: 'ready', cb: () => void): void
  addListener(event: 'playback_update', cb: (e: PlaybackUpdate) => void): void
}
interface IFrameAPI {
  createController(el: HTMLElement, opts: { uri: string; width: string; height: number }, cb: (c: Controller) => void): void
}
declare global {
  interface Window { onSpotifyIframeApiReady?: (api: IFrameAPI) => void }
}

let apiPromise: Promise<IFrameAPI> | null = null
function loadApi(): Promise<IFrameAPI> {
  apiPromise ??= new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve
    const s = document.createElement('script')
    s.src = 'https://open.spotify.com/embed/iframe-api/v1'
    s.async = true
    s.onerror = () => {
      apiPromise = null
      reject(new Error('spotify iframe api'))
    }
    document.head.appendChild(s)
  })
  return apiPromise
}

const uriOf = (d: Disc) => `spotify:track:${d.spotifyTrackId}`

export class SpotifyPlayer {
  private host: HTMLElement | null = null
  private ctrl: Promise<Controller> | null = null
  private uri = ''
  private paused = true
  private wantPlay = false
  /** avisa o site quando a pessoa pausa/despausa pelo próprio player */
  onState: ((paused: boolean) => void) | null = null
  /** o navegador não deixou tocar sozinho: a pessoa precisa apertar play no player */
  onBlocked: (() => void) | null = null
  private blockTimer: ReturnType<typeof setTimeout> | null = null

  attach(el: HTMLElement) {
    this.host = el
  }

  private controller(uri: string): Promise<Controller> {
    if (!this.ctrl) {
      const host = this.host
      if (!host) return Promise.reject(new Error('spotify host'))
      this.uri = uri
      this.ctrl = loadApi().then(
        (api) =>
          new Promise<Controller>((resolve) => {
            api.createController(host, { uri, width: '100%', height: 80 }, (c) => {
              c.addListener('ready', () => resolve(c))
              c.addListener('playback_update', (e) => this.onUpdate(c, e))
            })
          }),
      )
      this.ctrl.catch(() => (this.ctrl = null))
    }
    return this.ctrl
  }

  private onUpdate(c: Controller, { data }: PlaybackUpdate) {
    /* terminou o trecho/faixa com o disco ainda no prato: volta a agulha pro começo */
    if (data.isPaused && this.wantPlay && data.duration > 0 && data.position >= data.duration - 400) {
      c.seek(0)
      c.play()
      return
    }
    if (data.isPaused !== this.paused) {
      this.paused = data.isPaused
      this.wantPlay = !data.isPaused
      this.onState?.(data.isPaused)
    }
  }

  /** já começa a carregar a faixa enquanto o disco voa até o prato */
  async prepare(d: Disc) {
    const uri = uriOf(d)
    const c = await this.controller(uri)
    if (this.uri !== uri) {
      this.uri = uri
      c.loadUri(uri)
    }
  }

  async play(d: Disc) {
    this.wantPlay = true
    await this.prepare(d)
    const c = await this.controller(this.uri)
    if (!this.wantPlay) return
    c.play()
    if (this.blockTimer) clearTimeout(this.blockTimer)
    this.blockTimer = setTimeout(() => {
      if (this.wantPlay && this.paused) this.onBlocked?.()
    }, 3500)
  }

  pause() {
    this.wantPlay = false
    if (this.blockTimer) clearTimeout(this.blockTimer)
    this.ctrl?.then((c) => c.pause()).catch(() => {})
  }

  resume() {
    this.wantPlay = true
    this.ctrl?.then((c) => c.resume()).catch(() => {})
  }
}
