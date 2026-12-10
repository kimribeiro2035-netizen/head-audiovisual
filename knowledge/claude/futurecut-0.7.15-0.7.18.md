---
tags: [futurecut, robo, tiktok, instagram, youtube, fila, relatorio, versoes]
criado: 2026-11-18
atualizado: 2026-11-18
fonte: claude-project-vmf
---
# FutureCut 0.7.15 a 0.7.18 (18/11/2026, 22:30–23:35)

> Continua [[futurecut-0.7.10-0.7.14]]. Pedidos do Eduardo: "que aconteceu que tu não iniciou os posts no Instagram ainda, tu tentou e descartou… Me manda um relatório dos posts… tá diminuindo a quantidade de postados… essa curadoria aí de quantidade de postados e de clipes feitos, tá errado esse gerenciamento" (22:30); "no Instagram tu vai usar aquela capa que tá lá, que eu coloquei na ferramenta. Todos os posts do Instagram têm que ser a mesma capa, só muda o título" (22:39).

## Estado às 23:35
- **TikTok:** @futuregamesbr_ e @videomakerdofuturo alternando (um post a cada 15 min no total).
- **YouTube:** @VMFUTURE (1 Short a cada 2 h por canal, até 3 por dia). @futurecutclub segue sem conectar.
- **Instagram:** @futuregamesbr_ **ligado às 22:46** (1 Reel a cada 90 min, no máximo 10 por dia), com a capa do Eduardo (arte do GTA 6 da ferramenta + título do corte). Teste sem publicar das 22:45: capa em "Foto da capa" e legenda inteira (194/2.200). **1º Reel às 23:32** ("DAVY JONES TÁ DE OLHO NA BOLSA DO GTA 6", junto do TikTok das 23:31), conferido na aba Reels do perfil: capa da arte do GTA 6 com o título. O robô não guarda o link do Reel.
- **Hoje até 23:35:** 14 posts (TikTok 12: @futuregamesbr_ 10, @videomakerdofuturo 2; YouTube @VMFUTURE 1; Instagram 1). O TikTok está levando 4 a 5 min por post (23:10→23:14, 23:26→23:31). As lives geram ~150 cortes/h e as contas postam ~5/h: a fila escolhe sempre o de nota maior descontando a idade.

## Relatório mandado ao Eduardo (22:49)
- Por que o Instagram não tinha saído: deixei desligado até um teste completo passar sem publicar. Cada teste pegou um problema: botão de criar virou "Postar" (0.7.13); o Esc que fechava a sugestão de hashtag abria "Descartar post?" (era o "tentou e descartou", 0.7.14); legenda cortada em 118 de 194 caracteres (0.7.16).
- O que não saiu: 18:12 TikTok (atualização minha no meio do post); 20:52 e 21:14 YouTube (envio do vídeo, corrigido na 0.7.10); 21:43 TikTok @videomakerdofuturo (aviso de boas-vindas da conta nova, 0.7.12); 22:15 e 22:23 TikTok (site não abriu: `net::ERR_TIMED_OUT`), 2ª falha seguida → pausa de 30 min até 22:54; 19:13 a 20:51 nada saiu e não ficou anotado o motivo; 10 rascunhos do modo antigo (14:53–15:51) na caixa de entrada do app do TikTok.
- Contador: caía porque a tela contava só os 200 cortes mais novos (0.7.15).

## O que cada versão fez
- **0.7.15** (22:32): `contagem()` na fila inteira (cortados hoje, postados hoje, por rede e conta, na fila) e `GET /api/postagens/relatorio?desde=`.
- **0.7.16** (22:43): Instagram com a capa do Eduardo em todo Reel: `servidor._fazer_capa(item)` (fundo `POST.arquivo_capa()` + título com `compor_capa`) → `robo_instagram._por_capa` (input de imagem do diálogo ou "Selecionar do computador" em "Foto da capa"); sem achar onde pôr a capa, para com foto (`capa_ig_*.png`) em vez de postar sem ela. Legenda: até 3 tentativas, confere o começo de cada linha e redigita.
- **0.7.17** (23:00):
  - **Pausa do TikTok segura só o TikTok.** Antes, `pausa_ate` (robô falhou, verificação, deslogado, rascunhos, limite do dia) parava a fila inteira, e um TikTok que falhava num corte (`return`) deixava o Instagram e o YouTube desse corte para trás. Agora, com a pausa, `_vez_da_automatica` manda o corte só para as redes na vez delas (`_rede_na_vez`: Instagram `pode_postar_agora`, YouTube `vaga` em algum canal), sem mexer no ritmo do TikTok; a falha do TikTok faz `continue`. Erro no Instagram ou no YouTube espera 20 min antes de tentar de novo (`_nao_antes`).
  - **Tudo que para fica anotado** em `postagens.json` → `eventos` (até 400): `pausa` (rede, conta, motivo, início, fim, detalhe com o erro), `falha` (o robô caiu antes de mandar o vídeo e o corte voltou para a fila) e `mac_parado` (sinal de vida a cada minuto em `postagens_tique.json`; buraco de mais de 5 min = Mac dormindo ou app fechado). A pausa estendida não duplica; `robo_conectado` fecha a pausa aberta.
  - **Contagem:** `postados_hoje` = publicações (um corte no TikTok e no Instagram conta 2), `cortes_postados`, `por_rede` (total) e `por_conta`. Post do robô de antes da 0.7.8 sem conta conta para a conta principal (era a única).
  - **Relatório:** cada linha com `tipo` (postado, rascunho, ritmo, falha); "pulado" pelo ritmo do Instagram/YouTube não é falha.
  - **Tela Postagens:** cartão "Hoje" no topo (posts por rede e conta, "Posts de hoje", "Não saiu", "Fila parada"), atualiza a cada 30 s. Topo do app: "X cortados · Y posts", balão com cada rede e conta. Conferido em 1280 e 400 px sem rolagem lateral.
  - Teste: `/tmp/teste_0717.py` (pausa só do TikTok, Instagram/YouTube seguem, eventos, Mac parado, contagem); `teste_079`, `teste_079b`, `teste_reserva`, `teste_post_yt`, `teste_up`, `teste_contagem` passando.
- **0.7.18** (23:15): o post das 23:10 escolheu um corte **sem o Instagram nos destinos**. Causa: `destinos_auto()` só põe as redes conectadas *e ligadas*, e o robô do Instagram ficou desligado das 21:58 às 22:46 (esperando o teste passar): os cortes que entraram nesse meio tempo nasceram sem o Instagram, e ligar o robô não mexia neles. Agora ligar o robô de qualquer rede (`/api/instagram/robo/ligar`, `/api/robo/ligar`, `/api/youtube/ligar`) chama `incluir_na_fila(rede)`, e ao abrir o app `iniciar()` inclui na fila todas as redes de `destinos_auto()`. Depois da 0.7.18: 0 cortes da fila sem o Instagram. Teste: `/tmp/teste_0718.py`.

## Arquivos na cópia-mestra (md5)
- 0.7.18: `postar.py` 401379d98c827f107839014fe8a8f408, `servidor.py` 47f4b3a2e8c12ce95e4650387efee001, `Info.plist` e6d2b7c3bbb5828235fb13032e365bc6, `VERSAO` c96c6985bec37cf78dd4e1cedec8698c.
- 0.7.17: `web/index.html` afefad463d195406e2d1eeb0d3cf3aea (postar/servidor da 0.7.17: b6f14c5c…, 76b05b4f…).
- 0.7.16: `robo_instagram.py` 95d2be6b032e30187a373a01c84527f4.

## Pendente
- @futurecutclub: o Eduardo contar o que o Google mostrou; abrir a janela de adicionar conta quando ele estiver pronto.
- "Cortes em alta" (refazer o que está viral, não só GTA): esperando o Eduardo dizer o que quer de "react". Às ~23:00 a curadoria diária (outro chat) gravou [[futurecut-cortes-em-alta]] com `intencao.py` e `aprendizado.py` já no Mac e uma "missão para o chat do FutureCut" (cortar por intenção, aba "Cortes em alta" com "Replicar momento"). Perguntado ao Eduardo às 23:35 se é para integrar; não começado. Fontes conferidas: clipes da Twitch (GQL `game.clips`, `LAST_DAY`, `VIEWS_DESC`, `languages:[PT]`) e da Kick (`/api/v2/clips`, por categoria e por canal). Vídeo editado de outros clipadores só como sinal de tendência, nunca baixado e repostado.
- Tela travando: `/api/postagens` volta 200 itens a cada 4 s e a tela de Postagens redesenha inteira quando muda.
- Arquivos temporários vazios (`*_07xx.py`, `VERSAO_07xx`) na pasta do app: apagar quando o Eduardo liberar.
