---
tags: [futurecut, youtube, shorts, robo, navegador, playwright, youtube-studio, postagem, encaixe]
criado: 2026-11-18
atualizado: 2026-11-18
fonte: claude-project-vmf
---
# 🤖 FutureCut: robô do YouTube (Shorts pelo YouTube Studio)

> 18/11/2026: o Eduardo quis postar os cortes como Shorts em **@futurecutclub** ("corte futuro") e **@VMFUTURE** ("Beats of Future", 512 inscritos), **nos dois canais**, do mesmo jeito do robô do TikTok ([[futurecut]] 0.6.5+): "um robô de navegador que conecta a conta e faz a postagem manual automaticamente". A API do YouTube foi descartada: projeto do Google sem auditoria sobe tudo travado como privado, sem volta ([[futurecut-conectar-instagram-youtube]]).
>
> Outra conversa estava soltando versões do FutureCut ao mesmo tempo (0.6.7 → 0.7.2 entre 16:29 e ~17:10). Para uma não apagar o trabalho da outra, o Eduardo decidiu: **esta conversa fez só o arquivo novo do robô; a conversa que mexe no app faz o encaixe** (seção "Como encaixar").

## O que já está no Mac
- `FutureCut.app/Contents/Resources/app/robo_youtube.py` (md5 73e04dd0429b8a90b8e68569169dadf0). Arquivo novo: nenhum arquivo do app foi mudado e o VERSAO não foi mexido. Ainda **não é importado** por ninguém.
- `FutureCut (app)/testes/teste_robo_youtube.py`: teste com páginas falsas do YouTube e do Studio (mesmos seletores) num servidor local, com o Chrome de verdade (headless) pela porta de depuração. Passou na nuvem: login + lista dos 2 canais, conferir, post nos 2 canais (título sem `<>`, descrição com quebras, "não é para crianças", Público, espera o envio acabar), intervalo → "pulado", "limite diário" num canal → o outro posta e esse para 24 h, sem sessão → `Deslogado`, Studio no canal errado → recusa sem postar. Rodar: `FC_ROBO_CHROME_ARGS="--no-sandbox" python3 testes/teste_robo_youtube.py` (precisa de Playwright e Chrome).

## Como o robô funciona
- Perfil próprio do Chrome: `Application Support/FutureCut/robo_youtube` (separado do Chrome do dia a dia e do `robo_tiktok`). Estado em `robo_youtube.json`.
- **Entrar:** abre o Chrome **comum** (sem controle de robô) no login do Google (`ServiceLogin?service=youtube`, volta para `/channel_switcher`). A pessoa entra com as mãos; dá para entrar em mais de uma conta Google na mesma janela. Um vigia lê só os cookies pela porta de depuração (`LOGIN_INFO` ou `__Secure-3PSID` em youtube.com); quando aparecem, lê a troca de canal (`/channel_switcher?authuser=0..3`, itens `ytd-account-item-renderer`), guarda os canais e fecha a janela.
- **Postar:** abre o mesmo Chrome comum e controla pela porta de depuração (`connect_over_cdp`, sem a marca de navegador automatizado, diferente do `launch_persistent_context` do robô do TikTok). Troca de canal por `/channel_switcher?authuser=N&next=%2Fupload` clicando no item do @handle → Studio → **confere o nome do canal em `#entity-name`** (se não achar, procura o nome na página; canal errado = não posta) → `input[type=file]` → título `#title-textarea #textbox` (≤100, sem `<>`) → descrição `#description-textarea #textbox` (≤4900, uma linha por Enter, sem linha em branco) → `[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]` → `[name=VIDEO_HAS_ALTERED_CONTENT_NO]` se existir → `#next-button` até aparecer `[name=PUBLIC]` → espera `.progress-label` sair de "Enviando N%" → `#done-button` → espera `ytcp-video-share-dialog` ou "vídeo publicado". Link do Short lido de `ytcp-video-info a`.
- **Limites do robô por canal:** 3 posts por 24 h e 120 min entre posts (ajustáveis em `definir_canal`). "Limite diário" do YouTube na página → `LimiteDiario` → canal parado 24 h e aviso no Mac. Sem vaga em nenhum canal: `postar_nos_canais` devolve `{'estado': 'pulado'}` e o corte segue a fila nos outros destinos (só os melhores cortes chegam ao YouTube).
- Verificação do Google (URL `accounts.google.com/...challenge`, reCAPTCHA): avisa e espera a pessoa resolver na janela até 10 min, senão `Verificacao`. Login pedido de novo → `Deslogado`. Foto da tela no erro: `youtube_erro_*.png/.txt` em `pasta_erros`.
- Canais novos entram **ligados** (pedido do Eduardo: os dois).

### API do módulo
`Robo(dados, avisar, pasta_erros)`; `abrir_login(espera=900)` (vigia em thread; chama `ao_conectar()`); `conferir()` (abre e fecha o Chrome, atualiza os canais); `abrir_janela()` (Studio para a pessoa olhar; o próximo post fecha); `canais()`; `definir_canal(handle, ligado=, limite_dia=, intervalo_min=)`; `ligar(sim)`; `ativo()`; `vaga(handle)`; `proxima_vaga()`; `resumo()` → `{conectado, ligado, fase, mensagem, instalado, canais:[{handle, nome, inscritos, ligado, limite_dia, intervalo_min, posts_24h, parado_ate, vaga}], ultimo_post, quando, proxima_vaga}`; `postar_nos_canais(arquivo, titulo, descricao)` → `{'estado': 'postado'|'pulado', 'via': 'robo', 'canais': {handle: {...}}, 'link', 'nota'}`. Erros: `Deslogado`, `Verificacao`, `ErroRobo` (base). `instalado()`/`instalar()` iguais aos do robô do TikTok.

## Como encaixar (para a conversa que mexe no app)
1. **servidor.py:** `import robo_youtube as RY`; `ROBO_YT = RY.Robo(DADOS, _aviso_mac, os.path.join(SAIDA, '.robo'))`; `ROBO_YT.ao_conectar = POST.robo_yt_conectado`; `POST.robo_yt = ROBO_YT`. Rotas (todas devolvem o resumo de Postagens, como as do robô do TikTok): `POST /api/youtube/entrar` (instala o Playwright se faltar e chama `abrir_login`), `/api/youtube/conferir` (thread), `/api/youtube/abrir`, `/api/youtube/ligar` `{ligado}`, `/api/youtube/canal` `{handle, ligado?, limite_dia?, intervalo_min?}`.
2. **postar.py:**
   - `self.robo_yt = None` no `__init__`.
   - `resumo()`: `'youtube': {'conectado': bool(self.robo_yt and self.robo_yt.ativo()), 'via': 'robo'}` e `'robo_youtube': self.robo_yt.resumo()` (ou o vazio).
   - Aceitar `'youtube'` em `definir_auto` e `aprovar` (as tuplas `('instagram', 'tiktok')`) e na mensagem "Conecte…".
   - `_postar_item_agora`: pular também `'pulado'`; ramo **antes** do Upload-Post: `elif d == 'youtube' and self.robo_yt and self.robo_yt.ativo(): r = self.robo_yt.postar_nos_canais(arquivo, item.get('titulo') or '', item['legenda'])`. Mapear `RY.Deslogado` → `self.robo_yt._salvar(conectado=False)` + destino `{'estado': 'pulado', 'nota': 'robô do YouTube saiu da conta'}` + aviso; `RY.Verificacao` → destino `pulado` com nota + aviso. **Não usar a pausa global** (`pausa_ate`): ela para TikTok e Instagram juntos. Nome no aviso: "YouTube".
   - `_mudar_item`: tratar `'pulado'` como fim (`est <= {'postado', 'rascunho', 'pulado'}` → `'postado'`; e no conjunto do `'na_fila'`).
   - `robo_yt_conectado()`: põe `'youtube'` em `f['auto']['destinos']` (o Eduardo escolheu postar sozinho) e salva.
3. **web/index.html:** cartão "YouTube (Shorts) · robô do navegador" em Postagens, no molde do robô do TikTok: "Entrar no YouTube com o robô" → "Já entrei" (conferir) / "Abrir a janela de novo"; conectado: um card por canal (nome, @handle, inscritos, liga/desliga, limite por dia, intervalo, "N de 3 hoje", "parado até HH:MM"), "Abrir a janela do robô", "Conferir canais", "Ligar/Desligar o robô". Em "Postagem automática → Onde", o botão YouTube (`REDE.youtube = 'YouTube'`). Estado `pulado` no item: "fora do YouTube (limite do dia)".
4. VERSAO e Info.plist da próxima versão; gravar o VERSAO por último ([[futurecut]] "Para atualizar").

## Primeiro uso real (Eduardo)
1. Em Postagens → YouTube → **Entrar no YouTube com o robô**. Na janela do robô, entrar na conta Google dona dos dois canais (se forem contas diferentes, entrar nas duas na mesma janela).
2. Conferir se os dois canais apareceram. Fazer **Postar agora** em um corte e olhar a janela do robô no primeiro post.
3. Se falhar: ver `Downloads/FutureCut/.robo/youtube_erro_*.png` e o `.txt`. Primeiro suspeito: a troca de canal (`ytd-account-item-renderer`) e o `#entity-name`, que não foram vistos no YouTube de verdade (só nas páginas falsas do teste).

## Riscos
- Os Termos do YouTube proíbem acessar o serviço por meios automatizados (robôs) sem permissão escrita: o canal pode ser punido. O Eduardo foi avisado em 18/11 e quis seguir. Para diminuir: Chrome de verdade, login com as mãos, ritmo de pessoa (3/dia, 2 h entre posts por canal).
- O YouTube limita os envios por canal por dia (computador, celular e API somados) e não diz o número; canal novo que solta muito Short perde alcance.
- Mesmo corte nos dois canais pode ser visto como conteúdo repetido (afeta monetização). O @VMFUTURE é o canal da marca (Beats of Future).

## Relacionadas
- [[futurecut]]
- [[futurecut-conectar-instagram-youtube]]
- [[futurecut-conectar-tiktok]]
