---
tags: [ferramenta, app-mac, atualizacao-automatica, engenharia-reversa, rea, audio, separacao-de-voz, download, youtube, spotify, mac, future-sound, biblioteca, melhorar-voz, enhance-speech]
criado: 2026-10-21
atualizado: 2026-11-10
fonte: claude-project-vmf
---
# 🎛️ Future Sound (ex-VMF Ferramentas): remover voz, melhorar voz, baixar vídeo, baixar música e biblioteca

> Pedidos de 21/10/2026: engenharia reversa do vocalremover.org (10h31), do ytultra (10h34) e do spotyloader (12h35), "usando o repositório de estratégia reversa": é o **REA (Reverse Engineer Anything)**, guia em https://github.com/inematds/rea-engenharia-reversa (ferramenta: morluto/rea, MIT). Entregue como um app só, local, instalado no Mac do Eduardo (MacBook Air, chip Apple). À tarde: **Biblioteca** com capas e playlists (14h55), Máxima mais rápida sem perder qualidade (14h56), capa da música (15h21) e o nome **Future Sound** (15h49). Em 26/10: aba **Melhorar voz**, o Enhance Speech da Adobe local (ver seção própria). Em 27/10: modo **Natural** no Melhorar voz, porque o resultado soou "meio robotizado". Em 29/10: link de música no Baixar vídeo vira **MP3 com nome, artista e capa, direto na Biblioteca**. Em 30/10 (outra conversa): intenções das trilhas na Biblioteca, 1.5.0 ([[future-sound-intencoes-gox]]). Em 31/10: vira **app de Mac** (janela própria, ícone, instala em Aplicativos, sem Terminal) que **se atualiza sozinho** (seção própria). Em 31/10 à noite: visual novo **Liquid Glass escuro** (1.7.0) e ajustes pelo print do Eduardo (1.7.1–1.7.6). Versão atual: **1.7.6**.

## Onde está e como mexer

- **App (desde a 1.6.0):** `/Applications/Future Sound.app`, instalado sozinho na primeira abertura. A **cópia-mestra** fica em `~/Downloads/Future Sound (app)/Future Sound.app` e é a fonte das atualizações. Também em `Future Sound (app)/`: `LEIA-ME.txt`, `em-andamento/` (painel do Premiere, pausado) e `_versão antiga, pelo Terminal (pode apagar)/` (o `Abrir Future Sound.command` e a pasta `app/` de até a 1.5.0).
- Dentro do pacote: `Contents/MacOS/Future Sound` (lançador em bash), `Contents/Resources/AppIcon.icns`, `Contents/Resources/app/` (servidor.py, motores, web/, e os novos `janela.py` e `gerente.py`), `Info.plist` (id `br.com.vmf.futuresound`).
- Arquivos do usuário em `~/Downloads/Future Sound/` (`Separações`, `Voz melhorada`, `Vídeos baixados`, `Músicas`, `.biblioteca` com playlists, nomes corrigidos, capas escolhidas e intenções). Python, modelos e registro continuam em `~/Library/Application Support/VMF Ferramentas` (nome interno antigo; mover a pasta quebraria o Python instalado). Essa pasta não pode ser ligada à conversa (local protegido do sistema).
- **Para atualizar (Claude):**
  1. Gravar os arquivos mudados na cópia-mestra (`device_commit_files`, caminhos `~/Downloads/Future Sound (app)/Future Sound.app/Contents/...`).
  2. Gravar **por último** o `Contents/Resources/app/VERSAO` maior. Se o lançador mudou, `chmod 755` nele (pelo `device_bash`).
  3. Conferir o md5 (sem `__pycache__`).
  4. O app aberto faz o resto: confere a cada 30 s, espera 15 s sem mudança nos arquivos e nenhuma tarefa rodando, copia para Aplicativos e reinicia o servidor. Se `janela.py`, `gerente.py` ou o lançador mudaram, fecha e abre de novo sozinho. Se o `requirements.txt` mudou, reinstala mostrando o andamento na janela.
  5. A tela avisa "Future Sound atualizado para a versão X".
  - **Não gravar mais em `Future Sound (app)/app/`**: é a versão antiga, que não roda mais.
- **Registro:** `Application Support/VMF Ferramentas/future-sound.log` (app e servidor juntos). Uma cópia do que o app faz vai para `~/Downloads/Future Sound (app)/.registro.log`, que o Claude lê pela ponte do Mac.
- O servidor continua em http://127.0.0.1:8765 enquanto o app está aberto (navegador, Claude in Chrome, painel do Premiere, escritório). Reiniciar só o servidor: rota `/api/atualizar-baixador`.
- O ambiente da sessão é apagado: a fonte é a cópia-mestra no Mac.

## O método REA aplicado

O guia do REA pede, em resumo: separar o que roda no aparelho do que roda no servidor; marcar cada conclusão como **vista** (com o trecho que prova), **inferida** ou **desconhecida**; uma função por vez; e testar a versão própria lado a lado com o original, escrita do zero, sem copiar código, marca ou textos.

- O REA 6.7.0 rodou no ambiente da sessão (`npx rea-agents`) e tem comandos para site (`analyze-web-bundle`, `export-web-scripts`, `capture-browser-scenario`). Eles precisam de um navegador com a página aberta, e o ambiente da sessão não alcança os sites.
- Por isso a captura foi feita no Chrome do Eduardo (Browser 1; para a Adobe, o Browser 2, já logado), **só lendo**: scripts carregados, rotas de API no código, processos à parte do navegador e textos. Nada foi enviado aos sites e nenhum formulário foi usado.

### vocalremover.org

| O quê | Status | Prova ou motivo |
|---|---|---|
| Página única (Vite + Vue) com módulos AppRemover, LandingUploadFile, AudioMixer, WaveForm, key-finder | visto | lista de scripts carregados |
| Envio aceita só áudio (.wav .mp3 .aac .ogg .wma .flac .alac .aiff) | visto | `accept` do campo de arquivo |
| Separação no servidor: `https://api.vocalremover.org`, rota `/split/tracks` | visto | código do AppRemover |
| Andamento por canal ao vivo (rota `/cable`, padrão do Rails) | inferido | nome da rota + texto "pode levar um minuto, mantenha esta página aberta" |
| País pelo endereço de internet (`/geo`, "IP-ISO") | visto | código do módulo de usuário |
| Tocar e mixar as faixas no navegador (AudioContext, ganhos) | visto | AudioFile / index |
| Exportar WAV e MP3 no navegador (processos `wav-encoder` e `mp3-encoder`) | visto | WaveForm |
| Tom e BPM no navegador (processo `key-finder`) | visto | key-finder |
| Splitter com opção "with guitar" | visto | opção de valor 4 no AppRemover |
| Limite de tamanho por arquivo e plano pago "sem limites" | visto (texto) | tradução pt_BR; os números foram cortados pelo filtro de privacidade da extensão |
| Qual modelo de separação, por quanto tempo guarda o arquivo | desconhecido | roda no servidor |

### ytultra (downloader)

| O quê | Status | Prova ou motivo |
|---|---|---|
| Next.js (turbopack) | visto | scripts |
| Quem junta vídeo e áudio é o servidor: `${DOWNLOAD_API_BASE}/media/download/merge`, com requisição assinada | visto | código; contradiz o "roda inteiro no navegador" da página |
| Preparo assíncrono do download, com tempo limite | visto | mensagens "Audio download preparation timed out" |
| `api.ytultra.com`, `pay.ytultra.com`, loja `pancake.waffo.ai` | visto | código |
| HD ligado a plano pago (janela "hdDownload" com "pricing") | inferido | componente da janela HD |
| Miniaturas direto de `img.youtube.com/vi/<id>/<qualidade>.jpg` | visto | código |
| Ferramenta do servidor (yt-dlp ou outra) | desconhecido | roda no servidor |

### spotyloader

| O quê | Status | Prova ou motivo |
|---|---|---|
| Next.js; rotas `/api/spotify/info`, `/api/spotify/playlist` e `album` (POST), `/artist`, `/search`, `/track`, `/track/status/` | visto | código |
| O navegador só manda o link e consulta o andamento; o áudio é preparado no servidor | visto | rotas `track` + `track/status` |
| Formatos M4A, MP3, FLAC; anúncios e Firebase; sites irmãos (SoundyLoader, app MusicLoud) | visto | página e scripts |
| **De onde vem o áudio** | desconhecido | o Spotify cifra o áudio: ou o servidor acha a mesma música em outro lugar (YouTube, como o spotDL), ou quebra a proteção. A página não mostra qual. |
| Se a origem for o YouTube, o "FLAC" é áudio comprimido convertido, sem ganho | inferido | a origem do YouTube é AAC/Opus |

## O que a ferramenta faz

Servidor local (Flask, só 127.0.0.1:8765), aberto no navegador, com cinco abas:

- **Remover voz:** 2, 4 ou 6 faixas, qualidade Máxima (BS-Roformer) ou Rápida (MDX-Net); Demucs v4 para 4 e 6. Aceita vídeo. Player com volume, mudo e solo por faixa, tom e BPM com selo de confiança, exportar MP3, WAV ou o próprio vídeo com o áudio novo. Exportação tem fila própria (antes esperava atrás da separação e parecia travada).
- **Melhorar voz (1.4.0; dois modos na 1.4.1):** fala de celular, rua ou sala com eco fica limpa. Modo **Natural** (padrão: tira o ruído e mantém a voz) ou **Estúdio (IA)** (refaz a voz). Nota da fala antes e depois (1 a 5, com veredito), Original × Melhorado no mesmo ponto, controles Força e Fundo iguais aos da Adobe, faixas soltas em FLAC 48 kHz (voz limpa ou refeita, voz separada, fundo), exportar WAV 48k/24, MP3 320 ou o vídeo com a voz nova. "Melhorar a voz" também aparece nos vídeos baixados. Detalhes na seção própria.
- **Baixar vídeo:** yt-dlp; selo do Premiere por linha; MP3, M4A original, WAV, miniatura; "Usar o login do Chrome"; "Atualizar o baixador". Link de música (1.4.2): selo "música", o MP3 vira a linha recomendada e sai com nome, artista e capa; "Ver na Biblioteca" no download pronto.
- **Baixar música (link do Spotify):** lê a página pública de incorporar, acha cada faixa no YouTube (duração, título, canal "Tópico"), veredito por faixa, etiquetas e capa no arquivo. Não quebra a proteção do Spotify.
- **Biblioteca:** junta as músicas da aba Baixar música e os áudios da aba Baixar vídeo (nada é copiado). Desde a 1.21.0, uma separação só entra se a música já está na Biblioteca (seção própria). Uma trilha por arquivo de origem, com as versões: original, instrumental, voz (e bateria, baixo... e mixagens exportadas no "+"). Tocador embaixo troca de versão sem perder o ponto; a versão escolhida vale para as próximas. "Separar voz" na linha, com tempo estimado pelas separações anteriores. Playlists: criar, renomear, apagar, adicionar pelo menu ou arrastando para o nome, reordenar arrastando. Baixar uma faixa, várias ou a playlist: escolhe versões e formato (como estão ou MP3 320); um arquivo vem direto, vários num .zip. Tom e BPM das faixas separadas (com "?" quando incerto).
- **Capas:** escolhida pela pessoa > gravada no arquivo > miniatura do YouTube (maxresdefault/mqdefault, cortada quadrada) > capa oficial achada pelo artista e título (iTunes Search e Deezer, sem conta; só aplica sozinha se artista e título baterem) > quadro do vídeo > inicial do título. "Editar nome e capa": título, artista, procurar a capa pelo nome (grade de resultados), imagem do computador, arrastar ou colar. MP3 baixado pela biblioteca leva título, artista e capa, inclusive instrumental e voz.

## Melhorar voz (1.4.0, 26/10/2026): o Enhance Speech da Adobe, local

> Pedido de 26/10: "quero essa ferramenta tbm - https://podcast.adobe.com/en/enhance". REA na página da Adobe, lida no Chrome em que a conta premium já estava logada (Browser 2), **só lendo**: nada foi enviado nem baixado da Adobe.

### O que a Adobe faz (REA)

| O quê | Status | Prova ou motivo |
|---|---|---|
| O processamento é no servidor (phonos-server: `/api/v1/enhance_speech_tracks`, `.../exports`, `.../convert_to_studio_project`) | visto | código da página |
| O servidor devolve faixas separadas e a página só mistura: voz melhorada × força + voz isolada × (1 − força) + fundo × curva | visto | código do mixer |
| Curva do fundo: 0% = some, 100% = como gravado, no meio −36 dB × (1 − p)² | visto | código |
| Padrões: força 90, fundo 10. Premium: 3 controles (Discurso, Música, Fundo) e download por faixa | visto | constantes + tela |
| Formatos aceitos: mp3 wav aac flac oga ogg m4a mp4 m4v mov 3gp webm; arquivos apagados em 10 dias; modelo v2 | visto | página |
| Qual modelo roda no servidor | desconhecido | servidor |

A VMF usa a Adobe com **força 50** (todos os arquivos `esv2-speech-50p` no Downloads; um 54p). O Future Sound começa em 50.

### Como o Future Sound faz

1. Separa a voz do resto (MDX-Net, o mesmo da qualidade Rápida da aba Remover voz).
2. Reconstrói a voz com o **Sidon** (sarulab-speech, MIT; ONNX `soniqo/Sidon-ONNX` fp16; w2v-BERT 2.0 + vocoder, 48 kHz). O front-end do w2v-BERT foi portado para numpy (diferença 9,5e-7 para o do transformers). Modelos (~490 MB) baixam na primeira vez para `Application Support/VMF Ferramentas/modelos-voz`.
3. **Voz natural** (achado do teste, ver abaixo): a voz separada passa por uma máscara de Wiener guiada pela voz reconstruída e recebe a fase dela.
4. Tudo a −16 LUFS (BS.1770 com filtro K, calculado em pedaços). Fundo e original seguem o ganho da voz separada (a relação da gravação fica).
5. Nota **DNSMOS P.835** (Microsoft, MIT; `anchor-flux/dnsmos-onnx`) antes e depois, de 1 a 5: ≥ 3 limpa, 2,5–3 razoável, < 2,5 ruim.
6. A tela toca as 4 prévias juntas (ganhos no WebAudio, sincronia corrigida a cada quadro), Original × Melhorado, controles Força e Fundo com a curva da Adobe, exporta WAV 48k/24, MP3 320 ou o vídeo com a voz nova (imagem copiada; HEVC do iPhone com a etiqueta hvc1; MOV continua MOV; se não couber, H.264 CRF 16).

### Teste lado a lado com a Adobe (passo 5 do REA), nos arquivos da própria VMF

Os pares original + resultado da Adobe já estavam no Downloads (nada foi enviado). Nota DNSMOS geral (voz / fundo):

| Arquivo | Original | Adobe (força 50) | Future Sound 50/10, 1ª versão | **Future Sound 50/10, final** | Future Sound 100/0 (só a voz reconstruída) |
|---|---|---|---|---|---|
| Áudio de WhatsApp (37 s) | 3,34 (3,59 / 4,12) | 3,31 (3,55 / 4,12) | 3,25 | **3,42** (3,63 / 4,19) | 3,41 |
| Vídeo do iPhone (2 min 42 s) | 2,89 (3,55 / 3,31) | 3,34 (3,57 / 4,16) | 3,02 | **3,29** (3,56 / 4,08) | 3,32 |
| Gravação ruim de teste (eco + ruído + música) | 1,09 | — | 1,44 | **2,99** | 3,25 |

Nota geral (voz / fundo sem ruído). Força 50 e fundo 10 é o ponto em que a VMF usa a Adobe.

- **Achado:** a voz reconstruída sai de um vocoder (fase própria). Somada direto à voz separada, as duas não ficam em fase e a voz "dobra": na força 50 a nota caía abaixo das duas sozinhas. GCC-PHAT confirmou alinhamento em 0 amostra, mas correlação comum fraca (fase diferente). Correção (`voz_natural` em `motor_voz.py`): máscara de Wiener guiada pela reconstruída (equalização média só nos quadros com voz, ±12 dB; suavização 5×3; piso −30 dB) + fase da reconstruída. A força vira troca de timbre, sem dobra, e a nota sobe sempre com a força.
- Nível: o "-ac 1" do ffmpeg soma os canais (+3 dB em mono duplicado); o loudness da voz separada é medido em estéreo. A 1ª versão deixava fundo e original 3 dB baixos.
- DNSMOS é uma régua automática: confirma tendência, não substitui ouvir. O resultado do WhatsApp está na lista "Vozes melhoradas" do app, ao lado do arquivo da Adobe no Downloads, para comparar de ouvido.

### Tempo no MacBook Air

| Etapa | 37 s (1ª vez) | 75 s (depois) |
|---|---|---|
| Separar (MDX-Net no CoreML) | 212 s (1ª vez: o CoreML prepara o modelo) | 27 s |
| Baixar Sidon e DNSMOS (~490 MB) | ~9 min, uma vez só | — |
| Restaurar (Sidon, CPU, fp16) | 29 s | 60 s |
| **Total** | 13 min | **1 min 37 s (≈ 1,3 × a duração)** |

- Teste de separação (`/api/teste-velocidade`, ajuste novo `aparelho`): MDX-Net no CoreML 11,5 s contra 23,6 s só na CPU, no mesmo áudio de 37 s. Fica no CoreML (`VOZ_APARELHO = 'auto'`).
- Memória: a voz e o fundo vão a 48 kHz e são gravados um de cada vez; loudness e voz natural em pedaços. Sidon usa ~4 GB de RAM (medido na nuvem).

### 1.4.1 (27/10/2026): "ficou meio robotizado" → modo Natural

Relato do Eduardo no vídeo "resultado das eleicoes" (1 min 14 s, ruído forte: nota 2,26). Medido nas faixas dele, com uma régua a mais: **UTMOS** (naturalidade de fala, treinado para pegar voz sintética), além da DNSMOS.

| Versão (mesmo trecho de 30 s) | UTMOS | DNSMOS |
|---|---|---|
| Original | 1,53 | 2,26 |
| Como estava na 1.4.0 (Estúdio, força 50, trechos de 24 s) | 2,43 | 3,39 |
| **Natural** (DeepFilterNet3, força 100) | 2,38 | 3,15 |
| Estúdio novo (trechos de 10 s), força 50 | 2,58 | 3,40 |
| Referência: gravação limpa (e a mesma depois do Sidon) | 4,02 (4,03) | — |

- **Causa:** o Sidon é generativo: refaz a voz a partir do que entende dela. Em gravação limpa ele é transparente (UTMOS 4,02 → 4,03); com muito ruído, inventa parte da voz. A entonação dele desvia da original (mediana de 10 a 20 cents, 13% dos quadros acima de 50 cents). E a "voz natural" da 1.4.0 recebia a fase do Sidon, então na força 50 a voz inteira carregava o caráter dele. fp32 deu o mesmo que fp16 (não é precisão). A nota DNSMOS não pega isso.
- **Correção:** modo **Natural** (padrão) com o DeepFilterNet3 (Schröter, MIT/Apache; ONNX completo `kimtos-labs/denoiser-dfn3`, 16 MB, sha256 conferido): máscara por banda + filtro complexo nos graves, com a fase e a entonação da gravação. Não refaz a voz, então não soa robótico, mas tira menos eco. Força: voz separada como veio × (1 − f) + voz limpa × f (mesma fase, sem dobra); começa em 100. Roda em pedaços de 20 s em paralelo (2 s de aquecimento descartados, 0,5 s de cruzamento).
- **Estúdio** continua (força 50, como a VMF usa na Adobe), agora em trechos de 10 s: o motor de referência do Sidon usa ~10 s, e em 24 s a voz saía mais artificial (UTMOS 2,40 → 2,53). Dar a mistura original direto ao Sidon (sem separar) ficou parecido (2,58) e foi deixado de lado: com música alta, separar antes é mais seguro.
- Tela: chave Natural | Estúdio (IA), força lembrada por modo, nota "Depois" do modo escolhido, aviso de que a nota não pega som robótico. Arquivos feitos na 1.4.0 só têm o Estúdio e mostram "Melhorar de novo com os dois modos".
- O vídeo do Eduardo foi refeito na 1.4.1 (Natural 3,22, Estúdio 3,38). Tempo no MacBook Air com os dois modos: 2 min 53 s para 1 min 14 s (separar 44 s, limpar 22 s, Sidon 71 s).

### Também corrigido na 1.4.0
- **Reinício no Mac:** na 1.3.0, "Atualizar o baixador" fechava o app ("zsh: killed"): `os.closerange` fechava descritores protegidos do macOS. Agora marca tudo para fechar na troca de programa (`set_inheritable(False)`) em vez de fechar na mão. Conferido no Mac (2 reinícios) e na nuvem (3).
- Vídeo exportado: mesmo formato do original (MOV continua MOV), HEVC com etiqueta hvc1 (QuickTime e Premiere), cor HDR preservada; se a cópia falhar, H.264 CRF 16. Vale também para a aba Remover voz.
- Lançador: espera até 4 s pela resposta e, se a porta já está ocupada, só abre o navegador (evita o "Address already in use" de abrir duas vezes).
- O painel do Premiere (em andamento, pausado) só liga se `premiere.py` estiver na pasta do app: o pacote do Mac não leva os arquivos dele.


## 1.4.2 (29/10/2026): música baixada no Baixar vídeo vai como MP3 para a Biblioteca

> Relato do Eduardo: "BAIXEI NO MODO VIDEO E NAO SUBIU PRA BIBLIOTECA" e "QUANDO SE BAIXA NO MODO VIDEO[MUSICA], EU NAO QUERO O VIDEO E SIM O MP3". Ele colou links do YouTube Music (music.youtube.com) e baixou a linha recomendada, que era o vídeo MP4.

- **Causa:** a Biblioteca só junta áudio (`biblioteca.py`: m4a, mp3, wav, flac, aac, ogg, opus, aif, aiff, wma), e a linha recomendada do Baixar vídeo era sempre o maior H.264.
- **Na hora:** os 3 vídeos de música baixados em 29/10 (CARNIVAL x FEIN, SHE WILL (Instrumental), MIDDLE OF THE NIGHT) ganharam um MP3 320 ao lado, registrado em `Vídeos baixados/.downloads.json`; os MP4 ficaram.
- **Detecção de música** (`motor_download._musica`): link do music.youtube.com, site de música (SoundCloud, Bandcamp, Mixcloud, Audiomack), canal "- Topic" ou categoria Music do YouTube. Só "faixa identificada" não basta: o yt-dlp preenche faixa e artista com a trilha de fundo de vlog. Conferido no Mac em 29/10: clipe oficial no youtube.com (Rick Astley) vem com categoria Music e sem faixa nem artista; faixa de canal Tópico vem com faixa, artistas, álbum e ano; review do MKBHD não é música.
- **Etiquetas** (`motor_download.etiquetas`): faixa, artistas, álbum e ano do YouTube quando existem; senão o título limpo ("(Official Video)", "(Lyrics)", "(4K Remaster)"...) dividido em "Artista - Música" (invertido se o nome do canal está na segunda parte), e o canal sem "- Topic" como artista. Vídeo que não é música leva título e canal.
- **Capa no arquivo** (`servidor.capa_do_download`): capa oficial do iTunes ou do Deezer se artista e título baterem (mesma regra da Biblioteca); senão a miniatura do YouTube cortada quadrada, 600 × 600. Gravada com `etiquetar_audio` (MP3 ID3v2.3 e M4A com capa; WAV só texto).
- **Tela:** selo "música", título e artista da faixa, MP3 em cima com "recomendado" e texto explicando; vídeos logo abaixo. No download pronto de áudio, botão "Ver na Biblioteca".
- **Também corrigido:** pedir WAV ou MP3 de um vídeo apagava o M4A baixado antes do mesmo vídeo (o yt-dlp apaga a origem depois de converter, e o nome era o mesmo); agora a origem só sai se foi baixada naquela hora. Baixar de novo o mesmo arquivo troca a linha em "Baixados recentemente" em vez de repetir.
- **Testes:** na nuvem, detecção em 8 casos (incluindo vlog com trilha identificada), MP3/M4A/WAV com etiquetas e capa conferidos com ffprobe, Biblioteca lendo título, artista e capa, tela em 1440 e 400 px sem erro e sem rolagem lateral. No Mac (yt-dlp real): CARNIVAL x FEIN pelo link do YouTube Music, "Brave New World" (Power-Haus - Topic: faixa, 4 artistas, álbum, ano 2022), Rick Astley (capa oficial do iTunes, álbum "Whenever You Need Somebody (2022 Remaster)"); depois pelo próprio app: MP3 320 com título, artista e capa 600 × 600, sem sobrar o M4A, e a faixa no topo da Biblioteca com a capa.
- Limite conhecido: título de trilha de trailer como "The Creator Final Trailer Music - Berlin Aires 'New Worlds'" vira artista "The Creator Final Trailer Music". Corrige em "Editar nome e capa" na Biblioteca.

## 1.6.0–1.6.5 (31/10/2026): app de Mac que se atualiza sozinho

> Pedido do Eduardo (31/10, 3h25): "o Future Sound já pode ser um aplicativo para computador… não quero ficar dependendo de terminal para ficar abrindo… atualiza o aplicativo e aí o aplicativo vai atualizar sozinho".

**Como abre:**
1. O lançador (`Contents/MacOS/Future Sound`) confere se o Python do app tem a janela (pywebview).
   - Na primeira vez instala o uv, o Python 3.12 e o `pywebview==6.2.1`, com notificação do macOS e alerta se falhar.
   - Depois abre `janela.py` com `CFProcessPath` apontando para o pacote, para o Dock mostrar o nome e o ícone do Future Sound e não "Python". A janela tira essa variável antes de ligar o servidor.
2. A janela é o WebKit do próprio Mac (WKWebView) mostrando o mesmo servidor local.
   - Mostra uma página de abertura com o andamento: dependências quando o `requirements.txt` muda, baixador a cada 12 h, porta, servidor.
   - Se algo falhar, mostra uma página de erro com o fim do registro e os botões "Tentar de novo" e "Abrir o registro".
3. O servidor roda como processo filho (`FS_JANELA` = pid da janela). Ele fecha sozinho se a janela sumir. SIGTERM fecha as tarefas rodando, porque separação e voz são processos à parte.
   - Fechar a janela fecha tudo; com tarefa rodando, pergunta antes.
   - Um app só por vez (trava em `app.trava`).
   - Um Future Sound antigo na porta (o do Terminal) é fechado por `/api/encerrar`. Se não responder, só é derrubado quando o `ps` mostra que é `servidor.py`.
4. Detalhes:
   - Menus em português.
   - Menu Arquivos: Mostrar os arquivos no Finder, Abrir no navegador, Recarregar, Ver o registro.
   - "Procurar atualização" no menu do app.
   - Downloads da Biblioteca abrem o "Salvar" do Mac.
   - O tamanho da janela é lembrado.
   - Links externos abrem no navegador.

**Instalação e atualização (`gerente.py`):**
- Aberto da cópia-mestra: copia o pacote para Aplicativos e abre a de lá com `open -n`.
  - Usa `ditto`, grava ao lado e troca de uma vez, e tira a quarentena.
  - Se a de Aplicativos já é igual ou mais nova, ou está aberta, só abre a de lá.
  - Se o macOS barrar a cópia, roda da própria cópia-mestra.
- App instalado: confere a versão da cópia-mestra a cada 30 s.
  - Só aplica com os arquivos parados há 15 s (a cópia pelo Claude terminou) e sem tarefa rodando. Enquanto isso avisa "A versão X está pronta: entra quando terminar o download".
  - Mudou só o servidor: reinicia o servidor e recarrega a página.
  - Mudou a casca (`janela.py`, `gerente.py`, lançador): abre uma instância nova com `--reabrindo` (ela espera a trava) e fecha esta.
- `servidor.py`: `/api/estado` devolve o `pid` (o app confere que quem responde é o servidor dele), `encerrar_tarefas()`, `sair()` no SIGTERM e o vigia da janela.
- `index.html`: avisa uma vez "Future Sound atualizado para a versão X" (compara com o `localStorage`). Também troca "App desligado: abra o Future Sound de novo".
- Ícone: quadrado arredondado no lima da marca (#e9f56a) com uma onda em barras escuras. Feito em PIL (`.icns` de 16 a 1024 px).

**Testes na nuvem** (pywebview de mentira no lugar da janela; Aplicativos, Downloads e Application Support em pastas de teste):
- Abrir a cópia-mestra instalou em Aplicativos e arrumou a pasta antiga.
- O app instalado abriu com um Future Sound "antigo" na porta e fechou o antigo.
- Atualizou de 1.6.0 para 1.6.1 sozinho: recarregou em 7,5 s.
- A 1.6.2 chegou com um download rodando: avisou, esperou o download acabar e aplicou.
- A 1.6.3 mudou a casca: o app fechou para reabrir.
- Fechar com download rodando: perguntou; "não" manteve aberto, "sim" fechou. A porta ficou livre.
- Fechar sem tarefa: fechou na hora.
- SIGTERM no servidor com separação Máxima rodando: o motor fechou junto. Matar o pai: o servidor fechou sozinho em até 3 s.
- Telas de abertura e de erro conferidas no tema claro e no escuro.
- Erro achado e corrigido: um Future Sound abrindo (porta aberta, ainda sem responder) fazia o novo cair com "Address already in use".
  - Agora testa a porta por conexão e espera até 30 s.
  - O `esperar()` confere o pid de quem responde.

**No Mac (31/10, ~4h):**
- **1ª abertura (1.6.0), pelo Claude:** instalou em `/Applications` e criou a pasta da versão antiga. Mas não conseguiu mover o `.command` nem a pasta `app/`, e a de Aplicativos não abriu.
  - Causa provável: o processo que esperava o fim do app para chamar `open` foi encerrado junto. Na 1.6.2 o `open -n` sai na hora.
- **2ª abertura (1.6.1):** o processo ficou parado depois de carregar o código, sem escrever no registro.
  - A tela do Mac estava **bloqueada**. Hipótese: um aviso de permissão do macOS esperando resposta, como o acesso à pasta Downloads.
- **1.6.2 gravada na cópia-mestra.** Falta o Eduardo desbloquear o Mac, responder ao aviso se aparecer ("Permitir") e, se o app não abrir sozinho, dar dois cliques em `Downloads/Future Sound (app)/Future Sound`.
- Enquanto isso o `Abrir Future Sound.command` antigo continua no lugar e funciona.
- **Mais tarde no mesmo dia:**
  - A 1ª cópia (1.6.1) destravou às 04:46: instalou em Aplicativos e arrumou a pasta antiga. O `.command` e a `app/` foram para `_versão antiga, pelo Terminal (pode apagar)/`, e de lá o jeito antigo ainda abre.
  - A cópia-mestra (Downloads) abre e instala em Aplicativos (17:07, 1.6.4, `open -n` código 0).
  - A de **Aplicativos não abre**:
    - às 16:53 e às 17:04 o lançador dela registrou "preparando o Python do app", ou seja, o `import webview` falhou só nela;
    - às 17:07 não registrou nada.
  - Havia um aviso de acessibilidade do macOS (`universalAccessAuthWarn`) na tela, que o Claude não consegue ver.
  - A 1.6.4 grava o erro do `import webview` no `instalacao.log`.
  - **Causa (achada às 17:18):** o lançador abria a janela com `exec ... 2>>` apontando para um registro dentro de `Downloads`. O app de Aplicativos, ainda como script bash, não tem permissão do macOS para escrever em Downloads; o redirecionamento falhava, o `exec` não acontecia e o lançador caía em "preparando o Python do app" e no alerta.
  - **1.6.5:** os erros da janela vão para `~/Library/Application Support/VMF Ferramentas/janela.log` (pasta do app, sem permissão especial).
  - **Funcionando às 17:22:** a cópia-mestra instalou a 1.6.5 em Aplicativos (`open -n` código 0) e a de Aplicativos abriu sozinha em 2 s: modo instalado, dependências conferidas, baixador conferido, servidor ligado em 14 s. Janela "Future Sound" com menus em português, "Pronto · processa no chip Apple (GPU)", separações recentes lidas de Downloads. O Python do app escreve em Downloads normalmente.
  - Regra: nada que o lançador bash faz em `Aplicativos` pode depender de escrever em Downloads; o registro dele em Downloads (`.registro.log`) é só "se der".
- **1.6.3:** baixar MP3/WAV com nome escolhido (aba Baixar música) deixava o M4A de origem ao lado. Agora sai também pelo mesmo nome.
- **31/10, músicas do vídeo "Músicas de fundo" (@lucureau):** 15 faixas baixadas em MP3 320 com capa e etiquetas (Deezer + YouTube, baixadas pela ponte do Mac) em `Músicas/` e postas na playlist GOX (10 → 25). As 3 engraçadas ficaram de fora a pedido.
  - Pela ponte, o YouTube pediu "confirme que não é robô". O cliente `web_embedded` entregou o áudio (opus ~139 kbps).
  - "Until I Found You (Instrumental)" não tem versão oficial: foi uma instrumental de terceiros (Rockstar Beats, 177 s, mesma duração).

## 1.7.0 (31/10/2026): visual Liquid Glass escuro

> Pedido do Eduardo (31/10, por voz e no chat): versão "mais estilizada" com vidro estilo Apple; mandou 4 referências de Liquid Glass ("QUERIA O LIQUID GLASS"). Aprovou o rascunho às 18:51 e escolheu **só o escuro** às 18:56.

- **Rascunho aprovado:** canvas "Future Sound Vidro" (Biblioteca, Remover voz, Baixar e Biblioteca clara, feito com os dados reais da GOX). O primeiro rascunho (vidro fosco) foi trocado pelo Liquid Glass.
- **O que mudou no `index.html`** (camada nova no fim do CSS, mesmas classes e ids; o JS antigo não mudou de comportamento):
  - o topo virou **barra lateral de vidro** à esquerda (ícones nas abas, aba ativa em vidro limão, estado embaixo); em janela estreita (< 861 px) volta a ser barra no topo;
  - vidro transparente com borda de luz, brilho e franja colorida (`.lg-*` em variáveis CSS), fundo de **cetim** em SVG fixo (faixas grafite, oliva e verde-água, barra limão atrás do vidro);
  - botões em cápsula; o principal é vidro tingido de limão com texto escuro; escolhas (`.seg`) escolhidas ficam limão com texto escuro (contraste); campos e link em cápsula;
  - tocador da Biblioteca vira cápsula flutuante; janelas e menus em vidro mais opaco;
  - **Biblioteca em grade de capas** (novo `cartaoBib`): capa grande, tocar em lente de vidro, selo "separada", 1ª intenção com nome curto + "+n", ações (baixar, playlist, mais) e seleção ao passar o mouse, arrastar para playlist e reordenar como na lista. Botão Grade/Lista ao lado da busca (`fs-bib-modo` no localStorage); a **lista** antiga continua com versões, tom e BPM.
  - Fonte do sistema (SF Pro) no lugar de Outfit/Inter.
- **Sempre escuro:** `<html data-tema="escuro">`; não segue o modo claro do Mac (pedido do Eduardo). As variáveis do claro ficaram no CSS, sem uso.
- Cuidado mantido: `--tx`, `--tx2`, `--tx3` e `--ac` em hex, porque as ondas (`desenhar`, `desenharFala`) somam opacidade com `cor+'66'`.
- **Testes na nuvem** (servidor real com 12 MP3 com capa, uma separação, playlist GOX e intenções; Chromium com o Mac simulado em modo claro): 5 abas em 1440 e 400 px sem erro de página e sem rolagem lateral, nada com tamanho zero, 12 cartões com 12 capas, tocar pelo cartão abre o tocador, Grade/Lista, menu "Adicionar à playlist", janela de baixar, fundo escuro mesmo com o Mac em claro.
- **No Mac:** gravado na cópia-mestra às 19:04 (VERSAO por último, md5 conferido). O app aberto se atualizou sozinho às 19:05:20 ("atualizando 1.6.5 → 1.7.0", servidor religado em 1 s) — primeira atualização de verdade pela cópia-mestra.
- O controle do computador pelo Claude não enxerga a janela do app (o dono dela é o Python), então a conferência na tela fica com o Eduardo.
- **Ajustes pelo print e pelos pedidos do Eduardo** (todos entraram sozinhos no app aberto):
  - **1.7.1 (19:15):** a barra de progresso do tocador ficava espremida (só a bolinha sobre o "3:35") com a janela ~1060 px. Agora, entre 861 e 1279 px, o tocador tem duas linhas (faixa e versões em cima, controles e barra embaixo, de ponta a ponta); acima disso a barra tem no mínimo 140 px. O conteúdo deixou de ter largura máxima e ocupa a janela toda (7 colunas de capas em 1728 px). Busca: "Procurar música ou artista".
  - **1.7.2 (19:18):** a tela "piscava" ao trocar Original/Instrumental/Voz. Causa: tocar, pausar e trocar versão redesenhavam a grade inteira três vezes (evento de troca, pause e play), recriando todas as capas. Agora `atualizarTocandoBib()` só troca a classe `atual`, o ícone do botão e as versões marcadas; os cliques decidem na hora quem é a faixa atual; as `<img>` das capas são reaproveitadas entre um desenho e outro (`CAPAS`, por id e versão da capa) e a capa do tocador só muda quando muda a faixa. Medido: 0 redesenhos ao tocar, trocar 2 vezes e pausar; 12/12 capas iguais depois de recarregar a biblioteca.
  - **1.7.3 (19:21):** "Baixados recentemente" (aba Baixar vídeo) refeito ("não gostei"): título dentro do vidro com filtro Todos/Áudio/Vídeo e contagem, separado por dia (Hoje, Ontem, data por extenso), os 12 mais recentes com "Mostrar todos", capa da música vinda da Biblioteca (mesmo arquivo) com "ouvir" em cima, título e artista separados, origem (YouTube, Spotify…) e o detalhe útil (mesma faixa, kbps, 1080p), formato em cápsula, tamanho e hora; ações em ícones (remover a voz, melhorar a voz, Finder). Testado com os 50 downloads reais (cópia do registro): 46 casam com a Biblioteca.
  - **1.7.4 (02/11, 17:20):** "tá meio bugado" (print da Biblioteca filtrada por GO-X Assinaturas). O painel de listas é grudado (sticky) e rola por dentro quando não cabe; a borda de luz (`::before`) e o brilho (`::after`) são absolutos e rolavam junto, então o contorno ficava cortando o painel no meio ("Institucional GO-X"). Agora esse painel e a janela de baixar não usam `::before/::after`: a borda vem da sombra, que fica parada na caixa. Regra: vidro que rola por dentro não usa a borda de `::before`.
  - **1.7.5 (02/11, 17:28):** dois prints do Eduardo. (1) A barra de rolagem do painel de listas passava por fora do canto arredondado: agora o vidro é um `aside.bib-lado-vidro` por fora (grudado, `overflow:hidden`, com a borda de luz normal) e quem rola é o `#bib-lado` de dentro, com a barra fina e afastada das pontas. (2) "Em capas claras as funções não aparecem": os botões sobre a capa (tocar, baixar/playlist/mais, selo "separada") eram vidro claro com ícone branco. Agora a classe `.lente` é vidro escuro (cinza translúcido, desfoque 10 px) com ícone branco: aparece em capa clara e escura (testado com uma capa quase branca).
  - **1.7.6 (02/11, 17:34):** "o glass ficou muito escuro, era pra ser uma sombra". `.lente` voltou ao vidro claro (transparente, borda de luz) com sombra: sombra externa no botão (0 6px 18px) e `drop-shadow` no ícone e no texto. Conferido numa capa quase branca e em duas escuras (imagem `lentes.png` mandada ao Eduardo). Regra: botões sobre capa são vidro claro + sombra, nunca vidro escuro.
  - No print há um tracinho escuro no rodapé, no meio da janela; na página não existe nada fixo ali (só o fundo e a barra lateral), então parece vir do macOS/janela. Pendente se o Eduardo apontar.

## 1.21.0 (09/11/2026): a Biblioteca só com músicas e trilhas baixadas

> Pedido do Eduardo (09/11, 09h44): "quando eu faço uma remoção vocal, às vezes não é uma música, às vezes é só uma correção… na biblioteca só vai ter músicas, trilhas sonoras e afins… vou ali na biblioteca, escolho a música, faço a remoção vocal dela, e aí sim". E em seguida: "se ela não está na biblioteca, ela não entra não".

- **Regra:** uma separação só se junta a uma trilha que já está na Biblioteca, ou seja, uma música da aba Baixar música ou um áudio da aba Baixar vídeo. Separar pela Biblioteca (botão "Separar voz" da trilha) junta o instrumental e a voz a ela, como antes.
- **O que não entra mais:** o que se separa direto no Remover voz (arquivo enviado, correção) e a separação de um vídeo MP4 baixado. Antes, cada um virava uma trilha própria ("arquivo enviado"). Agora fica só em "Separações recentes", na aba Remover voz, sem capa da Biblioteca (mostra a inicial).
- **Código:** `biblioteca._montar`, passo 2: sai a criação de trilha para separação de arquivo enviado (chave `('enviado', nome, duração)`) e para vídeo baixado. Se a pasta do app mudou de lugar depois da separação, a trilha é achada pelo caminho dentro de `Músicas/` ou `Vídeos baixados/`.
- **Textos:** no Remover voz, "aparecem em Separações recentes. Para guardar a separação junto da música, separe pela Biblioteca"; o subtítulo e a Biblioteca vazia dizem que ela junta só o que se baixa (o botão da Biblioteca vazia vai para Baixar vídeo, não mais para Remover voz); a origem "Arquivo" aparece como "baixado aqui", não mais "arquivo enviado".
- **No Mac:** das 24 separações, 14 são de Músicas e 6 de áudios do Baixar vídeo (continuam na Biblioteca); 3 eram arquivos enviados e saíram dela: "Vídeo Cauã - Aprovado pelo artista", "07 - trilha" (que na Biblioteca tinha virado **New Worlds**, Power-Haus) e "03_-_trilha". Nenhuma estava na playlist GOX nem tinha intenção marcada; o nome e a capa de "New Worlds" continuam guardados em `.biblioteca/faixas.json`, sem uso. Os arquivos não foram apagados.
- **Teste na nuvem:** 36 separações de teste; a Biblioteca ficou só com as 5 trilhas baixadas, a música separada com as 4 separações dela (original, instrumental, voz), as outras 32 só em Separações recentes; as duas abas sem erro de página.
- Gravado na cópia-mestra em 09/11 (VERSAO por último, md5 conferido). Com o app fechado, a troca entra uns 3 s depois de abrir.

## 1.22.0 (09/11/2026): baixar só um trecho do vídeo

> Pedido do Eduardo (09/11, 11h28): "na ferramenta de baixar vídeo, eu quero uma função que eu possa escolher o período que eu quero baixar".

- **Tela:** no cartão do vídeo lido, a chave "Vídeo inteiro | Só um trecho".
  - Com o trecho ligado: campos Início e Fim (aceitam 1:23, 1:02:03, 83, 83,5 ou 1m23s), barra com duas alças, a duração do trecho e o erro na hora (fim antes do início, passando do fim do vídeo).
  - O tamanho de cada opção acompanha o trecho e os botões viram "Baixar trecho".
  - Link com tempo (`&t=90`, `?start=`, `#t=`) preenche o início.
  - A miniatura ignora o trecho.
- **Como baixa** (`motor_download.baixar(..., trecho=(ini, fim))`): `download_ranges` do yt-dlp, que baixa só a parte pelo ffmpeg, sem o vídeo inteiro.
  - **Vídeo:** `force_keyframes_at_cuts` recodifica e corta no quadro exato. A saída do ffmpeg (`external_downloader_args` → `ffmpeg_o`) usa a mesma régua da conversão para o Premiere: VideoToolbox 12/24/45 Mbit/s no Mac, ou x264 CRF 17, com AAC 320 kbps e `+faststart`.
  - **Opções VP9 de 1440p/4K:** saem direto em H.264, sem a conversão em segundo passo.
  - **Áudio** (MP3/M4A/WAV): corte por cópia, preciso em ~20 ms, e depois a conversão normal.
- **Nome do arquivo:** "… 1080p (trecho 1m30s-1m45.5s).mp4", sem ":", que o Finder troca. O áudio vai para a Biblioteca com o título "… (trecho 1:30–1:45.5)".
- **Registro:** `trecho` em `.downloads.json`. A linha em "Baixados recentemente" mostra "trecho 1:30–1:45.5".
- **Servidor** (`/api/video/baixar`, campo `trecho: {ini, fim}`):
  - mínimo de 0,5 s, fim limitado à duração;
  - do começo ao fim vale como vídeo inteiro.
- **Testes:**
  - **YouTube real, pela ponte do Mac:** Rick Astley, de 1:00 a 1:15,5.
    - 1080p H.264: 20 s para baixar, 15,52 s de vídeo.
    - MP3: 8 s, 15,54 s.
    - Os dois começam em 60,000 s, medido por correlação com o áudio inteiro.
    - 1440p VP9: de 0:30 a 0:40 saiu em H.264 2560×1440, com 10,000 s, num arquivo só.
  - **Servidor de teste na nuvem**, com link direto: MP4 e MP3 de 5,25 a 9,75 s.
  - **Tela em 1280 e 400 px:** 42 conferências, sem erro de página e sem rolagem lateral.
    - O link com `t=90s` preenche 1:30.
    - "1m45.5s" vira 1:45.5.
    - A barra anda pelo teclado.
    - O pedido leva `trecho {ini: 90, fim: 105.5}`.
- **No Mac:** o app aberto se atualizou às 11:39:55 (1.21.0 → 1.22.0). Os arquivos do teste ficaram em `Future Sound (app)/em-andamento/trecho-teste/`.

## 1.23.0 e 1.23.1 (09 e 10/11/2026): marca nova

> Pacote `future-sound-rebrand.zip` do chat da logo, com as regras em [[future-sound-rebrand-aplicacao]]. Aplicado sem redesenhar; o único ajuste foi a posição do símbolo no ícone, pedido pelo Eduardo.

- **Ícone do app:** `Contents/Resources/AppIcon.icns` escuro, com a gota branca no quadrado #121416.
  - Montado na nuvem a partir do iconset, com os 10 tamanhos na ordem do `iconutil` (`icp4`, `ic11`, `icp5`, `ic12`, `ic07`, `ic13`, `ic08`, `ic14`, `ic09`, `ic10`). O `.icns` do pacote não tinha o 16 e o 32 px simples.
  - A versão pequena entra em 16 e 32 px; a completa, de 64 px para cima.
  - **1.23.1:** "não ficou centralizado". O peso dos anéis deixava o centro visual 11% abaixo do meio do quadrado, e a caixa já estava 14 px baixa a 1024 px.
    - Opção C, escolhida entre cinco: o símbolo sobe 60 px a 1024 (6%). O translate do grupo vai de 290.48 para 230.48; na versão pequena e no favicon, de 271.9 para 211.9.
    - O centro visual ficou a +5%. O desenho e o tamanho não mudaram.
  - O `AppIcon.icns` entrou na CASCA do `gerente.py`: trocar o ícone reabre o app, e o Dock mostra o novo.
- **Página** (`web/index.html`):
  - **Barra lateral:** a assinatura horizontal branca com 32 px de altura e a versão embaixo. Na janela estreita (< 861 px), só o símbolo pequeno com 26 px.
  - **Tela de entrar:** a assinatura empilhada branca com 104 px, fora e acima do cartão de vidro; o nome dentro do cartão saiu.
  - **Fonte:** Plus Jakarta Sans no lugar da SF Pro e do Google Fonts (Outfit, Inter, JetBrains Mono), carregada do próprio app e funcionando sem internet. Os pesos seguem o pacote: texto 400, rótulos e abas 500, botões 600, títulos de seção 700.
    - Archivo 800 nos títulos grandes (h1) e na nota da voz.
    - Números tabulares no app todo (`font-feature-settings: "tnum"`).
    - As cores em hex das ondas não mudaram.
  - **Favicon:** svg e png de 16, 32 e 180.
  - **Camada CSS "MARCA (1.23.0)"** no fim do estilo.
- **Servidor:** rota `/web/<fontes|marca>/<arquivo>` (svg, png, css, woff2, txt; só nome simples) e `/favicon.ico`.
- **Abertura e erro** (`janela.py`): o símbolo grande e branco, centralizado e fora do vidro, no lugar das barras limão. A Plus Jakarta vai embutida na página, que abre antes do servidor. A versão aparece embaixo do cartão.
- **Painel do Premiere 0.1.2:**
  - ícones do pacote no `manifest.xml` (normal, passar e tema claro, com @2x, em `icones/`);
  - cabeçalho com o símbolo pequeno de 20 px + "Trilha" em 600;
  - fonte da marca, em `fontes/` e `marca/` dentro do painel.
- **Conferido:** fontes carregadas e acentos certos.
  - **WebKit e Chromium em 1440, 900 e 400 px:** as 6 abas sem rolagem lateral e sem botão ou chip estourando.
  - **Logo e tela de entrar:** logo carregada, e na tela de entrar fora do cartão.
  - **Símbolos que caem na fonte do sistema:** ≈ → ✓ ♪ ▶ ✕, que as fontes da marca não têm.
- **Transferência para o Mac:** PNG e SVG chegam com uma etiqueta C2PA (bloco `caBX` no PNG, `xmlns:c2pa` no SVG). Por isso o md5 desses arquivos difere do enviado; os pixels são iguais. Conferir imagem pelos pixels, não pelo md5.
- **No Mac:** 1.23.0 entrou às 12:23 de 10/11 e o app reabriu sozinho; a 1.23.1, às 13:17. Se o Dock ainda mostrar o ícone velho com o app fechado: `killall Dock`.
- **Fora daqui:**
  - site (`servidor-de-contas`: `/entrar`, `/cadastro`, planos);
  - `.dmg` e Mercado Pago;
  - animação da logo na abertura (opcional no pacote).

## 1.24.0 (10/11/2026): volume no tocador

> "Tá faltando um volume no reprodutor, tá sem" (10/11, 13h51).

- **Tocador da Biblioteca:** no fim da linha de controles, depois do tempo, ficam o botão do som (tira e volta) e uma barra de volume de 0 a 100.
  - O volume real é o quadrado da barra (80% = 0,64), que soa mais por igual ao ouvido.
  - A tecla **M** tira e volta o som na Biblioteca e nos Efeitos, mas não enquanto se digita num campo.
  - O volume fica lembrado entre aberturas (`fs-volume` no localStorage) e começa em 80%.
- **A prévia dos efeitos sonoros** (`XA`) segue o mesmo volume.
- **Janela bem estreita** (≤ 560 px, só no navegador; o app não fica abaixo de 900): fica só o botão do som.
- **Testado** em Chromium e WebKit:
  - barra, mudo, M, volta do zero para 50%, lembrado depois de recarregar;
  - 1440, 1100 e 900 px com a barra da música larga (214 a 414 px) e sem rolagem lateral.
- **No Mac:** entrou às 13:56.

## 1.24.1 (10/11/2026): logo animada na abertura e capa que não corta

- **Abertura** (pedido: "usa a animação da logo pra essa intro"):
  - **O vídeo:** `web/marca/future-sound-logo-animada.mp4`, cópia sem som da v7 (H.264 1080p60, 4,6 s, 610 KB). Vai embutido em base64 na página de abertura e toca por um blob, em tela cheia.
  - **Entrada no app:** `UI.recarregar()` espera `window.FS_INTRO_FIM`, por no máximo 6,5 s. Se ainda estiver carregando no fim, o cartão "Abrindo…" aparece embaixo da logo.
  - **Fica a abertura parada** com "reduzir movimento", ao reabrir com `--reabrindo` ou se o vídeo não começar em 1,5 s.
  - **Testado:** no WebKit, o MP4 toca até 4,58 s e libera a entrada; a cópia que chegou ao Mac, com o C2PA, também toca. Com "reduzir movimento" e quando o vídeo não toca (Chromium sem H.264), a abertura parada aparece na hora.
- **Capa cortada** (prints do Eduardo, "quando eu dimensiono a página" e "a capa ainda tá cortando aqui"):
  - **O que se via:** no cartão, a capa aparecia ampliada e cortada dos lados. O arquivo é quadrado (640×640) e, olhada pela janela do app no Mac, a capa estava inteira.
  - **Causa provável:** depois de redimensionar a janela, o `aspect-ratio` do WebKit do Mac guardava a altura antiga. O quadro ficava mais alto que largo, e o `object-fit: cover` cortava as laterais.
  - **Correção:**
    - o quadro da capa da grade vira `height:0; padding-top:100%`, que segue sempre a largura;
    - a letra da capa vazia vai em `.capa-ini`, sobreposta;
    - colunas `minmax(min(150px,100%),1fr)`;
    - 140 ms depois do fim do redimensionamento, a grade é recalculada.
  - **Conferido:** em WebKit e Chromium, 40 cartões continuam quadrados, com a imagem do mesmo tamanho, de 1440 a 900 a 1600 a 905 px.
- **No Mac:** entrou às 14:22 de 10/11 (o app reabriu sozinho). A animação aparece da próxima vez que o app for aberto, porque ao reabrir depois de uma atualização ela não toca.

## 1.24.2 (10/11/2026): capa cortada em cima ao rolar

- **Pedido:** "ainda tá assim", com o print do cartão IMPULSIVE tocando.
- **O que era:**
  - Pela janela do app no Mac, o quadro já era quadrado; o corte era em cima.
  - A rolagem tinha parado com a fileira uns 15 px escondida sob a borda da lista.
  - O degradê do topo (12 px) apagava o alto da capa, o anel amarelo e os cantos arredondados, e parecia que a própria capa estava cortada.
  - Na mesma hora, o cartão Lighthouse mostrava o mesmo corte.
- **Correção (`web/index.html`, só na tela larga, a partir de 861 px):**
  - `#bib-lista`: `scroll-snap-type: y proximity` e `scroll-padding-top: 16px`;
  - `.bg-card`: `scroll-snap-align: start`, para a rolagem assentar no começo da fileira mais próxima;
  - folga do topo de 10 para 16 px, degradê de 12 para 10 px, para o anel ficar inteiro fora do degradê.
- **Efeito colateral corrigido:** o recálculo da grade depois de redimensionar (1.24.1) zerava a rolagem. Agora guarda e devolve o `scrollTop`.
- **Conferido:** `teste21/snap.js`, a 1190×727 com 48 cartões. Em WebKit e Chromium:
  - depois de cada giro da roda e de um `scrollTop` solto, a fileira de cima fica a 16 px da borda;
  - ao redimensionar para 1000 px, a rolagem fica onde estava e a capa continua quadrada.
- **Comportamento da roda:** no WebKit, o giro da roda do mouse leva à próxima fileira na direção do giro. No trackpad, a rolagem anda solta e assenta na fileira mais próxima quando para.
- **No Mac:** entrou às 14:33 de 10/11 (só o servidor reiniciou; a janela recarregou com a 1.24.2).

## 1.24.3 (10/11/2026): borda esquerda da primeira coluna cortada

- **Pedido:** "não corrigiu, as capas que ficam na esquerda ficam cortadas", com dois prints da grade de 4 colunas.
- **O que era:**
  - `#bib-lista` tinha folga de 14 px à direita (`margin-right: -14px`) e nenhuma à esquerda.
  - Como a lista rola, ela corta o que passa da própria caixa. Na primeira coluna isso tirava o anel de 3 px de quem está tocando, a sombra e a curva dos cantos esquerdos.
  - No print, havia anel em cima, embaixo e à direita, e a capa começava seca no fundo à esquerda.
- **Correção:** `padding-left: 8px` e `margin-left: -8px` no `#bib-lista` (tela larga). Os cartões continuam alinhados com a busca.
- **Conferido:** `teste21/borda.js`.
  - Com a 1.24.2, o teste reproduziu o corte: anel à esquerda com 0 px nas 4 larguras.
  - Com a 1.24.3, em WebKit e Chromium a 1190, 1440, 1000 e 900 px: 8 px de folga, alinhado com a busca, capa quadrada e anel visível.
  - `snap.js` continua passando.
  - No print do app no Mac, os cantos esquerdos da 1ª coluna estão arredondados como os direitos.
- **No Mac:** entrou às 14:42 de 10/11.

## 1.24.4 (10/11/2026): logo animada que não tocava ao abrir

- **Pedido:** "a ferramenta não tá iniciando com a animação da logo".
- **O que se viu no registro:** às 14:44:47 o Eduardo fechou e abriu o app do zero, sem `--reabrindo`, e o servidor respondeu em 1 s. A animação não apareceu.
- **Causa provável:** a página de abertura entra por `loadHTMLString` (base `file://`). Ali o vídeo em blob, montado do base64, não chegou a tocar no WKWebView do app antes do limite de 1,5 s. Nos testes da 1.24.1, o WebKit do Playwright tocava, mas a página era aberta como arquivo, não como no app.
- **Mudança de caminho:** a animação passa a tocar dentro do app, pela página do servidor (http, onde o vídeo de fundo do login já toca):
  - **Abertura (`janela.py`, `pagina_abrindo(intro)`):**
    - fica escura, `#060808`, a cor do 1º quadro do vídeo;
    - se o servidor demorar mais de 2,5 s, aparece o cartão de sempre; com "reduzir movimento", o cartão aparece na hora;
    - sem o vídeo embutido, a página caiu de ~950 KB para 138 KB.
  - **Entrada no app (`UI.recarregar`):** a primeira desta abertura vai para `?intro=1`, uma vez só; `_esperar_intro` saiu.
  - **Página do app (`index.html`):** um script no começo do `body` põe a camada `.fs-intro` com o vídeo `/web/marca/future-sound-logo-animada.mp4` por cima de tudo, enquanto o app carrega embaixo.
    - **Saída:** some no fim do vídeo, com fade de 0,5 s, ou num clique ou no Esc.
    - **Se não tocar:** sai na hora se o vídeo não começar em 3 s ou der erro; o limite total é 8 s.
    - **Endereço:** limpa o `?intro=1` com `replaceState`, então recarregar não toca de novo.
  - **Servidor:** `TIPOS_MARCA` ganhou `.mp4`. O `send_file(conditional=True)` responde 206 ao Range.
  - **Diagnóstico:** `window.FS_INTRO_LOG` guarda o que aconteceu. A janela lê 9 s depois e anota "abertura animada: …" no registro, por exemplo "434 ms tocando · 5021 ms saiu: acabou".
- **Conferido (`teste21/intro_app.js`, `teste21/abertura/t.js`):**
  - **WebKit:** toca até 4,58 s, some no fim, o endereço fica limpo e recarregar não toca de novo.
  - **"Reduzir movimento":** não toca.
  - **Chromium, sem H.264:** sai na hora com "erro do vídeo 4".
  - **Abertura:** escura até 2,5 s e depois o cartão; com "reduzir movimento" e na versão sem animação, o cartão na hora.
- **No Mac:** entrou às 14:52 de 10/11, com o app reabrindo sozinho com `--reabrindo`, então sem animação desta vez. Na próxima abertura do zero, conferir a linha "abertura animada:" no `.registro.log`.

## 1.24.5 (10/11/2026): vídeo sem clique na janela do Mac

- **Pedido:** "deu erro, não iniciou certo", depois da 1.24.4.
- **Registro de 14:54:36:**
  - "20 ms vídeo pedido · 20 ms play recusado: NotAllowedError · 3002 ms saiu: não começou em 3 s";
  - o Eduardo abriu e fechou o app 4 vezes entre 14:54 e 14:55.
- **Causa:** a janela do pywebview (WKWebView) exige um clique antes de tocar vídeo, mesmo mudo. Quem decide é o `mediaTypesRequiringUserActionForPlayback` da configuração.
  - Isso também explica por que o cetim de fundo (`#fs-video`, 1.11.0) e o vídeo do login nunca tocavam no app: ficava o pôster.
  - No WebKit do Playwright não há essa regra, e por isso os testes passavam.
- **Correção (`janela.py`, `_liberar_video_sem_clique()`, chamada antes de `create_window`):**
  - O pywebview 6.2.1 cria a configuração em `cocoa.py` (`WebKit.WKWebViewConfiguration.alloc().init()`) logo antes do `initWithFrame_configuration_` e não tem opção para isso.
  - Então o `WebKit` do módulo `webview.platforms.cocoa` vira um repasse que devolve a configuração já com `setMediaTypesRequiringUserActionForPlayback_(0)`, que é "nenhum".
  - Tudo vai com `try`: se falhar, a janela abre com a configuração normal.
  - O registro mostra "vídeo sem clique: ligado".
- **Também:** se o `play()` for recusado, a camada da animação sai na hora, sem os 3 s no escuro.
- **Conferido:**
  - simulação com módulos falsos: a configuração sai com 0 e as outras constantes do WebKit são repassadas;
  - `intro_app.js` em WebKit e Chromium continua passando;
  - no WKWebView de verdade, só conferível no Mac, pela linha "abertura animada:" do registro.
- **No Mac:** gravada às 14:57 na cópia-mestra, com o app fechado. Abrir pela cópia de Downloads instala a 1.24.5 e abre sem `--reabrindo`, então com a animação. Abrir pelo Dock abre a 1.24.4, que se atualiza e reabre sem animação.

## 1.24.6 (10/11/2026): animação como imagem quando o vídeo é recusado; ícone antigo

- **Pedido:** "no meu mac tá aparecendo a ferramenta na versão antiga, tem mais de uma instalada? e tá sem intro".
- **Duas "Future Sound" no Mac:**
  - a de Aplicativos, já com o ícone novo;
  - a cópia-mestra em `Downloads/Future Sound (app)/`, que é a fonte das atualizações e não uma segunda instalação.
  - As duas estão na mesma versão. A cópia-mestra aparecia com o ícone antigo porque o macOS guardava a figura: o `AppIcon.icns` novo está lá desde a 1.23.1, mas a data do pacote era de 31/10.
  - Correção: `touch` no pacote e no `Info.plist`, para o macOS reler o ícone.
- **Sem intro na 1.24.5:**
  - O registro mostra "vídeo sem clique: ligado", ou seja, a configuração foi aplicada.
  - O Eduardo abriu e fechou várias vezes em menos de 9 s, e a linha do que a animação fez nunca chegou ao registro. Não dá para saber se o vídeo tocou.
- **Mudanças:**
  - **Vídeo primeiro:** 60 quadros/s, decodificado fora da página, termina no `ended`.
  - **Imagem se o vídeo falhar:** se o `play()` for recusado, der erro ou não começar em 1,5 s, entra a imagem WebP animada `web/marca/future-sound-logo-animada.webp`, que não depende de regra de reprodução.
    - **O arquivo:** 1920 px, 30 quadros/s, q 90, cores convertidas de BT.709 para RGB antes do libwebp, 1,07 MB.
    - **Fim:** o último quadro fica parado 3 s no arquivo, e o esmaecer cai em cima da logo pronta.
    - **Tempo:** começa depois do `load`, ou em no máximo 2 s, e sai 5,2 s depois.
  - **O app embaixo não é pintado:** `html.com-intro body>*:not(.fs-intro){visibility:hidden}` vale enquanto a logo anima.
    - No WebKit de teste, o vidro com desfoque embaixo atrasava a imagem animada em quase 3 s: aos 4,9 s ela ainda estava em 2 s.
    - Sem pintar o app, ela chega na logo pronta.
  - **Registro na hora:** `pywebview.api.abertura(texto)` (`Api.abertura` em `janela.py`) anota assim que a animação sai. A leitura de reserva passou para 13 s e só vale se nada chegou.
  - **Servidor:** `TIPOS_MARCA` ganhou `.webp`.
- **Conferido (`teste21/intro_v6.js`, `teste21/v6_depois.js`):**
  - **WebKit com vídeo liberado:** "vídeo tocando" aos 290 ms e saída no "vídeo acabou".
  - **WebKit com `play()` recusado, simulando o Mac:** passa para a imagem em 2 ms e termina na logo pronta.
  - **Chromium:** vai para a imagem por "erro 4".
  - **Registro:** uma linha só em cada caso.
  - **Depois da animação:** o app aparece normal, com o `main` visível.
  - **O WebP no Mac:** chegou igual (md5 idêntico, sem C2PA): 138 quadros, 7,6 s.
- **No Mac:** gravada às 15:08 de 10/11, com o app fechado. Para a 1ª abertura já ter a animação: abrir pela cópia de Downloads, que instala e abre sem `--reabrindo`.

## 1.24.7 e 1.24.8 (10/11/2026): app que não reabre sozinho, fundo em loop, vídeo da logo com segunda tentativa

- **Pedidos:**
  - "a intro tá bugada, eu entro no app ele fecha e abre de novo";
  - "o background de loop sumiu".
- **O que o registro mostrou:**
  - O "fecha e abre" foi a atualização para a 1.24.6. O Eduardo abriu pelo Dock a 1.24.5; o vigia achou a versão nova 3 s depois e reabriu a janela no meio da logo.
  - Às 15:18:44, numa abertura do zero, a animação passou como imagem: "play recusado: NotAllowedError · imagem animando · saiu: imagem acabou". A configuração da 1.24.5 ("vídeo sem clique: ligado") não tira a recusa.
  - O diagnóstico do fundo às 15:27 mostrou o 1º `play()` recusado (logo depois do `load()`) e o 2º, com o vídeo já carregando, tocando sem clique.
  - Às 15:30, com a janela atrás de outro app, os dois foram recusados. O Mac só deixa tocar com a janela em uso ou depois de um gesto.
- **1.24.7 (`gerente.py`, `index.html`):**
  - **A janela não reabre mais sozinha:** em `aplicar`, se a parte do app mudou, ela passa a valer na próxima abertura. O servidor reinicia, a página recarrega e, 4 s depois, aparece o aviso "Parte desta versão entra na próxima vez que você abrir o Future Sound."
  - **`_atualizar_antes_de_abrir()`:** na abertura, antes de ligar o servidor, instala a versão nova se a cópia-mestra estiver parada há `ESTAVEL_S`. A logo animada não é mais cortada.
  - **Fundo em loop:**
    - `fundoVivo()` é chamado de novo quando a logo sai (durante a logo, o fundo fica escondido);
    - no primeiro `pointerdown` ou `keydown`, o fundo, ou o vídeo do login, começa dentro do gesto.
  - **Diagnóstico do fundo:** 8 s depois de abrir e 4 s depois de cada volta à janela (no máximo 3 vezes), vai para o registro como "abertura animada: fundo (…)".
  - **Conferido:**
    - simulação da atualização sem Mac (`teste_att/`, webview de mentira):
      - abrindo a 1.24.6 com a 1.24.7 pronta: "atualizando ao abrir", a 1ª entrada já com `?intro=1` e nenhum fechamento da janela;
      - com o app aberto e a 1.24.8 chegando com mudança na janela: sem reabrir, a página recarrega e o aviso aparece;
    - `fundo_gesto.js` (WebKit com `play()` só dentro de gesto): o fundo fica parado até o clique e começa no clique.
  - **No Mac:** a 1.24.7 entrou às 15:27 pela regra antiga, ainda reabrindo, pela última vez.
- **1.24.8 (só `index.html`):**
  - Se o 1º `play()` da logo for recusado, tenta de novo no `canplay`, antes de ir para a imagem.
  - **Conferido (`intro_quirk.js`):**
    - recusando só a 1ª vez: "tentando de novo · vídeo tocando · vídeo acabou";
    - recusando sempre: vai para a imagem em ~300 ms.
  - **No Mac:** entrou às 15:29 sem reabrir a janela, como deve ser a partir de agora.
- **Lição de entrega:** gravar de novo pelo mesmo `stagedPath` levou para o Mac a cópia antiga (md5 de antes). Para cada envio, usar uma pasta nova (`fs1247b`) e sempre conferir o md5 no Mac.

## 1.24.9 (10/11/2026): lista da Biblioteca sem sobreposição

- **Pedido:** print sem texto da lista. Os marcadores de intenção e uso ("Positivo · leve", "Apresentação de aplicativo", "GO-X Assinaturas"…) passavam por cima das versões (Original/Instrumental/Voz), e o nome da faixa sumia.
- **Causa:**
  - As 7 colunas da lista (`22px 48px 1fr 1.25fr 104px 52px 108px`) só mudavam para o arranjo compacto com a janela abaixo de 860 px.
  - Com o painel do lado, entre ~860 e ~1440 px de janela a lista fica com 326–700 px; a coluna do nome caía para 0–118 px e os marcadores, que não quebram, vazavam.
- **Correção:**
  - `.bl{container-type:inline-size}`;
  - `@container bl (max-width:849px)` com o arranjo do celular: nome, artista, tom e duração (`bl-mob`) e marcadores em cima, versões embaixo; sem a linha de títulos das colunas;
  - `.tchip` com reticências se não couber.
- **Conferido:** `teste21/lista_sobrepoe.js` mede todos os pares de peças da linha (nome, artista, marcadores, versões, duração, ações, capa).
  - **Antes:** a 1274 px, 1 sobreposição e 2 marcadores para fora; de 1100 a 900 px, 5–6 sobreposições e 8 para fora.
  - **Depois:** nenhuma de 1440 a 420 px, em WebKit e Chromium.
- **No Mac:** entrou às 16:28 de 10/11 sem reabrir a janela.

## 1.25.0 (12/11/2026): aleatório e repetir no tocador

- **Pedido:** "adicione a função de aleatório e de loop".
- **Tela:** dois botões no tocador da Biblioteca, aleatório à esquerda de "anterior" e repetir à direita de "próxima". Ligados, ficam em limão com um ponto embaixo. Cada clique mostra um aviso curto ("Aleatório ligado", "Repetindo a lista"…).
- **Aleatório:**
  - `B.fila` é a lista como está na tela; `B.seq` é a ordem de tocar.
  - Ligado, `B.seq` = faixa escolhida na frente + o resto embaralhado (Fisher-Yates); cada faixa toca uma vez por rodada.
  - "Tocar" sem faixa escolhida sorteia a primeira.
  - Desligar no meio volta à ordem da lista a partir da faixa atual.
- **Repetir:** cicla `nao` → `fila` → `faixa`.
  - **`fila`:** depois da última volta à primeira, e "anterior" na primeira vai para a última. Com aleatório, cada rodada nova vem embaralhada de novo e não começa pela faixa que acabou de tocar.
  - **`faixa`:** `AUD.loop = true`, sem pausa entre uma volta e outra; "próxima" e "anterior" continuam trocando de faixa.
  - "Próxima" só fica desativada na última faixa quando não está repetindo a lista.
- **Lembrados entre aberturas:** `localStorage` `fs-tocador-modo`.
- **Tocador:** o arranjo de duas linhas (controles e barra embaixo, de ponta a ponta) passou a valer até 1439 px, antes até 1279; a 1280 px os controles não cabiam nas 3 colunas. Entre 861 e 1439 px, a barra de progresso pode encolher até 90 px.
- **Conferido:** `teste21/aleatorio.js`, 20 checagens de comportamento, todas passando em WebKit e Chromium.
  - O tocador foi medido de 1600 a 420 px, sem nada sobreposto ou para fora e com a barra de no mínimo 78 px.
  - Uma rodada no WebKit falhou porque a Biblioteca recarregou no meio do teste (a lista de teste trocou pela real); repetida duas vezes, passou.
- **No Mac:** entrou às 13:35 de 12/11 sem reabrir a janela.

## Velocidade da Máxima (pedido: "diminuir o tempo sem diminuir a qualidade")

Medido no MacBook Air do Eduardo, trecho de 30 s da mixagem de teste (resposta conhecida), e na nuvem para a sobreposição:

| Ajuste | Tempo (30 s) | Voz / instrumental (SDR) | Veredito |
|---|---|---|---|
| 32 bits, sobreposição 4 (o que o arquivo do modelo pede) | 197 s | 18,7 / 21,4 dB | referência |
| 16 bits, sobreposição 4 | 172 s | igual (diferença −71 dB) | o modelo foi treinado em 16 bits (`use_amp`) |
| 16 bits, sobreposição 3 | 155 s | 18,8 / 21,5 dB | igual à 4; numa música inteira, ¼ menos trechos |
| **16 bits, sobreposição 3, compilado (torch.compile no MPS)** | **130 s** (+12 s para compilar) | igual (diferença −74 dB) | **em uso desde a 1.2.0** |
| 16 bits, sobreposição 2 | 92 s | 18,5 / 21,2 dB | 0,2 dB pior: ficou de fora (pode virar opção) |

- Antes: 35 min para 4 min de música (separação real da "07 - trilha", 2054 s para 244 s). Esperado agora: uns 20 min. O MacBook Air não tem ventoinha e perde velocidade quando esquenta.
- Rápida × Máxima na mesma mixagem: 11,7 / 14,0 dB contra 18,7 / 21,4 dB (7 dB, cerca de 5 vezes mais erro na Rápida; voz que sobra no instrumental −13 contra −20 dB).
- Ajuste em `servidor.py` (`AJUSTE_ROFORMER`), passado ao `motor_separacao.py` (`--precisao`, `--sobreposicao`, `--compilar`; na 1.4.0 também `--aparelho auto|cpu` e `--sem-analise`). O manifesto de cada separação guarda o perfil e os tempos; a estimativa da biblioteca usa só as separações com o perfil atual.
- Teste sem botão na tela: `POST /api/teste-velocidade` roda o mesmo trecho com ajustes diferentes e grava em `Downloads/Future Sound/.teste-velocidade`.

## Testes

- Ambiente da sessão (2 núcleos, sem GPU, sem YouTube/Spotify): mistura de teste com resposta conhecida (música CC de Kevin MacLeod + fala de domínio público). A voz é fala, não canto.
- Biblioteca no Chromium em 1440 e 400 px, com servidor de teste no lugar da internet (busca de capa e miniatura): lista, capas carregadas, tocar e trocar de versão mantendo o ponto, criar/arrastar/reordenar/renomear/apagar playlist (ordem gravada no servidor), .zip em MP3, arquivo único com nome bom, Esc fecha janelas, busca, "Separar voz" com estimativa, editar nome, procurar e escolher capa, imagem do computador, voltar à capa automática, MP3 da voz com capa e nome editado (conferido com ffprobe), sem erro de página e sem rolagem lateral.
- Melhorar voz no Chromium em 1440 e 400 px: abas, nota e veredito, Original × Melhorado (ganhos conferidos), controle Fundo a 50% (ganho 0,355 = curva da Adobe), as 4 faixas tocando juntas no mesmo ponto, exportar WAV e MP4 (−16,7 LUFS; HEVC do iPhone com hvc1 e HDR), sem erro de página e sem rolagem lateral. No Mac: áudio de WhatsApp e trecho de 75 s do vídeo do iPhone, tela conferida.
- Mudança de nome da pasta: cópia com playlist, nome corrigido e capa escolhida em ids antigos; depois da migração tudo aponta para a faixa certa.
- Reinício pelo app: 3 seguidos na nuvem e 2 no Mac (1.4.0), uma porta só escutando.
- No Mac: instalação, download do Short (1080p H.264), faixa do Spotify ("Nanda Devi", Ooyy: mesma faixa, M4A com capa), separação Máxima de duas trilhas, biblioteca com as 4 faixas reais e as capas do Spotify, Melhorar voz (acima).

**Erros achados e corrigidos em 21/10:** nível das faixas (o separador reduzia faixa que passava de 1,0; instrumental 7% mais baixo) → corrigido sem baixar a entrada (baixar a entrada derruba o MDX-Net de 11,7 para 3,0 dB); exportação "travada" (era a fila única atrás da separação de 35 min); app caindo ao reiniciar (porta herdada pelo processo novo); mixagens repetidas na lista; menu de seleção de campo mal posicionado no celular. **Em 26/10:** reinício matava o app no Mac; voz "dobrada" na força 50; fundo 3 dB baixo; exportação repetida aparecia duas vezes na lista. **Em 27/10:** voz "robotizada" no Estúdio em gravação muito ruim (modo Natural, acima). **Em 29/10:** música baixada como vídeo não entrava na Biblioteca; WAV de um vídeo apagava o M4A dele baixado antes; download repetido aparecia duas vezes (1.4.2, acima). Na biblioteca, "07 - trilha" virou **New Worlds** (Power-Haus, Berlin Aires), com a capa do Spotify, a pedido do Eduardo. O arquivo tem 4:04 e a faixa no Spotify 2:47.

## Pendências

- **App no Mac (1.6.5):** abre de Aplicativos (conferido em 31/10, 17:22). Falta conferir no uso:
  - Ícone no Dock (o nome no menu já aparece como Future Sound).
  - Colar link (menu Editar), arrastar arquivo, tocar faixa, baixar da Biblioteca (o "Salvar" do Mac).
  - ~~Uma atualização de verdade pela cópia-mestra com o app aberto~~ feita na 1.7.0 (19:05).
  - Ver na tela a 1.7.0 (grade de capas, tocador em cápsula) e se a barra de título da janela fica clara quando o Mac está em modo claro (a página é sempre escura; escurecer a barra exige mexer na casca).
  - A janela não aparece para o controle do computador pelo Claude como "Future Sound" (o dono da janela é o Python do app): para clicar dentro dela, o Claude precisa de outro caminho.

- **Teste lado a lado com o vocalremover.org (passo 5 do REA):** mandar a mistura de teste ao site e comparar. Exige o ok do Eduardo (envia arquivo a site de terceiros). Para a Adobe, o lado a lado foi feito com os resultados que já estavam no Downloads.
- Melhorar voz mais rápido: o Sidon roda na CPU (~1 × a duração em trechos de 10 s). Dá para testar o Sidon no CoreML ou em int8; só vale se a naturalidade (UTMOS) não cair.
- O Eduardo ouvir Natural × Estúdio nos arquivos dele e dizer qual fica de padrão (`VOZ_MODO_PADRAO`, `VOZ_FORCA_NATURAL_PADRAO`, `VOZ_FORCA_PADRAO` em `servidor.py`).
- **Voz mais de estúdio (pedido de 29/10, pausado pelo Eduardo no meio do teste):** medido com UTMOS em trechos de 30 s. Adobe força 50: WhatsApp 3,33, iPhone 2,64. Natural: 3,08–3,12 e 2,26–2,31. Sidon na voz separada: 2,85 e 2,50 (eleições 2,53–2,62). **Sidon direto na mistura original** (sem separar): iPhone 2,72 (passa a Adobe), vídeo da VMF com música 2,88 (contra 2,73), eleições 2,58, WhatsApp 2,84. O DFN3 continua melhor na voz separada quando há música (2,54 contra 2,38). Sem ganho: MossFormer2_SE_48K (ClearerVoice), cascatas DFN3/MossFormer2 → Sidon, cadeia de EQ e compressão (baixa o UTMOS), cruzamento por faixa de frequência, Resemble Enhance (2,31–2,92 e ~6 × o tempo real na nuvem). Próximo passo, se o Eduardo quiser: Estúdio alimentado pela mistura original e o app sugerir o modo pela nota de antes (Estúdio abaixo de ~3,0, Natural acima).
- Sobreposição 2 como opção "mais rápida" da Máxima (0,2 dB pior), se o Eduardo quiser.
- Conferir o tempo real da Máxima numa música inteira com os ajustes novos (esperado ~20 min para 4 min).
- Não testado no Mac ainda: 4 e 6 faixas (Demucs), Instagram e TikTok, playlists grandes do Spotify, vídeo exportado pela aba Melhorar voz aberto no Premiere.
- Painel do Premiere para montar a trilha: pausado a pedido do Eduardo em 26/10 ([[future-sound-trilha-no-premiere]]).

## Relacionadas
- [[future-sound-trilha-no-premiere]]
- [[gox-ferramenta-no-netlify]]
- [[biblioteca-de-referencias-de-video]]
- [[vmf-legendas-plugin-premiere]]
