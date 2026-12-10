---
tags: [futurecut, missao, contas, youtube, tiktok, risco, api]
data: 2026-11-23
---

# Missão para o chat do FutureCut: 23/11/2026, proteger as contas que não podem cair

Às 13h56 (horário dele), depois de perder a conta de teste do Instagram, o Eduardo pediu: **"Tem que tomar cuidado com as outras contas para não cair, principalmente as do YouTube e a videomaker do futuro do TikTok. Eu não posso perder essas contas."** A missão anterior, do Instagram, está em [[futurecut-missao-2026-11-23-instagram]].

## Como está hoje (FutureCut 0.8.3, lido no código, sem mexer)

- **TikTok @videomakerdofuturo:** está como "conta com cuidado".
  - Recebe só cortes validados pelo Eduardo, no máximo 3 por dia, com 4 h entre eles.
  - A validação automática está desligada desde a 0.8.1.
  - **Mas quem posta continua sendo o robô de navegador**, o mesmo tipo que derrubou o Instagram.
- **YouTube @VMFUTURE e @futurecutclub:** o robô de navegador no YouTube Studio posta 3 por canal por dia, com 2 h entre eles, salvo se mudaram isso depois.
- **TikTok @futuregamesbr_ (teste):** posts do robô com 0 views há 4 dias.

## O que derruba conta, além do robô

- **Automação:** robô de navegador fazendo login, digitando e clicando como se fosse uma pessoa, em volume.
- **Direitos autorais:** no YouTube, 3 avisos de direitos autorais derrubam o canal. Corte de live de outro streamer pode gerar reclamação.
- **Conteúdo reutilizado:** reenviar material sem transformar tira o alcance e a monetização.
- **Sinais de spam:** legenda e título repetidos, "Segue o perfil" em todo post, volume alto de uma vez só.

## Caminhos oficiais (para postar sem robô de navegador)

- **YouTube (Data API, `videos.insert`):**
  - A página nova da documentação diz que vídeo enviado por projeto não verificado **não** fica mais preso em privado, e mostra uma cota própria de 100 envios por dia.
  - A página antiga dizia que fica privado e que cada envio custava 1.600 de 10.000 unidades, ou seja, uns 6 por dia.
  - **Conferir com um envio de teste antes de contar com isso.**
- **TikTok (Content Posting API):**
  - Sem auditoria, todo post sai privado, e só 5 usuários podem postar por dia.
  - Depois da auditoria, o limite é de mais ou menos 15 posts por dia por conta.
  - Para a conta do Kim ser pública pela API, **precisa passar na auditoria do TikTok**.
- **Instagram (Content Publishing API):** 50 posts em 24 h por conta. Ver a missão do Instagram.

## Texto para colar no chat do FutureCut

> **Missão de 23/11: proteger as contas que não podem cair.** O Eduardo: "Eu não posso perder essas contas", que são os canais do YouTube e a @videomakerdofuturo do TikTok. Contexto no doc do projeto `claude/futurecut-missao-2026-11-23-protecao-contas.md`.
>
> 1. **Agora: robô de navegador fora das contas protegidas**
>    - Desligue o robô de navegador na @videomakerdofuturo e nos canais do YouTube (@VMFUTURE e @futurecutclub). Hoje ele é o mesmo tipo de robô que derrubou o Instagram.
>    - Nenhum login, post ou clique automático nessas contas até o Eduardo aprovar outro caminho.
>    - Marque essas contas como "protegida" no app, com o robô bloqueado, e mostre isso na tela de Postagens.
> 2. **Enquanto isso, postar sem robô**
>    - Para as contas protegidas, o app monta um **pacote pronto**: vídeo final, título, descrição curta e capa.
>    - O pacote fica numa lista "Para postar à mão", que o Eduardo posta pelo celular ou pelo Studio.
>    - Ritmo humano: no máximo 3 por dia em cada conta protegida, só cortes validados por ele.
> 3. **Caminho oficial, para o Eduardo decidir**
>    - **YouTube Data API (`videos.insert`):** monte um teste com 1 vídeo **não listado** e confirme se ele sai público ou fica preso em privado, e qual cota o projeto tem.
>    - **TikTok Content Posting API:** veja o que falta para a auditoria. Sem ela, os posts saem privados.
>    - Mande ao Eduardo o resultado e o que precisa dele (projeto no Google Cloud, conta de desenvolvedor do TikTok).
> 4. **Regras de conteúdo para não tomar aviso, em todas as contas**
>    - Nada de repostar corte de outro canal.
>    - Vídeo sempre transformado: corte por intenção, título fixo, legenda e crédito ao streamer.
>    - Sem música protegida por cima.
>    - Título e legenda nunca repetidos, e sem "Segue o perfil" em todo post.
>    - Se chegar qualquer aviso (direitos autorais, verificação, restrição, "conteúdo reutilizado"), **pare tudo naquela conta na hora** e avise o Eduardo.
> 5. **Conta de teste do TikTok (@futuregamesbr_):** só continua se o Eduardo quiser. Antes de qualquer volume, veja no TikTok Studio dela o status dos posts com 0 views.
>
> Ao terminar o item 1, mande ao Eduardo: quais contas ficaram com o robô bloqueado e quantos posts estavam na fila de cada uma.

## O que só o Eduardo faz

- Deixar a verificação em duas etapas e o e-mail de recuperação em dia no Google (YouTube) e no TikTok do Kim.
- Decidir se as contas protegidas ficam só no manual ou se vão para a API oficial (YouTube agora; TikTok depois da auditoria).
- Se quiser garantir antes de o chat do FutureCut agir: desligar a "Postagem automática" na aba Postagens do app. Isso para todas as contas.

Fontes:
- [YouTube videos.insert, página nova](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert)
- [YouTube videos.insert, página antiga](https://developers.google.com/youtube/v3/docs/videos/insert?authuser=1)
- [YouTube, custo de cota](https://developers.google.com/youtube/data/determine_quota_cost)
- [TikTok, Content Sharing Guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines)
- [TikTok, Direct Post](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post)
- [Meta, Content Publishing](https://developers.facebook.com/documentation/instagram-platform/content-publishing)
