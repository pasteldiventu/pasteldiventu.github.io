export type Locale = 'pt' | 'en'
export type ThemeId = 'night' | 'metal' | 'goth' | 'industrial' | 'indie' | 'lofi'
export type SectionId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'education'
  | 'contact'
  | 'ozzy'
  | 'recruiter'
  | 'turntable'
export type ObjectId =
  | 'poster'
  | 'bass'
  | 'notebook'
  | 'console'
  | 'cards'
  | 'corkboard'
  | 'phone'
  | 'ozzy'
  | 'turntable'

export interface Disc {
  id: string
  section: SectionId
  theme: ThemeId
  /** capa (CSS background) */
  art: string
  /** cor do selo do vinil */
  label: string
  bpm: number
  /** faixa (fica igual nos dois idiomas) */
  song: string
  artist: string
  /** id da faixa no Spotify (open.spotify.com/track/<id>); null = trilha provisória sintetizada */
  spotifyTrackId: string | null
}

export interface Job { role: string; company: string; period: string; bullets: string[] }
export interface Project { name: string; desc: string; color: string }
export type Tier = 'prod' | 'work' | 'personal'

export interface Content {
  lang: Locale
  meta: { title: string; description: string }
  ui: {
    role: string
    city: string
    recruiter: string
    close: string
    lightsOn: string
    lightsHint: string
    skip: string
    noDisc: string
    chooseDisc: string
    changing: string
    lifting: string
    searching: string
    pause: string
    play: string
    eject: string
    hint: string
    hintTouch: string
    /** quando o navegador bloqueia o play automático */
    tapPlay: string
    expand: string
    collapse: string
    menu: string
    discs: string
    textVersion: string
    backToRoom: string
    otherLang: string
    otherLangHref: string
    otherLangTextHref: string
    textHref: string
    homeHref: string
    musicSoon: string
    bark: string
  }
  objects: Record<ObjectId, { label: string; section: SectionId }>
  discs: Record<string, { title: string; genre: string }>
  sections: {
    about: { kicker: string; title: string; paragraphs: string[] }
    experience: { kicker: string; title: string; jobs: Job[] }
    projects: { kicker: string; title: string; intro: string; items: Project[]; repo: string }
    skills: {
      kicker: string
      title: string
      /** dica de tocar na carta pra ampliar */
      hint: string
      tiers: Record<Tier, string>
      legend: string
    }
    education: { kicker: string; title: string; items: { title: string; period: string }[]; languages: string }
    contact: { kicker: string; title: string; text: string; links: { label: string; href: string; sub: string }[] }
    ozzy: { kicker: string; title: string; text: string; alt: string }
    recruiter: { kicker: string; title: string; summary: string; rows: { label: string; value: string }[] }
    turntable: { kicker: string; title: string; text: string }
  }
}
