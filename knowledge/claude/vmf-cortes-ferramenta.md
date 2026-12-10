# VMF Cortes — ferramenta de corte de lives de streamer (13/11/2026)

Pedido do Eduardo (13/11): "ferramenta pra corte de conteúdo de streamer: corta e clipa lives ao vivo e conteúdo de streamer [game, IRL, conteúdos em alta, GTA6]. Procure repositórios no GitHub e monte essa ferramenta."

Entrega: `VMF-Cortes-0.1.0.zip` → dois cliques em **Instalar VMF Cortes.command** (Mac) → instala em `~/Applications/VMF Cortes`, cria o atalho **Abrir VMF Cortes** e abre o painel em http://localhost:8765. Os cortes vão para `~/Movies/VMF Cortes/<canal>/<data>_<live|vod>/`.

## Pesquisa no GitHub (o que existe e por que montamos a nossa)
| Projeto | O que faz | Por que não serviu sozinho |
|---|---|---|
| ColinGPT9/clips-studio "Clips Kitty" (247★, AGPL) | o mais completo: Twitch, Kick e YouTube, sinais de áudio/vídeo/chat, facecam + jogo | só Windows, **sem live** (só VOD) |
| xixihhhh/hotclip (459★, AGPL) | muito polido, tem Mac | feito para Bilibili/Douyin, sem chat Twitch/Kick |
| pheelip1577/clipcatcher (MIT), Higuy3000/twitch-clipbot | cortam **ao vivo** pelo pico do chat, guardando os últimos minutos | só Twitch, detecção simples (msgs/s × 3) |
| modelscope/FunClip (6,5k★), ClipsAI, Reelsfy | cortam vídeo longo pela fala | sem chat, sem live |
| xenova/chat-downloader | chat de VOD | **quebrado na Twitch** (testado em 13/11) |

Peças usadas: streamlink (captura de live), yt-dlp (VOD), faster-whisper e mlx-whisper (legenda), OpenCV YuNet (rosto), FastAPI (painel).

## Como funciona
- **Ao vivo**:
  - streamlink → ffmpeg grava em blocos de 30 s e, ao mesmo tempo, solta o áudio.
  - O chat vem do IRC anônimo (Twitch), do Pusher (Kick) ou do yt-dlp (YouTube).
  - O tempo do chat é convertido para o tempo da gravação pelos pares (relógio, áudio).
  - Corta sozinho quando o chat **e** o som explodem juntos ("ressonância"), depois de 2 min de aquecimento, com no máximo N cortes a cada 10 min.
  - Botão **Clipar agora** para o operador.
- **VOD**:
  - Baixa só o chat e o áudio leve, calcula a curva de hype por segundo e escolhe os picos.
  - Depois baixa **só os trechos** em 1080p.
- **Sinais**:
  - Volume do chat e pessoas diferentes falando.
  - Reação: KKKK, KEKW, "clipa", "mds", POG, onda de F/W/?.
  - Pico de áudio.
  - Cada sinal é comparado ao normal daquele trecho (mediana e desvio robustos). O atraso do chat é estimado cruzando chat com áudio.
- **Perfis**: Gameplay, GTA 6 / GTA RP (cortes de 25 a 65 s), IRL, Conversa/React/Em alta.
- **Vertical 9:16**:
  - Facecam em cima e jogo embaixo: a moldura da facecam é achada pelo tamanho do rosto + encosto na borda da tela + borda fixa mais próxima.
  - Câmera cheia seguindo o rosto (IRL), ou fundo desfocado (jogo sem câmera).
  - As tarjas pretas são removidas.
  - Facecam marcada à mão fica salva por canal.
- **Legenda**: palavra por palavra desenhada em PNG (não depende de libass), uma linha por cartão. Estilos: Cortes amarelo/verde, Finch dourado, Cápsula limão. Também sai `.srt`.
- **Saídas**: vertical, horizontal, .srt, miniatura e .json com o porquê (ex.: "chat 4× o normal · KKKK ×12").
- **Em alta**: lives PT-BR agora na Twitch (GQL público) e na Kick (web API), com filtros GTA 6, GTA V/RP, Conversa e IRL.
- **IA opcional**: chave da Anthropic → nota, título e texto de topo para cada corte.

## Testado em 13/11 (ambiente na nuvem, 2 CPUs)
- **VOD Twitch de 2h17** (wb3nji):
  - chat de 10.268 mensagens em 72 s;
  - áudio de 161 MB em 57 s;
  - análise em menos de 1 s;
  - os momentos vieram com motivo claro ("w ×68" a 12,5 msg/s contra 1/s de normal; "não ×17").
- **Live Kick** (yuri22, "zerar todos os GTAs", 10 min):
  - 1.817 mensagens, 3 cortes automáticos e 1 manual;
  - ex.: chat 12/s contra 3/s de normal, "fora yuri ×15".
- **Live Twitch** (PUBG, chat parado): gravação, mapeamento do chat e Clipar agora funcionaram. Ali apareceu ruído de corte automático, corrigido com aquecimento, mínimo de 3 msgs em 4 s e exigência de reação do chat.
- **VOD GTA RP de 3h** (QuinnyRP): os VODs novos da Twitch usam HLS **fMP4**, em que o seek do ffmpeg devolve vídeo vazio. Trocamos por baixar só os pedaços certos com o init. Trecho de 59 s em 1080p60 em 33 s.
- **Instalação limpa a partir do zip** (Python 3.12 via uv) + autoteste: TUDO CERTO.
- **Dependências**: resolvidas para Mac M1+ (com mlx-whisper) e Mac Intel.
- **Painel**: verificado em navegador sem interface, em 1366 px e 400 px. Sem erro de console, abas ok, modal fecha no Esc, sem rolagem lateral, sem imagem quebrada.

## Não testado daqui (testar no Mac)
- **YouTube**: o Google bloqueia o IP da nuvem (429). Código via yt-dlp.
- **mlx-whisper e VideoToolbox**: só existem no Mac.
- **O instalador .command em si**: sintaxe conferida; o resto é igual à instalação limpa testada.

## Ideias para a v0.2
- Reordenar os candidatos pela IA antes de renderizar.
- Modo "seguir o canal" (começa a gravar sozinho quando o streamer entra ao vivo).
- Postagem direta.
- Detecção de HUD do GTA 6 (minimapa, procurado) como sinal extra, a partir de 19/11.
