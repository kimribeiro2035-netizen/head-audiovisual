---
tags: [futurecut, robo, tiktok, instagram, youtube, fila, desempenho, versoes]
criado: 2026-11-18
atualizado: 2026-11-18
fonte: claude-project-vmf
---
# FutureCut 0.7.10 a 0.7.14 (18/11/2026, 21:00–22:10)

> Continua [[futurecut-0.7.8-0.7.9-contas]]. Pedidos do Eduardo: conectar o @futurecutclub (20:55), "cortes em alta" para refazer o que está viral (20:58–20:59, ver abaixo), o QR do TikTok da 2ª conta venceu (21:36), "tem vários cortes que estão recortando e transcrevendo… pararam e não voltaram… corrigir no código" (21:40).

## Estado às 22:10
- **TikTok:** @futuregamesbr_ e **@videomakerdofuturo** postando pelo robô, alternando (cada corte numa conta só; com as duas, um post a cada 15 min no total). 1º post da @videomakerdofuturo às 21:59.
- **YouTube:** @VMFUTURE postando (1º Short às 21:44, depois da correção do envio). O **@futurecutclub** não entrou: a 2ª conta Google não ficou na janela do robô (às 21:03 o robô só achou o @VMFUTURE). Falta o Eduardo contar o que o Google mostrou.
- **Instagram:** @futuregamesbr_ conectado no robô, **desligado** até instalar a 0.7.14. O teste sem publicar da 0.7.13 chegou na tela "Novo reel" com o vídeo em 9:16 e a legenda (194 caracteres), mas abriu "Descartar post?" por causa de um Escape que o robô apertava no fim da legenda.
- **0.7.14 pronta e não instalada** (o Mac caiu da ponte às ~22:08): `outputs/fc0714/robo_instagram_0714.py` md5 995ab191006f1b0e36902a5670039878, `Info_0714.plist` 5e7c993f3106b958c854f6c428e515e0, `VERSAO_0714` 436ffb57cb8d254ddf4c0c858ee0a4f6. Depois de instalar: "Testar sem publicar" de novo e, se passar, ligar o Instagram.

## O que cada versão fez
- **0.7.10** (21:39): YouTube manda o vídeo sempre pelo próprio Chrome (`DOM.setFileInputFiles`), porque pelo `connect_over_cdp` o Playwright recusava mais de 50 MB e estourava o tempo abaixo disso (posts das 20:52 e 21:14 falharam). Conferir de novo uma conta já conectada não solta post fora da hora (`robo_conectado(zerar=False)`). Login do TikTok que acaba o tempo com a janela aberta volta para "parado" (antes ficava "entrando" e segurava a atualização). Janela de login segura a atualização por no máximo 30 min. Instagram procura o botão de criar por nome em qualquer ícone e anota os nomes da tela quando erra.
- **0.7.11** (21:50): **fila do Mac inteiro** (antes cada live tinha a sua). Medido: ~450 cortes esperando (≈340 "Recortando e transcrevendo", ≈110 "Montando"); as 7 lives criavam ~150 cortes por hora e o Mac terminava ~40; mediana de espera da fala 100 s (p90 923 s), fala 171 s, montagem 231 s (p90 554 s) com até 7 montagens juntas. Agora: `motor_live.FALA` (1 por vez) e `MONTAGEM` (2 por vez, `FC_MONTAGENS`), maior nota primeiro e **quem espera sobe 10 pontos por hora**; com mais de 30 esperando a fala, lance automático abaixo de nota 70 não vira corte (mais de 80 esperando: abaixo de 80); "Clipar agora", pedido do chat, easter egg e "Cortar essa hora" sempre entram. Corte automático com nota abaixo de 70 esperando mais de 3 h vira **"descartado"** ("Ficou de fora…"), com botão "Fazer mesmo assim" (vai pela gravação da plataforma com nota 90). O topo da live mostra "Fila do Mac".
- **0.7.12** (21:56): robô do TikTok fecha as janelas de novidade do TikTok Studio na 1ª vez de uma conta (a @videomakerdofuturo caiu às 21:43 com "Novos recursos de edição adicionados" por cima da legenda) e tenta clicar na legenda de novo. Conta que dá erro antes de publicar descansa 30 min e o corte vai pela outra conta (antes a mesma conta era escolhida de novo e a fila parava).
- **0.7.13** (22:04): no Instagram de 2026 o botão de criar se chama **"Postar"** (barra só com ícones: Página inicial, Reels, Mensagens, Pesquisa, Notificações, Painel profissional, Postar, Vídeo ao vivo, Anúncio, Configurações). Saiu a tentativa por `instagram.com/create/select/`, que abre o perfil de um usuário chamado "create".
- **0.7.14** (não instalada): sem o Escape no fim da legenda; se "Descartar post?" abrir, o robô clica em Cancelar dentro dela.

## Cortes em alta (pedido 20:58, ainda não feito)
- O Eduardo quer achar os cortes virais e refazer "de uma forma diferente" (post, clipe, react, Reels, Short) nas redes conectadas, sem ficar preso ao GTA ("em outros momentos outros assuntos vão estar no hype").
- Proposto: aba "Cortes em alta". Categorias com mais gente assistindo em português na Twitch e na Kick → clipes mais vistos das últimas 24 h → baixar da fonte do streamer e refazer como corte nosso (gancho, começo forte, legenda, cam + jogo, crédito) → fila na frente. Não refazer momento que já temos. **Não baixar o vídeo editado de outra página de cortes** (só como sinal do que está em alta).
- Conferido: Twitch GQL `game(name){clips(criteria:{period:LAST_DAY, sort:VIEWS_DESC, languages:[PT]})}` funciona (GTA VI: alanzoka "que isso mandy?" 11.868 views); Kick `/api/v2/clips?sort=view&time=day`, `/api/v2/categories/<slug>/clips` e `/api/v2/channels/<slug>/clips` funcionam (vêm com `clip_url`).
- Pergunta em aberto: o que é o "react" para ele (texto/emoji por cima, clone de IA reagindo com voz, ou outra coisa).

## Lição (Claude)
- Atualizar o app com frequência custa: cada reinício refaz o que estava no meio e recarrega os modelos. Juntar mudanças.
