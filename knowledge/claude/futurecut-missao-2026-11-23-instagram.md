---
tags: [futurecut, missao, instagram, robo, risco, contas]
data: 2026-11-23
---

# Missão para o chat do FutureCut: 23/11/2026, a conta de teste do Instagram caiu

O Eduardo avisou às 13h52 (horário dele) que **perdeu a conta de teste do Instagram** (@futuregamesbr_). A decisão dele: **a forma como o FutureCut postava no Instagram não pode mais ser usada.** Essa forma era o robô de navegador (`robo_instagram.py`), clicando no site como se fosse uma pessoa, com um Reel a cada 90 min e depois sem limite.

O chat da curadoria não mexe no app. Esta é a missão para o chat do FutureCut, junto com o que a curadoria viu nas outras contas.

## O que pesa nessa decisão

- **O mesmo robô de navegador posta no TikTok e no YouTube.** Esse jeito de postar acabou de derrubar uma conta.
- **TikTok @futuregamesbr_ (teste):** os 19 vídeos postados pelo robô com legenda em 18 e 19/11 estão com 0 views depois de 4 dias, mesmo públicos. Isso parece distribuição bloqueada, mas não está confirmado (ver `claude/curadoria-cortes/semana-2026-11-19-a-23.md`).
- **TikTok @videomakerdofuturo:** é a conta principal do Kim, com 32,7 mil seguidores e vídeos de 1,8 mi e 397 mil. O robô postou nela hoje às 15h03. É a conta que mais tem a perder.
- **YouTube @VMFUTURE:** 512 inscritos e nenhum Short público.
- **O caminho oficial já começou a ser montado em 18/11:**
  - Instagram: app da Meta "FutureCut VMF" (id 1151912443971624), com Login do Facebook para Empresas e o produto Instagram;
  - TikTok: o sandbox da API para a conta do Kim;
  - YouTube: a API oficial.
- **Os limites do caminho oficial:**
  - Instagram: a Meta limita cada conta profissional a **50 posts publicados pela API em 24 h**. Pela API, um vídeo sai como Reel.
  - TikTok e YouTube: as APIs oficiais têm cota diária. Pelo que vimos em 18/11, os posts feitos por apps ainda não auditados podem ficar privados até a auditoria. Conferir a regra atual na documentação antes de montar.

## Texto para colar no chat do FutureCut

> **Missão de 23/11: perdemos a conta de teste do Instagram.** O Eduardo decidiu que o jeito como o FutureCut postava no Instagram (robô de navegador) não pode mais ser usado. Contexto no doc do projeto `claude/futurecut-missao-2026-11-23-instagram.md`.
>
> 1. **Instagram, agora**
>    - Desligue e tire da fila o robô de navegador do Instagram (`robo_instagram.py`), em todas as contas.
>    - Nenhum corte vai mais para o Instagram por esse caminho.
>    - Anote no `postagens.json` o evento "Instagram: conta de teste perdida em 23/11, robô de navegador desativado".
> 2. **Proteger a conta principal do TikTok (recomendação da curadoria; confirme com o Eduardo)**
>    - O mesmo tipo de robô posta na @videomakerdofuturo (32,7 mil seguidores).
>    - Até o Eduardo decidir, pause o robô de navegador nessa conta.
>    - Mande a ele os riscos e as alternativas: API oficial ou postar pelo celular.
> 3. **Se o Instagram voltar, só pelo caminho oficial**
>    - Use a Content Publishing API da Meta, com o app "FutureCut VMF" já criado.
>    - Respeite o limite de 50 posts em 24 h por conta: deixe uma margem e confira o uso em `GET /<IG_ID>/content_publishing_limit`.
>    - Monte isso só depois que o Eduardo tiver uma conta nova (ou a recuperada) e aprovar.
> 4. **TikTok de teste e YouTube**
>    - Antes de subir o volume, veja no TikTok Studio da @futuregamesbr_ o status dos posts que estão com 0 views.
>    - Veja no YouTube Studio por que o @VMFUTURE não tem nenhum Short público.
>    - Mande ao Eduardo: o que está acontecendo em cada conta e qual caminho oficial existe para cada rede, com os limites e o que falta para usar.
> 5. **No app**
>    - Na tela de Postagens, o Instagram aparece como "desativado (conta perdida)".
>    - Nenhuma rede volta a ser ligada sozinha por `destinos_auto()` ou por `iniciar()`.

## O que fica para o Eduardo

- **Recuperar a conta:** se o Instagram mostrou a opção de contestar a decisão, vale tentar. Só ele pode fazer isso, pelo app ou pelo e-mail da conta.
- **Conta principal do TikTok:** decidir se o robô volta a postar na @videomakerdofuturo ou se essa conta só recebe posts feitos por ele ou pela API oficial.
- **Conta nova de teste no Instagram:** se vier, entra direto no caminho oficial (API), nunca pelo robô de navegador.

Fonte do limite do Instagram: documentação da Meta, Content Publishing (developers.facebook.com/documentation/instagram-platform/content-publishing).
