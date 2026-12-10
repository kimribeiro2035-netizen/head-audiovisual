---
tags: [futurecut, versoes, easter-egg, ganchos, streamer, youtube, robo, recuperar-lance, jetski, opencv, atualizacao, contas]
criado: 2026-11-18
atualizado: 2026-11-18
fonte: claude-project-vmf
---
# FutureCut 0.7.3 a 0.7.7 (18/11/2026, 17:20–18:55)

> Continua [[futurecut]] (que vai até a 0.7.2). Robôs: [[futurecut-robo-youtube]], [[futurecut-conectar-tiktok]]. Contas: [[futurecut-conectar-instagram-youtube]].

## O que mudou
- **0.7.3** (pedidos: títulos no estilo "BISTECONE TA ROUBANDO ATE MENDIGO NO GTA 6 KKK"; "o Gameplayrj é o Davy Jones"; "easter eggs são bons assuntos"): ganchos v2 (`GANCHO_VERSAO = 2`, modelo "TÁ …NDO", KKK só quando é engraçado, os antigos são refeitos antes de postar); nome do **streamer** no projeto (campo na tela; o canal fica só no crédito e nas hashtags); gatilho de **easter egg** pelo chat (3 pessoas em 20 s, nota 92); comandos `!` do chat não contam; faixa do gancho em 2 linhas equilibradas; contador "N cortados · M postados" em Postagens.
- **0.7.4**: robô do YouTube encaixado no app (2 canais, nunca para a fila; sem vaga ou sem conta = "pulado").
- **0.7.5**: **"Cortar essa hora"** na live (HH:MM[:SS]) e **lance perdido recuperado pela gravação da plataforma** (Kick: vídeo da live; Twitch: VOD; YouTube: DVR com os cookies do robô). Vigia a cada 2 min: até 3 tentativas, 15 min entre elas, maior nota primeiro. Instagram com várias contas na volta do login (`preferido`, "Usar @x"). Login do YouTube sem a porta de controle (o Google barrava) + vigia do arquivo de cookies.
- **0.7.6**: lance de antes da gravação (o jetski da Lucia às 17:24, live gravada desde 18:10) vai para um tempo próprio (100000 s + hora do dia); botão "Buscar na gravação da live" no cartão de erro.
- **0.7.7** (gravada na cópia-mestra às 18:48–18:55, **ainda não entrou**, ver abaixo):
  - `pessoas.py`: uma passada por vez na rede do NanoDet. Duas lives montando juntas usavam a mesma rede do `cv2.dnn` e o OpenCV 5.0 dava `buf.shape() == m.shape()` / `inpShape_i.dims == inpDims` ("enquadramento do jogo falhou", o corte saía sem seguir o personagem). Reproduzido na nuvem com 4 linhas de execução; com a trava, 0 erros.
  - Robô do TikTok guarda a etapa (`abrindo` → `subindo` → `publicando`); caiu **antes de mandar o vídeo** = o corte volta para a fila e tenta em 2 min (`RoboCaiu`); 2 quedas seguidas = pausa de 30 min. Botão **"Voltar para a fila"** nos cortes com erro (`POST /api/postagens/<id>/voltar`).
  - Lance recuperado que já tinha tempo negativo (o jetski, corte 2 do projeto `20261118-181037-6f1e`) vai para o tempo próprio também no "tentar de novo" (falhava com `-t value must be non-negative`).
  - `/api/tarefas` mostra post saindo e login dos robôs como tarefa rodando: **a atualização espera** (o `desligar` do gerente mata o grupo de processos do servidor, robô e janela de login juntos).
  - Login do YouTube espera 1 h (era 15 min); ao acabar o tempo com a janela aberta, "Se já entrou, clique em Já entrei".

## Erros meus (Claude)
- **O post das 18:12 caiu por causa da atualização 0.7.5** (gravada às 18:12:22 bem quando o robô começava; "Connection closed while reading from the driver" às 18:12:23). Nada foi postado. Eu conferia só `robo.fase`, mas antes dela há ~1 min de preparo do vídeo de post (`_post.mp4`), quando a fase ainda é "parado". Corrigido na 0.7.7 (a atualização espera).
- 0.7.6 subiu às 18:26 sem esse problema; o jetski falhou de novo às ~18:33 (tempo negativo, corrigido na 0.7.7).

## A 0.7.7 não entrou sozinha
Até 18:55 o app seguia na 0.7.6 (pid 67767) sem nada no `.registro.log` depois de 18:26:33, com nenhuma tarefa segurando. Suspeita: o vigia do gerente travou numa chamada à janela (o Eduardo disse que a ferramenta está travando muito). Pedido ao Eduardo: fechar o FutureCut (Cmd+Q ou Forçar Encerrar) e abrir de novo; as lives voltam sozinhas. Depois: voltar para a fila o corte 96 do alanzoka ("TÁ FALHADO NA MISSÃO", erro das 18:12) e conferir o jetski (o vigia tenta sozinho).

## Contas (18:25: "tem conta de TikTok, YouTube e Instagram pra conectar")
- TikTok: @futuregamesbr_ posta pelo robô (18:44 ok). @videomakerdofuturo (Kim) precisa do robô com várias contas.
- YouTube: @futurecutclub e @VMFUTURE; janela de login aberta às 18:31, acabou às 18:46 sem login.
- Instagram: @futuregamesbr_ não conectado.
- Perguntado ao Eduardo: confirmar os @; contas da mesma rede com cortes diferentes (recomendado) ou iguais; GTA na @videomakerdofuturo; Instagram por robô, Upload-Post ou API da Meta.

## Instagram por robô: o que foi dito
- Faço no molde do TikTok (Chrome próprio, login com as mãos, para e espera na verificação). Não faço disfarce contra a detecção (stealth, captcha resolvido sozinho), que é como os projetos do GitHub "passam" (tiktokautouploader, social-auto-upload).
- O robô não tira limite: toda rede limita por conta; robô de 30 em 30 min no Instagram tende a levar "ação bloqueada" (começar com 1 post a cada 1–2 h).
- Sem robô: **Upload-Post** (o FutureCut já aceita a chave): Basic US$ 24/mês (US$ 16 no anual), 5 perfis (1 TikTok + 1 Instagram + 1 YouTube cada), envios ilimitados; teto por conta 15/dia TikTok, 50 Instagram, 10 YouTube (preços vistos em 18/11, página de 30/10/2026). Postiz é o código aberto, mas cada rede tem que aprovar o app.
- Hoje o FutureCut usa **um** perfil do Upload-Post; várias contas por rede precisam de mudança.

## Pendências desta parte
- Eduardo reabrir o app (0.7.7) e entrar no YouTube pelo botão de Postagens.
- Robô do TikTok com várias contas e destino por conta; robô do Instagram se ele escolher.
- Desempenho: a janela trava com 6–7 lives (lista de Postagens com ~200 itens redesenhada, sondagens). O Eduardo pediu otimizar depois.
- Juntar este documento em [[futurecut]].
