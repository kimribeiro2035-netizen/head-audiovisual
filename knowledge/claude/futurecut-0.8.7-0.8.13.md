---
tags: [futurecut, versao, titulos, ia, contas, api, youtube, tiktok, alcance, legenda]
data: 2026-11-24
---

# FutureCut 0.8.7 a 0.8.14 (23 e 24/11)

Continua [[futurecut-0.7.19-0.8.6]]. Contexto: o Eduardo pausou o robô no YouTube e na @videomakerdofuturo (contas que não podem cair, ver [[futurecut-missao-2026-11-23-protecao-contas]]). O título dos cortes era o ponto fraco do dia.

## 24/11, 14h: análise da @futuregamesbr_ (o TikTok que parou)
Recontagem no perfil público, 22 h depois da rajada:
- **No perfil:** 90 vídeos (28 de 18/11 e 62 de 23/11), 0 seguidores, 68 curtidas.
- **18/11, a legenda separa tudo:**

| Legenda | Posts | Com views |
| --- | --- | --- |
| Só hashtags (`#FutureCutVMF #gta6 #gta6clips #alanzoka`) | 9 | **9** (39 a 358; 1.526 no total) |
| "Segue o perfil..." + `twitch.tv/...` ou `kick.com/...` | 19 | **0** |

- **O conteúdo era o mesmo:** os 9 que tiveram views têm o mesmo tipo de corte e o mesmo crédito `twitch.tv/alanzoka` escrito no canto do vídeo. Conferido no vídeo de 235 views. O que muda é o link na legenda.
- **Em 23/11:** 62 posts entre 13h03 e 16h19, de 1 a 3 min um do outro. Somam **1 visualização**, e nem os 6 sem link tiveram views: a essa altura a conta inteira já não era distribuída.
  - O robô ainda escreveu as legendas embaralhadas, por exemplo "de pessoas no GTA Tes6. Segue o perfil pra não perder tando os próximos cortes...".
  - "Segue o perfil" aparece em 46 dos 62 posts.
- **Leitura, por ordem de peso:**
  1. Link para a Twitch ou a Kick na legenda. O TikTok não mostrou nenhum, nem em conta nova.
  2. Volume em rajada (dezenas por dia, minutos um do outro). Isso derrubou a conta inteira.
  3. Legenda repetida e embaralhada, com "Segue o perfil" em todo post.
- **O corte funciona:** sem link, em conta nova e sem seguidor, os cortes tiveram de 39 a 358 views. O problema foi a postagem.

## 0.8.14 (24/11): legenda sem link e sem "Segue o perfil"
- **Crédito:** vira "🎮 Corte da live do {streamer}", sem `twitch.tv` e sem `kick.com`. Vale na legenda do robô e no "Copiar descrição" da lista à mão (que antes levava o link, inclusive para a @videomakerdofuturo).
- **Legenda do robô:** título + crédito + até 4 hashtags, sem "Segue o perfil".
- **O que não mudou:** o crédito escrito no canto do vídeo (`twitch.tv/...`) continua, porque os vídeos que tiveram views também tinham.
- **Instalação:** foi instalada na cópia mestre às 14h25, com o app fechado. Entra quando o FutureCut abrir.

## 23/11, 16h20: "todos os cortes estão com 0 visualizações"
Contagem nos perfis públicos às 16h25:

| Conta | Antes | 23/11 (robô) |
| --- | --- | --- |
| TikTok @futuregamesbr_ (teste) | 18/11: 28 posts, 9 com views | 62 posts desde 13h03: 1 visualização no total |
| YouTube @futurecutclub | 3 primeiros Shorts: 209, 429 e 640 | 7 Shorts entre ~14h e 15h: 0 cada |
| TikTok @videomakerdofuturo (32,7 mil seguidores) | posts normais com views | o post do robô das 13h03 (corte ruim): 1 visualização |
| YouTube @VMFUTURE | — | nada público ("Este canal não tem nenhum conteúdo") |

- **Feito às 16h22:** desliguei a postagem automática. O TikTok de teste era a única conta que ainda recebia do robô, e o `intervalo_min` estava em 0.
- **O que só o Eduardo vê:**
  - no app do TikTok, na @futuregamesbr_: Perfil → ☰ → Configurações e privacidade → Status da conta;
  - no YouTube Studio do @futurecutclub: o status de cada Short.

## 0.8.7: lista "Para postar à mão"
- Fica no Painel, logo abaixo dos números. Mostra os melhores cortes prontos (que passaram no crivo) das últimas 48 h, pela chance.
- Cada cartão tem:
  - Baixar o vídeo, Copiar título e Copiar descrição. A descrição leva título, crédito do streamer e 3 hashtags, sem "Segue o perfil".
  - "Postei no @conta": conta no limite de 3 por dia por conta protegida e dá para desfazer.
  - "Não serve".
- Contas protegidas: @futurecutclub e @VMFUTURE (YouTube) e @videomakerdofuturo (TikTok). O robô não posta nelas.
- Os 10 cortes que esperavam o YouTube ou o Instagram saíram da fila automática e foram para a lista. O "NA PLAY 8" (propaganda da Kabum lida na live) foi tirado.
- A limpeza da gravação respeita o que a escuta ainda vai ouvir.

## 0.8.8: o título volta a ser da IA com a live sendo ouvida
- **Antes (0.8.5):** a IA de título ficava desligada com a escuta ligada. Custava 40 a 70 s no chip por corte e a escuta atrasava. O título saía pela regra, e fraco ("TÁ NEM PRA", "TÁ O EU TÔ PERSEGUINDO, É ISSO?").
- **Vez da IA:** ela entra na fila da fala com nota 40, atrás da escuta (85) e dos cortes. Só entra com todas as escutas a até 60 s do ao vivo e espera no máximo 240 s. Se não der, vale a regra e a IA reescreve antes de postar.
- **Começo do pedido guardado:** as instruções e os exemplos são lidos uma vez; cada título lê só o pedido do corte. A escrita tem no máximo 30 s.
- **Fala inteira:** o título lê a fala frase por frase. A frase do jogo ou mal ouvida vai marcada como `[jogo ou incerto: ...]`.
- **Regra (quando a IA não entra):** não vira título a fala pendurada, o gaguejo da transcrição, a conversa com o chat sem assunto e a muleta no fim ("né?", "mano", "velho"). "ISSO ACONTECEU AO VIVO" e "NÃO ESPERAVA ESSA" contam como genéricos.
- **Momento perdido:** se o corte da escuta, refeito no trecho, fica sem arco e com menos de 12 palavras do streamer, ele fica de fora. Antes saiu um de 12 s só com "Mano,".
- **Lista à mão:** sai o corte sem intenção, o título genérico e o título com número de repetição ("#5"). O que já foi postado à mão continua aparecendo.
- **Melhorador:** roda também com live sendo ouvida (com as escutas em dia) e cobre os 6 primeiros da lista à mão.

## 0.8.9 a 0.8.11: laboratório e medidas
- `GET /api/projeto/<pid>/corte/<n>/gancho_teste`: o que a IA escreveria agora para o corte. Não muda nada.
- `POST /api/lab/gancho` {pid, n, modelo?, sistema?, exemplos?, mensagens?}: testa outro modelo do MLX ou outro jeito de pedir sem atualizar o app. `POST /api/lab/soltar` tira o modelo do laboratório da memória.
- `/api/estado` → `ganchos.ultima_medida`: tokens lidos e escritos e a velocidade de cada um.
- Nota dos títulos:
  - "{STREAMER} + verbo no passado" sobe.
  - "TÁ" só vale com o verbo (TÁ ROUBANDO).
  - "COMO" só vale no começo.
  - Fala em primeira pessoa (EU, MEU, TÔ) vai para trás.
- Exemplos da lição em inglês saem do pedido. ACHOU passa a aceitar "achar" na fala.

## 0.8.12 e 0.8.13: instruções novas para a IA
- Instruções mais curtas e 5 exemplos no mesmo formato do pedido de verdade (com intenção, gatilho e payoff). São 3 opções em vez de 5, com até 9 palavras e 50 letras.
- O pedido não leva mais os moldes com lacuna nem a promessa comprida, porque o modelo preenchia o molde ao pé da letra. Os moldes da lição continuam valendo na regra e na nota.
- Na escolha, a 1ª opção do modelo ganha um empurrão.
- Na 0.8.13, a grafia é corrigida antes de o título ir para o vídeo:
  - espanhol e erro de grafia ("DESCUBRE" vira "DESCOBRE", "STRANHO" vira "ESTRANHO");
  - verbo no infinitivo depois do nome ("DAVY JONES ENCONTRAR UM AVIÃO" vira "ENCONTROU").

## Medidas no Mac do Eduardo (24 GB, Qwen3-8B 4-bit, live do alanzoka sendo ouvida)
- Leitura ~68 tok/s e escrita ~8 tok/s, medidas no laboratório sem o começo guardado.
- Título com o começo guardado e 3 opções: **12 a 15 s no chip** (antes, 40 a 70 s). O 1º título depois de abrir o app leva ~35 s, porque lê o começo uma vez.
- Qwen3-4B-Instruct-2507: lê ~120–130 tok/s e escreve ~12–14 tok/s, mas não escreveu melhor que o 8B nos mesmos cortes. Ele seguia o molde ao pé da letra ("O APP DE RASTREAMENTO DO GTA 6 É ABSURDO"), então fica o 8B.

## Mesmos cortes de 23/11, antes e depois

| Corte | Regra (0.8.7) | IA, pedido antigo | IA, pedido novo |
| --- | --- | --- | --- |
| alanzoka, lagarto azul | AGORA QUE EU PRECISO CHEGAR NOITE, NÉ? | (não saiu) | ALANZOKA ENCONTROU LAGARTO AZUL RARO NO GTA 6 |
| alanzoka, água com bactéria | JOGARAM MUITO LIXO AQUI | ALANZOKA RECLAMOU DE LIXO NO GTA 6 | ALANZOKA ENCONTROU LIXO NA ÁGUA DO GTA 6 |
| alanzoka, chuva | SEI PORQUE TÔ OUVINDO POLÍCIA | ALANZOKA NÃO DEIXOU A POLÍCIA ESCAPAR (inventado) | ALANZOKA VIU CHUVA NO GTA 6 PELA PRIMEIRA VEZ |
| alanzoka, helicóptero | CALMA QUE EU SOU MEIO NUMBA | ALANZOKA TÁ SEM HELICÓPTERO E TÁ PÉSSIMO | ALANZOKA PERDEU O HELICÓPTERO NO GTA 6 |
| alanzoka, carro | PERDI MINHA CORSA, VELHO FALA SÉRIO | — | ALANZOKA PERDEU A CORSA NO GTA 6 |
| alanzoka, senha | SERÁ QUE O SUCESSO É O 0033 O 0040? | — | ALANZOKA ERROU A SENHA DO GTA 6 |
| Davy Jones, avião | TEM OUTRO ANDAR CARACA, AVIÃO ENORME | DAVY JONES VIU O AVIÃO ENORME NO GTA 6 | DAVY JONES ENCONTROU UM AVIÃO ENORME (com o conserto da 0.8.13) |

A IA local ainda inventa às vezes e usa palavra mal ouvida pela transcrição ("CARQUINOS ANIQUILOU 100 ESPÉCIMES"). Para as contas protegidas vale o olho do Eduardo na lista à mão.

## Caminho oficial para postar sem robô (conferido em 23/11)
- **YouTube:** a página nova do `videos.insert` (atualizada em 23/11) diz que vídeo de projeto não verificado não fica preso em privado e que o limite é de 100 envios por dia por projeto. A página antiga ainda diz que fica privado. O primeiro envio será 1 vídeo não listado no @futurecutclub, para conferir.
  - **O que o Eduardo faz:**
    1. Criar um projeto no Google Cloud e ativar a YouTube Data API v3.
    2. Configurar a tela de consentimento como "Externo" e clicar em "Publicar app". Em modo de teste, a autorização vence em 7 dias.
    3. Criar a credencial OAuth do tipo "App para computador", baixar o JSON e salvar na pasta do FutureCut. Quem lê é o FutureCut; o Claude não abre o arquivo.
    4. Autorizar cada canal.
  - Perguntado ao Eduardo em 23/11, às 15h21, se quer seguir.
- **TikTok:** sem auditoria, todo post sai privado e a conta precisa estar privada. As regras da auditoria recusam ferramenta para subir vídeo nas contas da própria equipe.
  - A @videomakerdofuturo fica no manual. Dá para agendar no TikTok Studio pelo computador, de 15 min a 10 dias antes.
  - Outro caminho é o Metricool, que já é auditado ([[central-de-postagens-metricool]]). Em 24/11 ele ainda não tinha nenhuma rede conectada.
- A API não resolve o alcance: o que zerou as contas foi o link na legenda e o volume em rajada, não o jeito de subir.

## Pendências
- Respostas do Eduardo:
  - O que aparece no Status da conta da @futuregamesbr_?
  - Apagar o post das 13h03 da @videomakerdofuturo?
  - Seguir com a API do YouTube?
  - Quais lives clipar hoje?
- A postagem automática está desligada desde 23/11, 16h22, e só volta se o Eduardo pedir.
- **Proposta para a @futuregamesbr_:**
  - Uns 7 dias sem postar.
  - Depois, 2 a 3 por dia, à mão ou por ferramenta oficial, com 3 h ou mais entre um e outro, legenda sem link e diferente em cada post.
  - Se continuar em zero, a conta queimou e o teste vai para uma conta nova (decisão do Eduardo).
- O FutureCut estava fechado em 24/11, 14h. O último corte da live do alanzoka foi às 17h17 de 23/11.
- Arquivos temporários vazios na pasta do app (`*_08x.py`) e quadros de teste em `.robo/` ainda precisam de permissão para apagar.
