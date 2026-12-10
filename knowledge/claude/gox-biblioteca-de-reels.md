# GoX · Biblioteca de reels (referências de vídeo de carro)

Criada em 23/09/2026. Página no Claude: https://claude.ai/artifact/QqatgZsDMChnZ3vsc5X684. Segue o padrão visual da [[gox-biblioteca-de-poses]].

## Origem e arquivos
- Duas coleções salvas do @videomakerdofuturo: **Car studio** (46 posts) e **Car 2026** (39). Quatro reels estão nas duas, então são **81 reels únicos** (85 arquivos).
- Os arquivos ficam no Mac, em **Downloads › referencia reels car**.
  - Em 23/09 todos foram trocados pela melhor versão que o Instagram guarda (manifesto DASH), convertida para H.264 com CRF 16.
  - Resoluções: 59 em 1080p, 17 em 1440p, 8 em 720p.
- Baixar coleção salva: usar a API da coleção (`/api/v1/feed/collection/<id>/posts/`, com paginação) na aba logada. Rolar a página perde vídeos. Para a melhor qualidade, usar `video_dash_manifest`.
- A versão local `Biblioteca de reels.html` toca os originais. A versão online usa prévias de 4 s, sem som, em 540p.
- Em 23/09 saiu por engano uma cópia quebrada da página (sem imagens), em https://claude.ai/artifact/GsYoEmP5Cgv3dxdVSoaAYc. Pode ser apagada se o Eduardo pedir.

## Abas
- **Reels**: filtros; prévia ao passar o mouse; ficha com decupagem; botão **Gerar**.
- **Feed**: grade do perfil. Tem reordenar, "Pôr todos", Organizar (Equilibrado, Xadrez, Linhas por cor, Degradê) e Desfazer; o **Gerar** aparece quando o quadro toca. A ordem fica salva no db da página (`feed/principal`).
- **Modelos**: os 12 modelos de conteúdo, com o kit de fotos, os prompts e o JSON.
- **Padrões**: 3 receitas e as contagens.

## Decupagem (23/09)
- 790 planos (ffmpeg, `scene > 0.10`). Mediana de 9 planos por reel, cerca de 1,4 s por plano, 117 BPM. **80% dos cortes caem na batida.**
- A decupagem de cada reel fica em `gerador/decupagem.json`. O campo `movimento` foi lido no olho e **erra câmera lenta**. Para câmera, vale a medição abaixo.

## Câmera medida (23/09, fluxo óptico)
- Script: `gerador/camera/camera.py` (versão completa, com rótulo, fases e frase para o Seedance). `rodar.py` roda em lote no Mac.
  - Precisa de ffmpeg, numpy e OpenCV. A VM do Mac já tem OpenCV 5.
  - Os 81 reels levam uns 4 minutos.
- Medidas por plano em `gerador/camera/medidas/<sc>.json`, e o resumo por modelo em `gerador/camera_por_modelo.json`. O app usa os dois.
- Resultado nos 783 planos:
  - push in 46%, pull out 21%, travelling ou pan 9%, órbita 4%, **travada só 6%**. Movimento combinado em cerca de 20%.
  - Velocidade mediana: push in 4,8%/s, pull out 5,8%/s e lateral 5,2% da largura por segundo.
  - 80% dos planos têm velocidade constante. A duração mediana do plano é 1,34 s.
- **Dos 295 planos que o olho chamou de "estática", só 24 estavam parados**: 128 eram push in e 63 eram pull out.
- Por modelo: M04 (catálogo, estúdio claro) tem 58% de push in, 16% de pull out e 6% de câmera travada, com push e pull a 4,3%/s.
- Limites do método:
  - Em ciclorama liso, o fluxo não separa órbita de travelling, e a decisão sai do frame.
  - "Centro parado" pode ser órbita ou câmera acompanhando um carro que anda.
  - Roll só conta com paralaxe baixa.
- A skill **decupar-referencia-para-prompt** foi proposta em 23/09 com o método, o script compacto e a tradução para o Seedance.

## Os 12 modelos (Mxx)
M01 Revelação no escuro · M02 Revelação com capa · M03 Detalhes no beat, estúdio escuro · M04 Catálogo, estúdio claro · M05 Tom sobre tom · M06 Giro em volta do carro · M07 Um carro para cada momento · M08 Galpão industrial · M09 Rua na hora dourada · M10 Estrada e natureza · M11 Ação e velocidade · M13 Filme de marca.

O modelo entra com o cenário e a luz, e o reel escolhido entra com a estrutura (takes, ângulos, câmera medida).

**Vídeo e frame de referência (decidido em 23/09):**
- Os reels da biblioteca são de outros criadores. O app não sobe esses reels no Seedance nem no Genjutsu do Higgsfield, e não manda o frame deles para trocar o carro.
  - O resultado seria o vídeo ou a imagem de outra pessoa com o carro da GoX, publicado como anúncio.
- **Guia de pose (23/09, 22h40)**: como só texto não acertava o ângulo, o app usa uma guia de pose de cada take.
  - O `gerador/camera/guias.py` (rembg `isnet-general-use`) recorta o carro do frame do reel e joga fora o cenário.
  - O carro vira argila cinza: borrão forte e 5 tons, sem cor, grade, farol, roda ou logo.
  - Fica só o ângulo, a posição e o tamanho do carro no quadro.
  - Sai em `gerador/guias/<sc>_<n>.png`: 660 guias de 790 planos. Os 130 restantes são interior, sem carro ou carro pequeno demais, e caem no texto.
- **Cenário do reel em texto**: `gerador/cenas_en.json` descreve em inglês o cenário e a luz de cada um dos 81 reels, a partir da decupagem. Serve para os quadros e para o vídeo. Não tem os pixels do reel.
- Vídeo de referência só com material da GoX ou autorizado pelo criador.
- Teste B pendente: um vídeo próprio como `reference_videos`. A API pede URL pública ou `file_id` de upload.

## Modelo de imagem (23/09)
- As primeiras imagens do Jeep (pedidos das 19h47 e das 20h10) saíram no **Seedream 5.0 Pro Edit**, em JPEG de 1520×2736 (2K, 9:16).
- O Eduardo achou a **textura da pintura e a proporção da carroceria muito melhores** que as do Nano Banana Pro 4K (PNG de 3072×5504).
- Os erros do Seedream (roda, estética em alguns ângulos) vieram de misturar frente e traseira e de ter poucas vistas do carro.
- **Decisão (22h14): o modelo de imagem volta a ser o Seedream 5.0 Pro Edit**, agora com as correções:
  - só fotos do mesmo lado;
  - o prompt diz o papel de cada foto;
  - mais ângulos (o Seedream aceita até 10 referências).
- API do Seedream 5.0 Pro Edit:
  - `POST /v1/ai/text-to-image/seedream-v5-pro-edit` e `GET …/{task-id}`.
  - `prompt` de até 4096 caracteres.
  - `reference_images` de 1 a 10 imagens, em URL ou base64, com até 10 MB cada.
  - `resolution`: 1.5k ou 2k.
  - `aspect_ratio`: `social_story_9_16`.

## Modo "Gerar pelo modelo" — versão 2026-09-26s (botão principal do Gerar)
- Pedido do Eduardo (26/09): gerar os vídeos a partir de **um prompt por modelo de conteúdo + as fotos do carro**, com **cenário fixo** (o estúdio cinza do RL13, `CENA_PADRAO`). Sem reel de referência.
- `gerador/prompts_modelos.json` (editável, lido a cada pedido): por modelo, `duracao`, `cenario`/`luz` ("base" = estúdio cinza) e até 6 `shots`: `id`, `dur`, `vista` (imagem do giro que ancora o trecho: lado, esq45, g_olho_135, frente, tras, g_alta_45, d_roda_d, d_farol, d_lanterna, interior), `audio`, `texto`.
  - O texto de cada trecho segue a skill seedance-prompting: enquadramento, "the car is parked and completely still", câmera com a velocidade medida (`camera_calibrada` por modelo), "Last frame", "Never".
  - Gerado a partir do `modelos.json` (ordem da edição, durações de corte escaladas para a duração do modelo) e ajustado à mão: M08 P1 é o carro entrando rolando no estúdio; M09/M10 viraram versões de estúdio; M10 P1 é uma descida alta.
  - M07 (dois carros) e M11 (estrada) marcados `manual`.
- Código: `multishot_modelo` (refs = uma imagem do giro por trecho via `VISTA_ALT`, + até 2 internas reais + placa; prompt geral com a ficha), `etapa_video_modelo`, `rodar_modelo` (cena → vídeo), `novo_pedido_modelo`. Rotas `POST /api/modelo` e `GET /api/prompts_modelos`. Tipo de pedido `modelo`, tela reaproveita a da troca.
- Chave nova "apimagnifix" criada em 24/09; o app espera o Eduardo colar (`.magnific_key_antiga` é a velha; revogar).
- **26/09, primeiro vídeo por modelo (M03 + Commander):**
  - v1 em 720p (1,2 Mbps) saiu mole, "horrível" para o Eduardo, e com um **painel de LED** no alto do estúdio que não existe no cenário. Causas: 720p; texto "softbox from above" fez o Seedream desenhar a caixa em 22 das 29 imagens do giro, que entraram como referência.
  - **Estúdio vazio** `gerador/cenario_base.jpg` (Seedream removeu o carro de `cenario_base_src.jpg`, a imagem escolhida pelo Eduardo). Entra como referência de cenário em toda imagem do carro no estúdio e como @Image1 nos vídeos por modelo.
  - Luz do RL13 em `cenas_en.json` e `luz_base`: "fonte fora de quadro; nunca softbox, painel ou retângulo claro no alto" (`NUNCA_LUZ`).
  - As 29 imagens do Commander foram refeitas com isso; `CENA_VISTAS` agora diz quais faces aparecem (dir45 e tras tinham saído errados).
  - **1080p destravado**: falhava com "CreateAsset 400" porque a placa GO-X é 3:1 e o Seedance aceita referências até 2,5:1. `img_b64` acolchoa qualquer imagem além de 2,2:1 num fundo cinza (sips -p). Vídeo por modelo agora sempre pede 1080p e cai para 720p sozinho se falhar.
  - v2 em 1080p (10,6 Mbps): nítido, sem painel. Referências vão em 2048 px; o prompt geral pede "ultra-sharp catalogue footage".
  - A chave nova tinha sido colada 5 vezes no `.magnific_key` (401); corrigido.
  - O Eduardo quer **uma geração só** a partir das imagens do carro (sem take a take) e esse é o modo.
- **26/09, tarde/noite — nitidez do vídeo por modelo (M03 + Commander), "sem upscaler, resolução máxima, prompt ajustado":**
  - O Eduardo achou o v1 (720p) horrível e o v2 (1080p) ainda sem nitidez. Pediu 60 fps e 4K; explicado que o Seedance 2.5 Pro entrega no máximo **1080×1920 a 24 fps** (HEVC 10 bits). O Video Upscaler dá 2160×3840 a 48 fps (teste `saida/20260926-182839-…/4k/`), mas ele **não quer upscaler**: a entrega é o 1080p nativo.
  - Régua de nitidez: variância do Laplaciano no centro do quadro (roda na VM do Mac com OpenCV; scripts em `/tmp` da VM, refazer se precisar). As imagens do giro dão 900–1500; o vídeo, 30–480.
  - **v2** [134, 134, 246, 111, 61, 267] média 145 · **v3** (texto "cinema camera 50 mm f/8", sem "light breathes") [186, 187, 246, 60, 32, 216] média 168 · **v4** [398, 163, 273, 324, 477, 415] **média 342**.
  - **A descoberta:** os takes nítidos são os que têm uma referência com o **mesmo enquadramento** (3/4 frontal e traseira, 250+). O farol (60) tinha como referência um plano médio da frente, não um close; a vista alta (32) pedia "3,5 m, teto e capô no meio" contra uma referência mais baixa, e saiu quase de cima. Regra da skill seedance-prompting confirmada: a imagem pesa mais que o texto; texto e imagem em conflito produzem um meio-termo mole.
  - O que entrou no v4 (gerar.py 2026-09-26s, prompts_modelos.json 2026-09-26g):
    - `qualidade` do prompt geral e linha por take: **"RED V-RAPTOR 8K digital cinema camera, 50 mm cine prime at f/8, ISO 200, 1/500 shutter: tack-sharp, deep depth of field, no motion blur, no soft focus, no haze, no grain, no noise"** (pedido do Eduardo: "usa uma RED digital cinema V-RAPTOR 8K").
    - **`recorte_farol`**: acha a faixa acesa do DRL na imagem `d_farol` (`faixa_clara`: pixels quase brancos e pouco saturados formando uma tira larga e baixa, lida do BMP reduzido com `_bmp_pixels`, sem PIL) e recorta 9:16 com o farol a ~65% do quadro, grade ao lado e para-choque abaixo (`recortar_jpg`). O recorte (`saida/<job>/cena/ref_d_farol.jpg`, nitidez 3000+) entra como a referência exata do take de farol ("@ImageN shows exactly this framing"). Se não achar o DRL, vai a imagem inteira e o registro avisa.
    - Texto da vista alta (M03 P7 e M05 P5) alinhado à `g_alta_45`: "elevated front three-quarter, ~2.5 m up, 80% of the frame, not a top-down view".
  - Conferências do v4: luz estável dentro de cada take (sem piscar); parede sem banding nem blocos; bitrate caiu de 10 para 2,6 Mbps porque o prompt tirou grão/ruído (menos para o codec gravar, não mais compressão).
  - Ainda em aberto: a roda (163) segue com a referência desalinhada (aplicar o mesmo recorte na `d_roda_d`); a vista alta saiu a ~55% da largura; os cortes caem 0,2–0,4 s antes do planejado (2,6/4,6/6,8/8,7/10,8 em vez de 3/5/7/9/11).
  - 60 fps: só por interpolação local (sem IA de upscale), se o Eduardo quiser; não foi feito.
  - Como rodar um pedido sem clicar: na aba do Chrome em `localhost:8787`, `fetch('/api/modelo', {method:'POST', body: JSON.stringify({modelo:'M03', carro_id:'jeep-commander-2022-cinza-grafite', qualidade:'final', etapa:'tudo'})})` e acompanhar em `/api/job/<id>`. A cena é reaproveitada do cache do carro; só o vídeo gasta crédito (~12 min em 1080p).
  - Arquivos: v3 `saida/20260926-195101-M03-…/video/video_1080p_195830_98a6b8.mp4`; **v4 `saida/20260926-201545-M03-…/video/video_1080p_202726_906cdf.mp4`**; folhas `folha_v2_vs_v3.jpg`, `folha_v3_vs_v4.jpg` e recortes 1:1 nas pastas dos pedidos.

## Modo "Trocar carro e cenário" (Genjutsu) — versão 2026-09-24m, botão principal do Gerar
- Pedido do Eduardo (24/09, 00h28): subir um vídeo **vertical** e trocar **só o carro e o cenário**, mantendo takes, cortes, tempos, câmera, luz, **textos e música**. Referência de produto: o Genjutsu do Higgsfield, que roda sobre o Seedance.
  - Só vídeos verticais, tanto na entrada quanto na saída. Horizontal→vertical ficou para testes futuros.
  - Os reels da biblioteca são **autorais do Eduardo**, então podem entrar como vídeo de referência.
- Fluxo (`rodar_troca`):
  1. **Carro no cenário** (`etapa_cena`): cada foto real (45° esq., frente, 45° dir., lado, trás) vira a mesma vista do carro no **cenário padrão** (estúdio cinza do RL13, `CENA_PADRAO = DbT1TCHtpOy`), no Seedream 2K 9:16, com a placa GO-X.
     - Fica guardado em `carros/<id>/cena/<cena>/` e é reaproveitado nos próximos vídeos.
  2. **Vídeo** (`etapa_troca_video`): Seedance 2.5 Pro 720p com `reference_videos=[vídeo]` e `reference_images` = as imagens do carro no cenário (+ até 3 internas). A duração é a do vídeo (4–30 s).
     - Prompt: "Recreate @Video1 exactly, shot for shot…", trocando só o carro e o local.
  3. **Áudio** (`juntar_audio`): a trilha do original volta no vídeo gerado. Usa o ffmpeg se existir; senão, AVFoundation por um script Swift (`JUNTAR_SWIFT`). Fica também o `_sem_audio.mp4`.
- Limites do Seedance 2.5 Pro para vídeo de referência: até 10 vídeos, 2–30 s cada e 30 s no total, MP4/MOV, 24–60 fps, ≤200 MB, 409.600–8.295.044 px, proporção de 0,4 a 2,5.
  - Cada vídeo tem que ser um **link HTTPS público** ou um **file_id `upl_vid_…`**.
  - **A rota de upload não está na documentação pública.** O MCP do Magnific tem `creations_request_upload` / `creations_upload` / `creations_finalize_upload`. `subir_video` testa as rotas prováveis e grava as respostas no registro.
- **Testado em 24/09:** as 12 rotas de upload deram 404. O base64 no `reference_videos` foi recusado: 400 "HTTP video URL not allowed; please use HTTPS".
  - **Decisão do Eduardo: link dele (Dropbox/Drive)**, não hospedagem temporária.
  - O app converte o link de compartilhamento em link direto (Dropbox `dl=1`; Drive `drive.usercontent.google.com/download?id=…&export=download&confirm=t`). Depois confere com `curl -I` se abre o arquivo, e não uma página.
  - O link fica guardado por reel em `saida/links_videos.json`.
- **Giro 360° do carro** (24/09, a pedido do Eduardo: "visão 360 na horizontal e na vertical"). Tudo no estúdio padrão, guardado em `carros/<id>/cena/<cena>/`:
  - 5 vistas a partir das fotos (mesmo ponto de vista de cada foto);
  - 24 geradas:
    - 4 na altura do olho (90, 135, 225, 270), porque 0, 45, 180 e 315 vêm das fotos;
    - 8 baixas, na altura da roda;
    - 4 diagonais de cima;
    - a vista de cima;
    - 7 detalhes: calota, roda dianteira, roda traseira, farol, lanterna, grade e traseira com placa.
  - Para cada take lido, `melhor_imagem` escolhe a vista do giro que bate: o detalhe pela parte; senão o azimute mais próximo e a altura. Vão até 26 imagens.
  - O prompt ganha a lista dos takes com os tempos, cada um com "matches @ImageK".
- **Primeiro vídeo (24/09, 02h05, RL13 + Commander, `saida/20260924-015654-troca-…`):**
  - O Magnific aceitou o link do Drive: arquivo do eduardo.groders, "qualquer pessoa com o link"; o app converte para `drive.usercontent.google.com/download?id=…`.
  - Os 9 takes batem no ângulo, lado e parte. O áudio original foi colocado de volta.
  - Defeitos: marca d'água "SPEC-D by" inventada (a partir da placa SPECDBY do original, com "manter textos") e placa em branco no P4. Os dois foram corrigidos no prompt: o texto do carro original não é legenda, sem marca d'água, e a placa GO-X é pedida por take.
- **Drive dos reels:** pasta "GoX · Reels de referência (link público)" no Drive do eduardo.groders (id `1doN4uM9phBU8TdlCRL9dLldUaLSz_qIX`).
  - O Chrome do Mac tem as duas contas: kimribeiro2035 como u/0 e eduardo como u/1. O upload pelo Chrome em u/1 fica no Drive do Eduardo.
  - A cópia antiga, que ficou com o kimribeiro, pode ser apagada.
- **Estudo do carro** (pedido do Eduardo: "eu que faço o giro/estudo"):
  - `carros/<id>/ficha.txt` tem a descrição exata e as medidas reais. Entra no pedido do vídeo; no giro vai só a linha de proporções.
  - `carros/<id>/estudo.json` diz de que lado a foto "lado" foi tirada (Commander: direito).
- **Proporção:** a lateral baixa esquerda tinha saído curta (2,12 contra 2,51 da foto).
  - Agora as laterais partem da foto de lado (espelhada se for o outro lado), e toda lateral é medida (`razao_lateral`) contra `razoes.json` da foto. Fora de ±8%, gera de novo.
  - Nova g_baixa_90: 2,46.
  - A medida só vale nas laterais puras. Em 3/4 a relação depende demais do ângulo.
- **Rodas do giro:** `d_roda_d` e `d_roda_t` saem recortadas da lateral esquerda. `rodas_na_lateral` acha as rodas pela silhueta: as colunas que tocam o chão. A calota continua pelo texto (macro).
- Rotas novas:
  - `POST /api/subir_video` (corpo cru, grava em `saida/_videos/`);
  - `POST /api/troca` (sc ou video_id + carro + fotos + manter_audio + manter_textos; `etapa`: tudo|sondar);
  - `POST /api/job/<id>/(cena|video|sondar|audio)`.
- Chave atual: o Seedance 2.5 Pro 1080p e o Video Upscaler dão 404 no /api/diag. Só o 720p está liberado.

## Fluxo por quadros — versão 2026-09-24l (continua no botão "Gerar por quadros")
- **Todos os planos com carro entram** (o RL13 tem 9). O multishot aceita até 6 trechos, então `trechos_do_reel` junta os cortes rápidos vizinhos num trecho com cortes secos dentro.
  - O gancho e o fechamento ficam sozinhos. No RL13: P1 | P2 | P3 | P4 | P5–P8 | P9 = 2+2+2+2+4+1 = 13 s.
  - **A duração é a do reel**; o seletor de 10–30 s saiu.
- **Vista rotulada** (`gerador/vistas.json`, por `sc/n`): faces visíveis, lado do carro (esq./dir.), azimute, para onde o nariz aponta, altura, enquadramento, parte, cortes e `camera_en`.
  - Regra: se o nariz aponta para a esquerda do quadro, a lateral visível é a esquerda.
  - Troca o "3/4 traseira" genérico da decupagem. Foi o erro do P2 do RL13: era a lateral na roda traseira, e o gerador fez uma vista de trás.
  - **Os 788 takes estão rotulados** (24/09): 11 agentes olharam as folhas de contato de `gerador/_teste_l/vistas/`, 59 com confiança baixa. O RL13 foi conferido à mão (P7 é a roda TRASEIRA esquerda, P8 é a calota montada).
- **Conferência pela silhueta** (sem numpy, só Python + sips):
  - Magnific `POST /v1/ai/beta/remove-background` (form `image_url`, prévia de 0,25 MP) → máscara;
  - `alinhar()` contra `guias/mascaras.json` (72×128 por take) → recorte 9:16 → o Seedream refaz o recorte em alta.
  - Se o carro saiu virado para o outro lado, espelha com `sips -f horizontal`.
  - Nas vistas retas, a simetria menor que 0,9 faz gerar de novo, reto.
- Placa GO-X em todo quadro que mostra frente ou traseira. Quadros 3 de cada vez.
- Teste de 24/09 (Commander no RL13, `saida/teste_RL13_v2.jpg`):
  - P1–P5 e P9 batem; P2 corrigido; P4 e P6 recortados (64→87% e 68→86%).
  - P6 e P7 ainda mais abertos que o reel.
  - P8 saiu como uma roda solta (o rótulo foi corrigido).
- Hot-reload: desde a k, o `job_rodar` recarrega o `gerar.py` a cada etapa. Ajustes de prompt e lógica não pedem reabrir o app; rotas novas pedem.

## App gerador (Magnific API) — base da versão 2026-09-23j
- Abrir: dois cliques em **Abrir biblioteca GoX** (`.command`) na pasta. Isso sobe o `gerador/gerar.py --app` em `localhost:8787` e abre o Chrome.
  - Abrir uma versão nova fecha a antiga sozinha (`/api/sair`, ou `lsof` na porta 8787).
  - A janela do Terminal fica aberta enquanto gera.
- **A API do Magnific só responde do Mac nativo.** A nuvem e a VM ficam bloqueadas.
- `GET /api/diag` no app lista o que a chave tem liberado. Só faz consultas, sem gastar crédito.
- Formulário do Gerar:
  - Fotos reais: frente e trás (obrigatórias), lado, 45° esquerda, 45° direita, internas (várias) e outras (várias).
  - Campos: nome, marca, modelo, ano, cor e versão/detalhes. O texto da versão vai para o prompt em português, entre aspas.
  - Também escolhe a duração (10–30 s) e a qualidade.
  - Rota `POST /api/gerar_direto`. As fotos ficam em `gerador/carros/<carro>/real/`.
- **Etapa 1 · Quadros** (`quadro_specs` e `etapa_quadros`, desde as 22h14; versão j às 22h55):
  - Com guia: a Image 1 é a guia de argila do take. O prompt manda trocar a argila pelo carro das fotos, mantendo ângulo, posição, tamanho e perspectiva. Forma e detalhe vêm só das fotos.
  - O cenário e a luz vêm do reel (`cenas_en.json`), não mais do modelo.
  - Um quadro por take do reel (`plano_do_reel`, no máximo 6), gerado no Seedream 5.0 Pro Edit em 2K, 9:16.
  - Cada quadro leva a vista, a altura, a distância, a lente e o enquadramento do take:
    - geral: 35 mm, ~10 m, carro a 45% da largura;
    - conjunto: 50 mm, ~7 m, 80%;
    - médio: 70 mm, ~3 m;
    - close: 85 mm, ~1,5 m;
    - macro: 100 mm, ~40 cm.
  - O prompt também pede "true proportions, no wide-angle distortion".
  - Fotos por vista: 3/4 frontal usa 45°, frente e lado; traseira usa trás e lado; lateral usa lado e as 45°; interior usa as internas. Nos closes entram também as "outras".
  - A placa GO-X entra só quando a frente ou a traseira aparecem.
  - Os arquivos ficam em `saida/<pedido>/quadros/Q<n>.jpg`. O **Refazer** refaz um quadro só.
- **Etapa 2 · Vídeo**: Seedance 2.5 Pro em `multishot`.
  - Com quadros, as `reference_images` são os quadros, e cada take começa "exactly on the framing of @ImageN".
  - A câmera de cada take é a medida no reel, recalculada para a duração gerada.
  - O botão **Vídeo sem quadros** (`sem_quadros`) é o teste A/B: gera direto das fotos reais, com a placa.
  - Detalhes da API:
    - Criar: `POST /v1/ai/video/seedance-2-5-pro-{480p|720p|1080p}`. Consultar: `GET …-{res}/{task-id}` (**a resolução vai no caminho**).
    - `multishot`: até 6 takes, de 1 a 12 s cada, somando o total (4–30 s). O `prompt` geral continua obrigatório.
    - `reference_images`: até 30.
    - As imagens vão em base64 de até 1600 px, nunca por link. Por link, a PNG 4K de 17 MB deu `DownloadFailed`.
- **Etapa 3 · 4K** opcional: Video Upscaler (`POST /v1/ai/video-upscaler`, consulta em `/v1/ai/video-upscaler/{task-id}`).
  - Aceita `video` (URL), `resolution` (720p, 1k, 2k ou 4k), `creativity`, `sharpen`, `smart_grain`, `flavor` e `fps_boost`. **Não tem `output_format`.**
  - Precisa ser feito em até 24 h, porque é o prazo de validade do link.
- **Robustez**:
  - O número da tarefa fica salvo (`estado.video_tarefa`), e clicar de novo retoma sem cobrar.
  - Se o app fechar no meio, o pedido volta como erro com a instrução de clicar de novo.
  - Com mais de uma versão do vídeo, **Usar esta** escolhe a principal.
- **Erro 404 de 23/09**: o app consultava `/seedance-2-5-pro/{id}`, sem a resolução.
  - As duas tentativas do pedido 205125 podem ter sido cobradas.
  - O fluxo antigo procura essas tarefas "órfãs" e baixa sem custo (`saida/.tarefas_video.json`).
- Placa GO-X oficial (`PLACA_GOX.png`): preta, borda prata, letras brancas.

## Fluxo antigo (placas por vista antes do vídeo) — fora do botão
- Gerava as "placas" por vista fixa do modelo, primeiro no Seedream e depois no Nano Banana Pro 4K.
- Saiu porque a 3/4 frontal do Commander virou um Compass, com as rodas trocadas. O upload antigo só tinha frente e trás retas, e a mesma foto era gravada como F1 e F4.
- O código continua lá para os pedidos antigos.

## Pendências
- Trocar a chave da API (ela apareceu num print) e apagar `gerador/.magnific_key`.
- **Aprovação do M03 v4** pelo Eduardo; depois rodar M01, M02, M04, M05, M06, M08, M09 e M10 com o Commander (uns 12 min cada, em sequência, pela rota `/api/modelo`).
- Recorte automático também para a roda (`d_roda_d`, a silhueta já dá a posição) e para a lanterna; a vista alta mais perto (80%).
- Cortes 0,2–0,4 s adiantados no Seedance: se incomodar, dar 0,3 s a mais ao primeiro take.
- Primeiro teste real com o Jeep Commander 2022 (as fotos estão na pasta `jeep` do Mac). Depois:
  - conferir os quadros: roda, grade, proporção, placa e distorção;
  - comparar o vídeo com quadros e o vídeo sem quadros;
  - medir a câmera do vídeo com `camera.py` e comparar com o reel.
- Se o fundo das fotos vazar: recortar o carro antes de mandar.
- Se o Eduardo quiser o cenário de cada reel (hoje vem do modelo): traduzir o cenário e a luz da decupagem de cada reel.
- Link público do RL13 (Dropbox/Drive) para o primeiro vídeo de troca.
- Tela para conferir e corrigir a leitura de cada take antes de gerar. Folha de conferência original × novo depois de gerar.
- Fase 2 (depois do primeiro conteúdo): camadas de informação e marca. Ver `gox-finalizacao-do-video.md`.
- P6/P7/P8 do RL13: closes mais fechados.
