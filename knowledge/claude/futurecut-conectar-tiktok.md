---
tags: [futurecut, tiktok, postagem, tiktok-for-developers, sandbox, login-kit, content-posting-api, rascunho, limite, auditoria, upload-post, robo, playwright, tiktok-studio]
criado: 2026-11-18
atualizado: 2026-11-18
fonte: claude-project-vmf
---
# 🔗 FutureCut: postar no TikTok (app próprio, Upload-Post e robô do navegador)

> 18/11/2026: o Eduardo perguntou "como conecto meu tiktok". O FutureCut ([[futurecut]]) postava por um app próprio no TikTok for Developers; sem auditoria isso só dá rascunho (ou privado). 15:43: "não conte com meios externos para postar os cortes [aplicativo mobile ou navegador com post manual]: a ferramenta foi construída para fazer os posts nas contas conectadas de forma automática". 15:56: "FAÇA O ROBÔ DE NAVEGADOR QUE POSTA SOZINHO" (ele escolheu o robô em vez do Upload-Post pago, sabendo do risco). **Desde 16:18 o FutureCut posta sozinho pelo robô** (0.6.5+).

## Estado em 18/11 (16h40)
- Conta: **@futuregamesbr_** (a antiga @ribeirokim, renomeada; nome "Future Games", foto e bio colocadas pelo Claude). **@futuregamesbr** (sem o _) é de outra pessoa. O Chrome comum do Eduardo às vezes está em outra conta dele (**@videomakerdofuturo**, "Tv Kimcomedia"): não confundir; o robô tem perfil próprio.
- **Robô conectado** (o Eduardo entrou pelo QR code às ~16:18). 1º post do robô às 16:20: "BISTECONE FEZ O IMPOSSÍVEL NO GTA 6", público, legenda e hashtags certas (as quebras de linha não entraram e "#gta#cortes" grudou: corrigido na 0.6.7). Os 5 rascunhos do alanzoka (app próprio) o Eduardo publicou pelo celular.
- Automática ligada, **um post a cada 30 min** (pelo robô; espaçado para não parecer bot), melhor nota primeiro, apaga o vídeo do Mac depois de postar.
- App próprio do TikTok for Developers continua conectado (modo rascunho), de reserva. Upload-Post: pronto no código, sem conta.

## Robô do navegador (robo_tiktok.py, 0.6.5–0.7.0)
- **Entrar (uma vez):** Postagens → "Entrar no TikTok com o robô" → abre um **Chrome comum** (não controlado; o login do TikTok barra navegador de robô) com o perfil só do robô (`~/Library/Application Support/FutureCut/robo_tiktok`) e `--remote-debugging-port=0`. Um vigia só lê os cookies pela porta de depuração (Playwright `connect_over_cdp`); quando aparece o `sessionid`, fecha o Chrome pelo próprio Chrome (`Browser.close`, grava a sessão) e marca conectado. Botão "Já entrei" de reserva. O Eduardo entra pelo QR code: na janela, "Usar código QR"; no celular, Perfil → ícone de escanear.
- **Postar:** Playwright (instalado sozinho no Python do app; usa o Chrome do Mac, `channel='chrome'`, sem baixar navegador) com o mesmo perfil e o Chaveiro do Mac (`ignore_default_args=['--use-mock-keychain']`, senão não lê a sessão do login). Abre `tiktok.com/tiktokstudio/upload`, `input[type=file]` ← o corte (`corte_NN.mp4`, sem a capa no fim; a capa do TikTok fica no 1º quadro, que já tem o gancho), legenda no `div[contenteditable]` (apaga o nome do arquivo; texto com `insert_text`; hashtag digitada e escolhida na lista do TikTok com Enter; linhas com `.` + Shift+Enter + espaço porque o editor ignora Enter), espera o botão `button[data-e2e="post_video_button"]` habilitar (subida), clica, confirma "Publicar agora" se aparecer, e dá como postado quando vai para `/tiktokstudio/content` ou a página de subir volta ao começo. ~1,5 min por post; a janela aparece no Mac.
- **Não esconde que é robô e não resolve verificação:** se o TikTok mostrar verificação de segurança, avisa no Mac e espera até 10 min a pessoa resolver na janela; sem resolver → corte volta para a fila e pausa 15 min. Conta saiu → pausa e pede para entrar de novo. 2 falhas seguidas → pausa 30 min. Foto da tela e texto da página de cada falha em `~/Downloads/FutureCut/.robo/erro_*.png/.txt`.
- Rotas: `POST /api/robo/entrar`, `/api/robo/conferir`, `/api/robo/abrir` (abre o TikTok Studio na janela do robô para olhar ou resolver verificação), `/api/robo/ligar` (`ligado`). Estado em `robo_tiktok.json` (DADOS). Ordem de saída do TikTok: Upload-Post → robô → app próprio (rascunho).
- Testado na nuvem contra um TikTok Studio de mentira (`/tmp/robo_mock`): entrar pelo Chrome comum + vigia, postar com hashtags pela lista, confirmação, verificação que a pessoa resolve, verificação sem resolver, conta saindo.

## Limites do TikTok sem auditoria (app próprio)
- **Rascunho** (caixa de entrada → Notificações do sistema; não aparece em Rascunhos): no máximo **5 esperando em 24 h**; o 6º volta `403 spam_risk_too_many_pending_share`. O rascunho **não leva legenda** pela API.
- **Direto:** só privado (SELF_ONLY).
- **Auditoria:** as Content Sharing Guidelines dizem que não é aceitável "uma ferramenta utilitária para subir conteúdo para as contas que você ou sua equipe gerenciam". Não vale pedir.
- O Claude não consegue subir vídeo pelo Claude in Chrome (o envio de arquivo pede aprovação da pessoa na hora e não dá para aprovar ali); por isso o robô é do próprio FutureCut.

## Upload-Post (0.6.4, pronto e sem conta)
- Cliente já aprovado pelo TikTok; TikTok só nos planos pagos (Basic US$ 24/mês); 15 posts de TikTok por conta a cada 24 h. Postagens → "TikTok público direto": colar a chave da API (o perfil é achado sozinho). `POST https://api.upload-post.com/api/upload` (multipart, `Authorization: Apikey`, `user`, `platform[]`, `title`/`tiktok_title`, `privacy_level=PUBLIC_TO_EVERYONE`, `post_mode=DIRECT_POST`, `cover_timestamp`, `async_upload=true`) + `GET /api/uploadposts/status?request_id=`. Limite → pausa 1 h.

## App próprio no TikTok for Developers (de 18/11, reserva)
- App **FutureCut VMF** (Individual), id 7709525603644344372; sandbox **FutureCut**, id 7709527722061498389; Login Kit (Desktop, redirect `http://localhost:8770/tiktok/retorno/`) + Content Posting API; escopos user.info.basic, video.upload, video.publish. Termos/Privacidade: https://claude.ai/artifact/AQseBn4SfUPn8eQSHuCc1q (privada). Usuário-alvo do sandbox: a conta do Eduardo.
- Cuidados no portal: o Chrome traduz o portal; "Aplicar alterações" só salva com os 6 obrigatórios; "Adicionar conta" abre pop-up de login fora do grupo de abas do Claude; o ícone foi enviado por canvas + DataTransfer.
- O Claude não digita nem cola chave, segredo ou senha, e não faz login por ninguém: o Eduardo cola e entra.

## Relacionadas
- [[futurecut]]
- [[vmf-cortes-ferramenta]]
