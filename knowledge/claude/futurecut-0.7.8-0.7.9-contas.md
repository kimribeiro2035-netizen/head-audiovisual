---
tags: [futurecut, robo, tiktok, instagram, youtube, varias-contas, opencv, jetski, versoes]
criado: 2026-11-18
atualizado: 2026-11-18
fonte: claude-project-vmf
---
# FutureCut 0.7.8 e 0.7.9: todas as contas no robô (18/11/2026, 19:16–19:45)

> Continua [[futurecut-0.7.3-a-0.7.7]] e [[futurecut]]. Pedido do Eduardo às 19:16: "vamos conectar todas agora. no robo". Às 19:22: "só conectei uma conta do youtube, tem outra pra conectar". Às 19:27: "não tô conseguindo conectar a @futurecutclub" (print do Google: "Esse navegador ou app pode não ser seguro").

## Estado às 19:45
- **YouTube:** a conta Google do **@VMFUTURE** entrou pela janela comum do robô (0.7.7, 19:17). O **@futurecutclub** está em outra conta Google; o bloqueio do print veio da janela aberta por "Abrir a janela do robô", que liga a porta de controle. Às 19:28 a 0.7.8 abriu a janela certa (sem a porta de controle, em `accounts.google.com/AddSession`); o resultado não foi visto porque o Mac caiu da ponte.
- **TikTok:** @futuregamesbr_ postando a cada 30 min pelo robô (18:44, 19:13). A @videomakerdofuturo entra pela 0.7.9.
- **Instagram:** @futuregamesbr_ entra pelo robô da 0.7.9.
- **Por volta de 19:35 o Mac saiu da ponte** (o app do Claude no Mac e a extensão do Chrome pararam de responder juntos). A **0.7.9 está pronta e testada, mas ainda não foi instalada** (pasta `outputs/fc079/`, md5 abaixo).
- Jetski: o corte 2 (projeto `20261118-181037-6f1e`) falhou de novo com "Esse trecho não existe no VOD", porque o início e o fim tinham ficado estragados na falha da 0.7.6 (início 0, fim −2733). Às 19:29 foi criado o **corte 53** pelo "Cortar essa hora" (17:24:05, 20 s antes e 45 s depois), com o tempo próprio da 0.7.6. O resultado ainda não foi conferido.
- O corte 96 do alanzoka (o post que caiu às 18:12 por culpa da atualização) voltou para a fila às 19:26.

## 0.7.8 (instalada às 19:27:48)
- **YouTube, outra conta Google:** botão "Entrar em outra conta Google" no cartão do YouTube → `POST /api/youtube/entrar {adicionar: true}` abre o Chrome comum do robô em `AddSession` (sem a porta de controle). Como a sessão da 1ª conta já está no perfil, o vigia não fecha sozinho: a pessoa entra e clica em **Já entrei** (`conferir` lê as contas da janela, authuser 0 a 3). Fechar o Chrome também confere.
- **Enquadramento do jogo:** a trava da 0.7.7 não bastou no Mac (44 erros em 7 min com "buf.shape() == m.shape()" e "Shape mismatch 26 vs 416"); na nuvem os erros só apareciam com várias linhas de execução. O NanoDet passou para o **motor clássico do cv2.dnn** (`readNetFromONNX(modelo, cv2.dnn.ENGINE_CLASSIC)`), e a rede é lida de novo se uma passada falhar. Conferir no Mac se "enquadramento do jogo falhou" sumiu do registro.

## 0.7.9 (pronta, não instalada)
- **Várias contas do TikTok** (`robo_tiktok.Robo(..., slot='2')`: perfil `robo_tiktok_2`, estado `robo_tiktok_2.json`; lista em `robos_tiktok.json`). Cada corte sai numa conta só: a vez é da conta livre que postou há mais tempo. A automática divide o intervalo pelas contas livres (30 min por conta → 15 min com duas). Conta extra que sai da conta ou pede verificação descansa (15 min ou até entrar de novo) e o corte volta para a fila pela outra; com uma conta só, fica a pausa geral de antes. O robô lê o @ de cada conta (`/passport/web/account/info/`; se não der, mostra "Conta 2"). Rotas: `POST /api/robo/nova_conta`, `/api/robo/remover_conta {conta}`, e `entrar`, `conferir`, `abrir`, `ligar` com `{conta}`.
- **Robô do Instagram** (`robo_instagram.py`): perfil `robo_instagram`; login no Chrome comum **sem** porta de controle, vigia lendo só os nomes dos cookies (`sessionid`) no arquivo do perfil, depois confere e lê o @ (link "Perfil" da barra; senão a leitura de perfil que o próprio site faz). Post: Criar (svg "Nova publicação") → Publicação → arquivo na caixa → OK (aviso de Reels) → Selecionar corte → Original → Avançar → Avançar → legenda (linhas inteiras, Enter entre elas) → Compartilhar → espera "Seu reel foi compartilhado". Verificação: para e espera a pessoa (10 min), depois descansa 30 min. "Tente novamente mais tarde": parado 24 h. Ritmo padrão: 1 Reel a cada 90 min, até 10 por dia (`/api/instagram/robo/ritmo`). Nunca para a fila: fora do ritmo, sem conta ou com erro, o Instagram fica "pulado" naquele corte. **"Testar sem publicar"** (`/api/instagram/robo/ensaio`): faz o caminho todo com o melhor corte da fila e para antes de Compartilhar (foto em `FutureCut/.robo/ensaio_ig_*.png`). Sem disfarce: nada de script stealth, digitação fingida ou captcha resolvido sozinho.
- `/api/tarefas` também segura a atualização com o robô do Instagram e as contas extras do TikTok postando ou entrando.
- "Tentar de novo" de lance recuperado com início/fim estragados volta para 25 s antes e 40 s depois.
- Os seletores do Instagram foram escritos pelo que o instagram.com usa em português e testados contra um Instagram de mentira (`/tmp/igmock`): login pelo arquivo de cookies, teste sem publicar, post com legenda em linhas, bloqueio e verificação. Falta o **1º uso real**: fazer "Testar sem publicar" com o Eduardo olhando a janela antes de ligar.

## Para instalar a 0.7.9 (Claude)
`outputs/fc079/`: `robo_instagram_079.py` b2dfeff78bd7e850e3632951a0bfc84d, `robo_tiktok_079.py` 34952a93de5a4b4c04d489507c220d47, `postar_079.py` f2e48fe2064987067c67cf1812b96011, `servidor_079.py` 2d5fd14dd4b591f6635560accfffb717, `motor_live_079.py` bd87dc805cd7e38e5d59b7ed480d9006, `web/index_079.html` 026ad9f0282e80df6f37824b66bbaad2, `Info_079.plist` 4a0d31cfa1e26fd4c958b7b86c99c56b, `VERSAO_079` c178720ac0a4ec202f74c7dc53006e2a. `robo_instagram.py` é arquivo novo (o `cat` cria). Depois: abrir as janelas de login (TikTok 2ª conta e Instagram) com o Eduardo presente.

## Riscos lembrados ao Eduardo
- Os termos do Instagram, do TikTok e do YouTube não permitem robô: a conta pode levar bloqueio de ação ou ser limitada. O robô não tira limite de post.
- Conteúdo igual em duas contas da mesma rede pode ser marcado como repetido; por isso cada corte do TikTok vai para uma conta só. No YouTube o robô ainda posta o mesmo Short nos dois canais (decisão da conversa do robô do YouTube).
