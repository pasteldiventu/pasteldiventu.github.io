# Quarto — portfólio do João Pedro

Um quarto isométrico anos 2000 onde cada objeto é uma seção do portfólio, e um toca-discos troca a música e a vibe do quarto inteiro (cores, luzes e o céu da janela).

## Rodar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera HTML estático em dist/ (vite-ssg)
npm run typecheck
```

Node 18.19+ funciona; as versões de Vite/Vue foram escolhidas pra isso. Com Node 20+ dá pra subir pra Vite 6+.

## Rotas

| Rota | O que é |
|---|---|
| `/` · `/en` | O quarto (PT · EN) |
| `/texto` · `/en/text` | Versão em texto: tudo numa página, pra recrutador com pressa, leitor de tela e Google |

Todas são pré-renderizadas no build, então o HTML já sai com título, descrição e conteúdo.

## Estrutura

```
src/
  data/          conteúdo PT/EN, discos, temas (cores de cada vibe), tipos
  lib/iso.ts     projeção isométrica (x = parede direita, y = parede esquerda, z = altura)
  components/
    room/        o quarto: IsoBox/IsoPlane/IsoAt (blocos), RoomShell, WallDecor,
                 DeskArea, MusicCorner, TvCorner, FloorAndBed, Room (câmera, luz, interação)
    ui/          DiscBar (toca-discos e troca de disco), SectionDrawer, IntroOverlay, AppHeader, SectionMenu
    sections/    SectionBody: o conteúdo de cada seção (gaveta e versão em texto)
  composables/   estado da cena (useStage), batida (useBeat), conteúdo por idioma, head/SEO
  audio/         sfx.ts (interruptor, agulha, chiado, latido) e music.ts (fonte de música)
```

**Editar conteúdo:** `src/data/content.pt.ts` e `content.en.ts`.
**Nova vibe:** um tema em `data/themes.ts` + um disco em `data/discs.ts` + textos do disco nos dois idiomas.
**Novo objeto clicável:** envolva o desenho em `<RoomObject id="...">`, adicione o id em `ObjectId` (types) e o rótulo/seção no conteúdo.

## Camadas de imersão

- **Intro no escuro:** só a janela ilumina; o interruptor acende o quarto com a luz piscando. Na mesma sessão, a luz já volta acesa.
- **Câmera:** clicar num objeto dá zoom nele (viewBox animado com GSAP) enquanto a gaveta abre; fechar volta ao quarto inteiro.
- **Girar o quarto:** arrastar pro lado gira o bloco em torno do eixo vertical (`view.yaw`) e arrastar pra cima/baixo muda a altura do olhar (`view.pitch`), em `lib/iso.ts`; tudo é re-projetado e os móveis são reordenados pela profundidade (`paintOrder`). Tem inércia, limites elásticos, duplo clique volta à vista original, `[` `]` giram e `-` `=` inclinam pelo teclado. Móvel novo que pode se sobrepor a outro entra na lista `PIECES` de `Room.vue` com a pegada no chão.
- **Inclinação 3D** acompanhando o mouse e uma **luz que segue o cursor**.
- **Troca de disco:** agulha levanta, o disco volta pra capa, chiado enquanto "procura na estante", o novo disco entra, a agulha desce e uma **onda de luz** sai do toca-discos pintando o quarto com o tema novo.
- **Batida:** luzes, caixa de som, lava lamp e luz ambiente pulsam no BPM do disco (`useBeat`), independente da fonte de áudio.
- **Vida idle:** poeira na luz da janela, estrelas, estrela cadente, lava lamp, telinha do jogo na TV, rabo do Ozzy. Ozzy pula e late quando clicado.
- `prefers-reduced-motion` desliga animações e transições.

## Música / Spotify

Cada disco em `src/data/discs.ts` tem `song`, `artist` e `spotifyTrackId` (o id que aparece em `open.spotify.com/track/<id>`).

- Com id: o disco toca pelo **player oficial do Spotify** (iFrame API, `src/audio/spotify.ts`), que aparece na barra do toca-discos. Sem login no Spotify toca um trecho de ~30 s, logado toca a faixa inteira. O trecho volta pro começo enquanto o disco estiver no prato, e pausar pelo player do Spotify pausa o toca-discos e as luzes.
- Sem id (ou se o Spotify não carregar): toca o loop sintetizado provisório de `src/audio/music.ts`.
- O script do Spotify só é carregado quando alguém escolhe um disco com faixa.
- A Web API do Spotify não entrega mais trechos nem BPM pra apps novos (desde nov/2024), por isso o `bpm` de cada disco é escrito à mão: ele só guia a pulsação das luzes.
- O navegador pode bloquear o play automático (principalmente Safari/iOS). Nesse caso basta apertar play no player.

## Observações

- `npm audit` acusa o `unhead` v1, que o vite-ssg 0.24 fixa. As falhas são em sanitização de conteúdo externo no `<head>`; aqui o head só tem texto fixo do próprio site.
- `previews/` guarda os protótipos em HTML único usados para chegar neste design.
