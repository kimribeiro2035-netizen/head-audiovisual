# Engenharia reversa: StoryCut, "Criador de cortes de GTA 6" → base do **FutureCut**

> **Nome da ferramenta da VMF: FutureCut** (definido pelo Eduardo em 13/11/2026, 16:26). É o cortador automático da família Future Sound. Este doc é a engenharia reversa que serve de base para ele.

Página analisada em 13/11/2026: https://www.storycut.com/pt/features/gta-6-clip-maker
Legenda: **[dito]** = está na página. **[inferido]** = dedução minha pelo comportamento descrito; a página não diz qual tecnologia usa (fala só "IA").

## 1. O que é, em uma linha
Um cortador automático de lives e gameplays longos: entra um VOD de 2 a 150 min, saem até 12 cortes verticais 9:16 com facecam em cima, jogo embaixo, legenda e título, ordenados por nota. **Não gera nada com IA generativa**: só escolhe trechos, reenquadra e grafa. [dito]

## 2. A estratégia de negócio (o que eles estão fazendo de verdade)
- **A ferramenta é genérica; a página é que é do GTA 6.** É o mesmo produto do "Criador de cortes para Twitch e Kick" com outra roupa. A página existe para pegar a busca "cortes GTA 6" na semana de lançamento (19/11/2026). [inferido pelos links internos]
- **SEO programático em malha:** página de feature por tema (GTA 6, Twitch/Kick, legendas Hormozi/MrBeast, Magic Zoom...), por caso de uso (GTA RP, podcasters...) e 10 comparativos "vs" (CapCut, Submagic, Opus Clip, Vizard, Klap, VEED, Quso, 2short, Munch, Descript). Tudo em 5 idiomas. [dito]
- **FAQ como ímã de busca:** responde coisas que não têm a ver com a ferramenta (data de lançamento, plataformas, tamanho do pré-carregamento de 212 GB) para aparecer em pesquisa e em resposta de IA. [dito]
- **Tabela de regras (Rockstar, YouTube, TikTok, Instagram), datada:** dá autoridade e responde a objeção "vou tomar strike?". [dito]
- **Concorrente faz igual:** o ClipSpeedAI montou um "GTA 6 Creator Hub" com página por streamer (Kai Cenat, xQc, IShowSpeed, Asmongold...). É a mesma jogada: surfar o evento com conteúdo em volume.
- **Funil de preço:** grátis (30 min, 720p com marca d'água) → remover marca d'água por US$1,99 por corte → planos por **horas de vídeo/mês** (Starter US$9 / 3 h; Pro US$19 / 10 h; Business US$49 / 30 h). O que separa os planos é resolução, estilo de edição, B-roll e correção do olhar. [dito]
- **Simulação de consumo na página:** "uma live de 6 h = 3 execuções = 6 das 10 h do Pro". Faz o cliente se enxergar no plano. [dito]
- **Prova social:** "10.000+ criadores", Trustpilot e G2. API, webhooks e conector para ChatGPT/Claude a partir do Starter. [dito]

## 3. O pipeline técnico, etapa por etapa
| Etapa | O que a página diz | Como provavelmente é feito |
|---|---|---|
| Entrada | Link (YouTube, VOD Twitch/Kick, Drive, Dropbox) ou arquivo até 13 GB; 2–150 min; em VOD longo baixa só o trecho escolhido | yt-dlp com `--download-sections`; fila assíncrona (10–15 min, e-mail no fim) |
| Transcrição | Usa a fala do streamer; recusa vídeo com pouca fala | Whisper (ou API tipo Deepgram/AssemblyAI) com tempo por palavra; se palavras/minuto < limite → recusa |
| Achar momentos | Fala + picos de reação no áudio + quando alguém diz "clip that" | 1) curva de volume (RMS/LUFS) para achar gritos e risadas; 2) busca de palavras-gatilho na transcrição; 3) LLM lê janelas da transcrição e dá nota de "viralidade"; nota final = mistura dos três |
| Corte | 15–80 s no Auto; se termina em reação, estende ~3 s | Corte nos limites de frase da transcrição; regra fixa de +3 s depois do pico |
| Facecam | Procura a janela da webcam nos quadros e pede confirmação; lembra por canal | Detecção de rosto (tipo MediaPipe) em vários quadros + achar o retângulo do overlay que não muda (bordas estáveis); salva as coordenadas por canal |
| Composição 9:16 | Facecam no topo (30–42% da altura), jogo embaixo; sem facecam: jogo inteiro sobre cópia desfocada | ffmpeg: `crop` da cam + `crop` do jogo + `vstack`; fundo desfocado com `boxblur` + `overlay` |
| Legenda | Logo abaixo da linha divisória; estilos tipo "Think FAST" | Legenda queimada palavra a palavra (ASS/karaokê) a partir da transcrição |
| Título | Nos primeiros segundos | LLM escreve o gancho a partir do trecho |
| Estilo "Reaction & Gaming" | ~6 zooms/min, ~4 efeitos sonoros/min, sem música | Zoom e SFX colocados nos picos de áudio; quantidade fixa por minuto |
| Extras | B-roll nos melhores cortes; correção do olhar | B-roll de banco de imagens por palavra-chave; correção do olhar é modelo pago à parte (limitado por plano porque custa) |
| Saída | MP4 9:16, 720p a 4K60 conforme o plano | Render ffmpeg com resolução travada pelo plano |

## 4. Pontos fracos (onde o FutureCut pode ser melhor)
- **Depende de fala.** Gameplay sem comentário é recusado. Dá para achar momento pela imagem também: explosão, perseguição, troca brusca de cena (fluxo óptico, PySceneDetect).
- **Só reenquadra.** Não faz gancho editado, não reorganiza a ordem da fala, não põe trilha (o FutureCut pode usar o motor de trilha do Future Sound).
- **Texto inconsistente:** Starter aparece como US$7 e US$9; "até 12" e "3 a 12" cortes.
- **Não é feito para o Brasil:** gírias, legenda no ritmo do português e gatilhos tipo "clipa isso" não aparecem.

## 5. Como montar o FutureCut com o que a VMF já tem
| Peça do StoryCut | Peça da VMF que já existe | Falta |
|---|---|---|
| Baixar VOD/trecho | Future Sound, aba "Baixar vídeo" (yt-dlp), **já com trecho desde a 1.22.0** (`/api/video/baixar`, campo `trecho`) | — |
| Transcrição por palavra | whispermlx (pesquisa da semana 01/11) / Whisper do VMF Legendas / whisper-cli large-v3-turbo do Editor VMF | — |
| Achar momentos | — | curva de volume + palavras-gatilho em PT ("clipa", "olha isso", "não acredito") + Claude dando nota às janelas |
| Facecam | MediaPipe (pesquisa da semana 01/11) | achar o retângulo estável e salvar por canal |
| Composição 9:16 | ffmpeg | molde fixo cam/jogo/desfocado |
| Legenda no estilo | VMF Legendas (estilos já prontos) | versão que roda fora do Premiere, queimando no MP4 |
| Zoom e SFX | biblioteca de efeitos do Future Sound | regra "N por minuto nos picos" |
| Trilha | motor de trilha do Future Sound | (diferencial: o StoryCut não põe música) |
| Título/gancho | copy-humanizada | — |

Ordem sugerida para o protótipo: baixar trecho → transcrever → nota dos momentos → cortar → compor 9:16 → legenda. Facecam automática, zoom e SFX ficam para a segunda versão.

## 6. O que vale copiar da estratégia (mesmo sem fazer a ferramenta)
- Página por evento quente em cima de um produto genérico, publicada antes do evento.
- FAQ que responde à pergunta do evento, não só do produto.
- Simulação "quanto rende o plano no seu caso" na página de preço.
- Comparativos "nós vs concorrente" como páginas próprias.

## Fontes
- StoryCut, página do GTA 6 Clip Maker (pt): https://www.storycut.com/pt/features/gta-6-clip-maker
- ClipSpeedAI, GTA 6 Creator Hub: https://clipspeed.ai/gta6/
