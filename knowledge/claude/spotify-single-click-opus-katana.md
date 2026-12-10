# "Spotify – Single Click" (Opus 5.5 + Higgsfield Katana) — decupagem e tutorial reconstruído

Feito em 17/10/2026. Referência: reel de @riki.bosso ("OPUS 5.5 + KATANA = 🤯", "Prompt below"). O PDF do prompt original ("Spotify-Single-Click-PROMPT", link do Messenger) não abriu aqui — bloqueado e temporário. Tudo abaixo vem da leitura do vídeo; o que é dedução está marcado como **(dedução)**. Quando o PDF chegar, substituir a seção de prompt pelo texto exato.

## O que o vídeo mostra
Gravação de tela de um projeto no **DaVinci Resolve Studio 21** chamado "Spotify – Single Click", timeline "Spotify – Single Click 16x9 – FULL PROJECT", com cerca de 20 s. É um comercial de motion design no estilo de um anúncio de app: fundo verde-escuro com brilho radial, tipografia branca e verde Spotify.

### Organização do projeto (bins)
- 01 Scenes 16x9 · 02 Scenes 9x16 (duas proporções já entregues)
- 03 Voice-over · 04 Music stems (Music 1 – Drums, Music 2 – Bass)
- 05 SFX: Whooshes · UI & foley · Hits & impacts · Glitch & light
- 06 Graphics: Logos – Spotify · App icons · Photos · SFX library
- 07 Reference

### As 10 cenas (bin 01 Scenes 16x9)
| # | Cena | O que aparece |
|---|---|---|
| S01 | Logo | brilho verde, logo Spotify surge |
| S02 | iPhone | iPhone em 3D girando, tela de ícones de apps |
| S03 | Island | interação na Dynamic Island (pílula com botões) |
| S04 | Shortcuts | atalhos / tela do app |
| S05 | New releases | interface do Spotify (All · Music · Following · Podcasts), capas |
| S06 | Listen | texto "Listen to your favorite artists" |
| S07 | With a single click | texto "with a single click" com "single" em verde |
| S08 | Pill | botão/pílula verde |
| S09 | Lockup | logo Spotify centralizado |
| S10 | End card | fundo creme/escuro, assinatura "riccardo bosso" |

### Áudio na timeline
- A1: voz em off em várias falas ("VO – Lauren B …"), uma por cena.
- Música em stems separados (bateria e baixo), o que deixa cortar a música no ritmo das cenas.
- SFX por categoria: whoosh nas transições, cliques de UI, impactos no logo, glitch/luz.

## Como foi feito (fluxo reconstruído)
1. **Conectar o Higgsfield ao Claude.** Settings → Connectors → Add custom connector → nome "Higgsfield", URL `https://mcp.higgsfield.ai/mcp` → Connect e autorizar. Precisa de plano ativo do Higgsfield; os créditos saem do plano.
2. **Roteiro com o Opus 5.5.** Um prompt único pedindo um comercial de ~20 s em 10 cenas, cada uma com: duração, o que aparece, texto na tela, fala da voz e SFX. A ideia central é uma frase só: "Listen to your favorite artists… with a single click".
3. **Geração das cenas pelo Katana / Higgsfield.**
   - Cenas com objeto (iPhone, interface, capas): imagem gerada e animada em vídeo (Seedance 2.5 ou Kling) **(dedução)**.
   - Cenas de texto sobre gradiente (S06–S09): parecem motion gráfico feito em código ou template, não vídeo de IA — tipografia limpa e sem deformação **(dedução)**.
   - Katana em si é a skill de edição do Higgsfield dentro do Claude: refaz uma edição de referência com os seus elementos (até 5 fotos) e entrega MP4 com a mesma duração, proporção e fps da referência. Comandos: `/katana` (catálogo de presets) ou `/katana/<preset>`.
4. **Voz, música e SFX.** Voz em off gerada no Higgsfield (generate_audio), música em stems, SFX separados por tipo.
5. **Montagem no DaVinci.** Os bins numerados e nomeados, as duas proporções e as falas já cortadas por cena indicam que o projeto foi montado por script (API Python do Resolve), escrito pelo Claude, e não arrastado à mão **(dedução)**. O plugin oficial do Higgsfield para Resolve (19+, versão do site da Blackmagic, não a da App Store) põe geração de vídeo/imagem, reframe, remoção de fundo e upscale num painel dentro do Resolve.

## Por que funciona (para copiar a fórmula)
- Uma frase de promessa dividida em cenas de 1–2 s, cada cena com uma única ideia.
- Paleta travada (preto + verde da marca) do primeiro ao último quadro: tudo parece uma peça só, mesmo vindo de fontes diferentes.
- Som desenhado cena a cena: whoosh na troca, clique quando a interface reage, impacto no logo.
- Fecha em lockup do logo + end card do autor.

## Para aplicar na GO-X (ideia)
Mesma estrutura em 10 cenas: logo GO-X → carro/app → frase dividida em duas cenas ("…" / "com um clique") → pílula/CTA → lockup → end card. Paleta preto + amarelo GO-X.

## Pendente
- Receber o PDF "Spotify-Single-Click-PROMPT" anexado direto no chat e colar aqui o prompt exato.
