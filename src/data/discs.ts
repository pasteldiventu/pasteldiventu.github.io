import type { Disc } from './types'

/** Cada disco = uma seção + uma faixa + uma vibe para o quarto. bpm é aproximado: só guia a pulsação das luzes. */
export const DISCS: Disc[] = [
  { id: 'metal', section: 'about', theme: 'metal', song: 'Death Blooms', artist: 'Mudvayne', art: 'linear-gradient(135deg,#1a0a2a,#8a2be2 60%,#39ff14)', label: '#8a2be2', bpm: 96, spotifyTrackId: '3Y4rNagSf2IukhcOTWYJuV' },
  { id: 'goth', section: 'projects', theme: 'goth', song: 'The Lovecats', artist: 'The Cure', art: 'radial-gradient(circle at 70% 30%,#f2e6ff 0 9%,transparent 10%),radial-gradient(circle at 30% 72%,#ff6fae 0 14%,transparent 15%),linear-gradient(160deg,#120a18,#3a1f4a)', label: '#ff6fae', bpm: 92, spotifyTrackId: '4DaA3TTfIfYks3jv8hl0Ku' },
  { id: 'industrial', section: 'experience', theme: 'industrial', song: 'How You Remind Me', artist: 'Nickelback', art: 'linear-gradient(135deg,#26292d 0 40%,#ff7a1a 40% 46%,#3a3f45 46%)', label: '#ff7a1a', bpm: 86, spotifyTrackId: '0vur7myNcfUymUt6mHhNZe' },
  { id: 'indie', section: 'skills', theme: 'indie', song: 'If I Leave', artist: 'Mitski', art: 'linear-gradient(180deg,#2b3a67,#e8a0a8 70%,#ffe3b0)', label: '#f2b5c0', bpm: 80, spotifyTrackId: '4eMXMUkWS4aChMfA1UO4YJ' },
  { id: 'lofi', section: 'contact', theme: 'lofi', song: 'Avalanche (lo-fi)', artist: 'Bring Me The Horizon', art: 'linear-gradient(160deg,#f3e6d0,#e0a44a 60%,#c0532a)', label: '#e0a44a', bpm: 80, spotifyTrackId: '3MxKZsr5goZHkfSSBS3e5g' },
]
