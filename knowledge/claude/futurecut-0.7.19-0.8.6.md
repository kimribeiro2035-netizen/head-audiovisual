---
tags: [futurecut, escuta-continua, crivo, painel, caderno, robo, tiktok, instagram, youtube, versoes]
criado: 2026-11-23
atualizado: 2026-11-23
fonte: claude-project-vmf
---
# FutureCut 0.7.19 a 0.8.6 (19/11 e 23/11/2026)

> Continua [[futurecut-0.7.15-0.7.18]]. Missão de 19/11 em [[futurecut-missao-2026-11-19]]. Em 23/11 o Eduardo voltou depois de 3 dias sem clipar: "pode apagar tudo que tem de memória aí dele… vamos iniciar o novo fluxo de clipagem, com tudo que aconteceu nesses últimos dias, para aprender".

## O que o Eduardo pediu em 23/11 (e o que virou regra)
- **Corte pelo que se fala na live, não pelo chat** (13:32): "ele está se baseando no chat e não no que deveria ter aprendido: ler o que está sendo falado na live, entender o comportamento do streamer, identificar momentos de cortes virais". → escuta contínua (0.8.3).
- **Critério** (13:15): "tá cortando muito no ponto cego, sem critério". → crivo (0.8.1).
- **Enquadramento de jogo** (13:05): "não existe esse automático total. O automático é: se é gameplay, é câmera e game. Podcast pode ter automático". → Cam + jogo fixo (0.8.1).
- **Caderno fora da tela** (13:04): o aprendizado fica por dentro (lado do Claude/curadoria), não no layout. → 0.8.1.
- **Painel organizado** (13:31–13:33): separar o que está sendo cortado/montado/legendado dos prontos; tela de Postagens "poluída". → 0.8.4.
- **Lives:** só ligar uma live quando ele pedir (eu liguei alanzoka e DavyJones às 12:57 para começar o fluxo; ele entendeu e seguiu).

## Versões
- **0.7.19** (19/11): conta "com cuidado" no TikTok (@videomakerdofuturo): `papel` cuidado/livre, `validar`/`desvalidar`, até 3 por dia, 4 h entre posts; IG ritmo 5–500; YouTube limite ≤200, intervalo ≥5.
- **0.8.0** (19/11): caderno (`caderno.py`) com a lição da curadoria (`curadoria/aprendizado.json`), arcos de intenção no lance, nota de chance, título que promete a intenção, um robô por rede em paralelo, faixa do título sem cobrir a legenda, zerar a pedido.
- **0.8.1** (23/11 13:35):
  - **Crivo** (`caderno.crivo`): fica de fora conversa de bastidor (`bastidor()`: agradecimento de sub/doação, aviso da live, pedido de presente, som; 2 marcas a até 12 palavras, ≥35% da fala), papo sobre outro jogo, quase sem fala, sem arco ("só pico de chat"), arco fraco (sem payoff/reação). Um corte por momento (`_repetido`, sobreposição ≥40%). Extras passam pelo mesmo crivo. "Fazer mesmo assim" (`forcado`) e Clipar agora passam sempre.
  - **Título** (`ganchos.apoiado`): verbo de acontecimento só se a fala tem ("MORREU DO NADA" saiu num corte em que ele matou um tigre); nada de "OBRIGADO…".
  - **Enquadramento:** `layout_do` trata Automático de jogo (`gta`, `game`) como Cam + jogo; Cam + jogo com facecam conhecida é fixo (câmera em cima, jogo inteiro no centro embaixo, sem o recorte que seguia o personagem e virava borrão no DavyJones). `M.com_lembrada`: a caixa lembrada do canal só vale se o rosto achado agora está dentro dela (a do alanzoka era antiga: ele mudou a cam de lugar; caixa certa em 23/11: `[0.7734, 0.4491, 0.2188, 0.2491]`, lembrada no canal). A montagem não troca mais o layout escolhido por "auto".
  - Caderno saiu da tela; `AUTO_VALIDAR = False` (a @videomakerdofuturo só recebe o que o Eduardo validar); robô com a janela na mão da pessoa (`entrando`, `janela`, `conferindo`, `instalando`) não posta; erro numa rede não segura as outras; IG deslogado detectado (campo de senha na home) e o corte espera; rede que volta pega os cortes das últimas 24 h.
- **0.8.2** (13:37): `POST /api/postagens/<iid>/pular` (tira da fila sem apagar o histórico; o que saiu continua contando).
- **0.8.3** (13:49): **escuta contínua** (`motor_live._escuta`): transcreve a live inteira em pedaços de 30 s (4 s de sobra), procura os arcos na fala do streamer (`caderno.do_streamer`: palavra com confiança <0,5 é diálogo do jogo; `jeito_de_streamer`: gíria/interjeição, o diálogo traduzido pelo Whisper é formal), corta quando o momento fecha. Chat só reforça (+0 a 10 na nota; aceita arco fraco se o chat confirmou forte). Com a escuta em dia (≤120 s), pico de chat sozinho não vira corte. **Portão:** só vai sozinho para a fila o corte de live com `crivo: ok` (cortes de antes do crivo que terminam de montar depois de reabrir não saem).
- **0.8.4** (13:59): **Painel** (`GET /api/painel`, tela inicial): totais, lives gravando com o que está ouvindo, em produção (lista curta), prontos (grade), ficaram de fora (fechado, com motivo). Projeto mostra só prontos; Postagens: próximo post, análise, fila; "Postados e falhas" e "Contas, robôs e ajustes" fechados.
- **0.8.5** (14:08): a escuta usa o mesmo modelo dos cortes (turbo; o small não foi mais rápido: o turbo tem decodificador de 4 camadas) e reaproveita a fala; sem 2ª tentativa de temperatura; **IA de título desligada com live sendo ouvida** (ela disputava o chip: a escuta ficou 170 s atrás). Depois: 7–28 s atrás, ouvindo 3,6–5× o tempo real com 2 lives. Painel sem os cortes de antes do crivo; live parada sai da lista.
- **0.8.6** (14:13): propaganda lida na live entra no bastidor (semana de Black Friday: "exclamação cabum no chat", "preços baixos", oferta, frete…); palavra que o Whisper ouviu com confiança <0,55 não vai para o título ("RUBRAR"); lives paradas/encerradas escondidas ao abrir.

## Medidas
- Teste da escuta na fala dos 10 vídeos que viralizaram na curadoria de 18/11: achou o momento em **8 de 10**. Na fala real de 23/11 (trechos): alanzoka 1 corte em ~25 min; DavyJones 0 (bastidor e fala fraca).
- Antes do crivo (0.8.0, 12:57–13:35): 32 lances, 4 passariam no crivo.
- Transcrição por corte no Mac antes da escuta: 25–73 s para ~84 s de áudio (com montagem e IA disputando).

## Incidentes (e o que mudou)
- **13:04**: corte do alanzoka com enquadramento errado foi sozinho para a @videomakerdofuturo (validação automática pela nota de chance). → `AUTO_VALIDAR = False`. Recomendado ao Eduardo apagar o post.
- **13:40–13:48**: 14 cortes de antes do crivo saíram no TikTok de teste: ao reabrir, o app terminou de montar os cortes que estavam no meio do caminho e jogou na fila. Lista mandada ao Eduardo. → portão `crivo: ok`.
- **Instagram @futuregamesbr_ suspenso** (o robô caiu em `/accounts/suspended/`; "Você enviou uma apelação em 23 de novembro… se não seguir os Padrões, desabilitada permanentemente"). Robô do Instagram desligado às 14:14 até a apelação sair.
- **YouTube @VMFUTURE (Beats of Future)**: "Confirme sua identidade" no meio do envio (13:41 e 13:56). Canal desligado; o Eduardo confirma na janela do robô. @futurecutclub (future Cut) conectado em 23/11 e postando.

## Estado às 14:15
- Lives: alanzoka (Twitch) e DavyJones (Kick), escuta em dia. Postagem automática ligada: TikTok @futuregamesbr_ e YouTube @futurecutclub. Instagram desligado (suspensão), @VMFUTURE desligado (identidade), @videomakerdofuturo só com validação manual.

## Arquivos na cópia-mestra (0.8.6, md5)
`servidor.py` 5d4aaaaa5828f39d7597c5e0b89adce0 · `caderno.py` 61ad6c74782cd68f234783fca59f90d9 · `ganchos.py` d609db25c0a2823289fe12e647a248bd · `motor_live.py` 759a6d8b1614718e3378113c62b0c699 · `motor_corte.py` 389f593e45f18b5f5444b993dd490cb2 · `postar.py` 807d8bc8f77af4cf79a082a95b5ff129 · `robo_instagram.py` c8013836b27ae2df7cf51a13afce22af · `web/index.html` 712421afb087da4bca35d490b4c7461c · `Info.plist` 710c3db65f80e6d7a611ed6bf944ef9c.

## Pendente
- Título: ainda fraco em alguns cortes (regra a partir da fala); medir com os próximos cortes.
- Acompanhar o que a escuta decide (`ao_vivo.escuta.ultimos`) e afinar o crivo com casos reais.
- "Cortes em alta" com "Replicar momento" e conteúdo além de cortes (curiosidades, notícias): não começado.
- Arquivos temporários vazios (`*_07xx`, `*_08x`) na pasta do app e quadros de teste em `Downloads/FutureCut/.robo/`: apagar quando o Eduardo liberar.
