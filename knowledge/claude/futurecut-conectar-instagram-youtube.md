---
tags: [futurecut, instagram, youtube, shorts, meta-for-developers, pagina-facebook, postagem, limite, auditoria, tiktok, sandbox, robo]
criado: 2026-11-18
atualizado: 2026-11-18
fonte: claude-project-vmf
---
# 🔗 FutureCut: Instagram, YouTube e a 2ª conta do TikTok

> 18/11/2026 (15:33–16:20): o Eduardo pediu para conectar o Instagram **@futuregamesbr_** ao FutureCut ([[futurecut]]), depois o TikTok **@videomakerdofuturo** (Kim, 32,7 mil seguidores) e, por fim, dois canais do YouTube para Shorts: **@VMFUTURE** ("Beats of Future", 512 inscritos) e **@futurecutclub** ("corte futuro"). Ele autorizou o Claude a fazer a preparação no Chrome dele ("Pode fazer tudo") e escolheu **postagem automática no Instagram** (sai pública, sem aprovação).

## Instagram: o que já foi feito (16:20)
- **@futuregamesbr_** trocada de conta pessoal para **Comercial**, categoria "Criador de conteúdo de vídeo de jogos" (sem contato público).
- **Página do Facebook "Future Games"** criada (id 61596428922454), categoria "Criador de conteúdo de vídeo de jogos", bio "Cortes de gameplay e GTA 6 dos maiores streamers do Brasil." Sem foto ainda. Páginas que já existiam: Videomaker do Futuro (2), Reelsflix, Presets do Futuro.
- **App da Meta "FutureCut VMF"**: id **1151912443971624**, tipo **Empresa**, modo desenvolvimento, e-mail luizkim14@gmail.com. Criado pela opção "Outro" (experiência antiga, "going away soon"). Produtos: **Login do Facebook para Empresas** (URI de redirecionamento `http://localhost:8770/instagram/retorno`, modo estrito) + **Instagram**. Aviso do portal: o Login para Empresas pede acesso avançado ao `public_profile`; não foi pedido (em modo desenvolvimento, quem tem função no app usa o acesso padrão). Se o login falhar por isso, pedir em Análise do app → Permissões e recursos.
- No FutureCut (Postagens → Instagram) o **ID do app** já está no campo.

## Instagram: o que falta (Eduardo)
1. Ligar a @futuregamesbr_ à Página: Facebook (perfil Future Games) → Configurações → Instagram → **Conectar conta** → confirmar na janela do Instagram (abre fora do grupo de abas do Claude).
2. Copiar a **Chave secreta** (Configurações do app → Básico → Mostrar) e colar no FutureCut. O Claude não digita a chave.
3. **Conectar o Instagram** no FutureCut e autorizar a Página Future Games e a @futuregamesbr_.
4. Ajustar o intervalo da automática (hoje **0 min** = posta assim que fica pronto). Sugestão: 60–90 min.

## Limites (conferidos em 18/11)
- **Instagram (API):** 100 posts publicados pela API por conta numa janela móvel de 24 h (a referência do `content_publishing_limit` ainda diz 50; contar com 50). Carrossel = 1. Erro 2207042 ao passar.
- **TikTok sem auditoria:** 5 rascunhos esperando; ~15 posts/dia por conta ([[futurecut-conectar-tiktok]]).
- **YouTube (Data API v3):** desde 1/6/2026, `videos.insert` tem balde próprio de **100 envios por dia** por projeto. Mas projeto **não auditado** criado depois de 28/7/2020 → todo vídeo enviado pela API fica **travado como privado**, e o YouTube não deixa apelar: tem que reenviar por serviço verificado ou pelo app/site. Short = vídeo vertical comum pelo `videos.insert` (não existe endpoint de Shorts).
- **YouTube (qualquer jeito, inclusive robô):** limite de envios por canal por dia somando computador, celular e API; o YouTube não diz o número (depende de verificação e histórico). Ao passar: "Daily upload limit reached", espera 24 h.

## TikTok @videomakerdofuturo
- 16:19: aberta a janela "Adicionar conta" do sandbox **FutureCut** (usuários-alvo; hoje só a futuregamesbr_). Quem faz o login é o Eduardo/Kim.
- O FutureCut **só guarda uma conta do TikTok**: conectar a @videomakerdofuturo substitui a @futuregamesbr_ e a fila de cortes de GTA iria para os rascunhos do Kim. Não trocar sem mudar o app (várias contas e destino por conta).

## YouTube: decisão (16:25)
- O Eduardo escolheu **robô de navegador** (como o robô do TikTok da outra conversa), postando nos **dois canais**. Avisado do risco: os Termos do YouTube proíbem acesso automatizado sem permissão escrita.
- O arquivo do robô está pronto no Mac (`robo_youtube.py`), testado com páginas falsas; o encaixe no app ficou com a conversa que está soltando as versões do FutureCut. Tudo em [[futurecut-robo-youtube]].

## Relacionadas
- [[futurecut]]
- [[futurecut-conectar-tiktok]]
- [[futurecut-robo-youtube]]
