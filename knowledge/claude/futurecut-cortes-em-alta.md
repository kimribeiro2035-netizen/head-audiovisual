---
tags: [futurecut, curadoria, cortes, motor, intencao, missao]
data: 2026-11-18
---

# FutureCut: curadoria diária, intenção, aprendizado do motor e aba "Cortes em alta"

Este doc explica como a curadoria diária ensina o FutureCut a cortar melhor e traz a missão de integração para o chat do FutureCut. Ele é lido por dois chats:
- o chat do FutureCut, que faz a integração;
- a curadoria diária, que é a rotina das 23h47.

Estudo-base: doc "GTA 6: o que viralizou nas primeiras 24 h de cortes" (https://claude.ai/artifact/9PBrtX7cz5fEPq6yEqpwtu). Biblioteca de headlines: claude/curadoria-cortes/headlines-gta6.md.

## A regra principal: intenção, não palavra

Um corte viraliza pela **intenção** que cumpre para quem assiste. As palavras são só o sinal dessa intenção. Toda intenção tem a mesma forma:

**GATILHO** (o streamer declara ou percebe algo) → **TENSÃO** → **PAYOFF** (o resultado) → **REAÇÃO**

O corte bom começa no gatilho, sem preparação, passa pelo payoff e termina na reação.

| Intenção | O que o corte promete | Exemplo campeão | Peso v3 |
| --- | --- | --- | --- |
| funcionalidade_gameplay | uma função do jogo funcionando: o que dá pra fazer e como (app, mecânica, sistema, menu) | GTA 6 gameplay da MECÂNICA DO RASTREADOR (224 mil). Referência do Eduardo: @brmetaverso "o app tem 6 poses, 7 expressões e 17 filtros" | 1,00 |
| emocao_hype | emoção grande e verdadeira | DAVY JONES SE EMOCIONA COM LIVE PIX (214 mil) | 0,80 |
| treta_social | interação: amigo, chat, doação | Alan usando Tinder no GTA 6 (pro amigo) (60 mil) | 0,78 |
| critica_frustracao | confirma ou briga com a reclamação | EXPECTATIVA vs REALIDADE em GTA 6 (196 mil) | 0,72 |
| humor_identificacao | piada que todo mundo reconhece | QUANDO TODOS JOGAM GTA 6 MENOS VOCÊ (321 mil) | 0,72 |
| teste_curiosidade | responde "será que dá?" | Será que arrumaram essa geladeira? (909 mil) | 0,71 |
| caos_transgressao | faz o proibido e escala | Ladrão que rouba ladrão... (91 mil) | 0,70 |
| descoberta_detalhe | detalhe que quase ninguém viu | A rockstar não ia deixar essa passar (277 mil) | 0,69 |
| opiniao_debate | opinião forte que puxa comentário | Motivos pra você comprar um novo GTA VI (80 mil) | 0,67 |
| primeira_vez_reacao | reação real vendo pela primeira vez | ABRINDO O GTA 6 PELA PRIMEIRA VEZ! (49 mil) | 0,64 |
| falha_streamer | o streamer se dando mal | BISTECONE NÃO COMPROU O GTA 6 (93 mil) | 0,52 |

Medição: 795 Shorts de GTA 6 de 18/11/2026, com a intenção lida no título.

- **Cortes PT com intenção clara:** 16,3% passaram de 10 mil views.
- **Cortes PT sem intenção clara:** 1,6% passaram de 10 mil views, cerca de 10 vezes menos.
- **Em inglês:** 26% com intenção clara, contra 6,5% sem.

**Funcionalidade de gameplay** (intenção indicada pelo Eduardo em 18/11) foi a que mais rendeu. Teve a maior mediana de views (4.616) e a maior taxa de passar de 10 mil (33%). A amostra é de 36 cortes: 20 PT, com mediana de 4.048, e 16 EN, com mediana de 8.609.

Exemplos:
- "MECÂNICA DO RASTREADOR"
- "7 Things GTA 6 Lets You Do"
- "Daily Routine System"
- "JASON HOUSE TOUR"
- "TUDO que você precisa saber ANTES de jogar"
- "DÁ PRA PINTAR A CASA DO JASON"
- "Dá pra INVADIR CASAS?"

**Por que funciona:**
- é conteúdo de utilidade, que a pessoa salva e manda para o amigo (o reel de referência teve 21 envios para 232 curtidas);
- no lançamento, todo mundo quer saber o que o jogo tem e como faz.

**Sinais na live:**
- o streamer abre celular, app, menu ou mapa;
- fala "dá pra", "agora tem", "olha o que dá pra fazer", "como faz";
- testa a função e reage ("funciona de verdade", "que daora").

**Headline:** a funcionalidade com número concreto ("O APP TEM 6 POSES, 7 EXPRESSÕES E 17 FILTROS") ou "DÁ PRA {X} NO GTA 6".

**Diferença para descoberta_detalhe:** a descoberta mostra um detalhe de realismo e causa admiração. A funcionalidade mostra uma coisa que você pode fazer no jogo e como fazer.

A diferença entre as outras intenções ainda é pequena (pesos de 0,52 a 0,80). O que mais pesa é ter intenção. A curadoria refina os pesos todo dia.

**Validação na fala.** O `intencao.py` foi rodado na transcrição de dois campeões PT e achou o mesmo início e fim do corte real:
- **"Será que arrumaram essa geladeira?" (909 mil):**
  - intenção teste_curiosidade;
  - gatilho "momento da verdade, pra ver se eles corrigiram" aos 0 s;
  - payoff "Nããã!" aos 12 s;
  - fim aos 17,4 s; o corte real tem 17,3 s.
- **"A rockstar não ia deixar essa passar" (277 mil):**
  - intenção descoberta_detalhe;
  - gatilho "ele furou as costas no mato, não é possível?" aos 0 s;
  - payoff "fui o primeiro no mundo a ver esse detalhe" aos 20 s;
  - fim aos 24 s; o corte real tem 24,6 s.

## Como funciona

1. **Curadoria diária** (scheduled task "Curadoria diária de cortes (FutureCut)"). Roda todo dia às 23h47 (São Paulo), quando o dia já passou inteiro.
   - **O que faz:**
     - mede os Shorts e TikToks do nicho postados nas 24 h do dia;
     - lê a intenção de cada título;
     - transcreve os campeões e confere o arco gatilho → payoff → reação na fala;
     - olha os campeões quadro a quadro (headline, menu/app/HUD na tela, final na câmera).
   - **O que grava:**
     - `~/Downloads/FutureCut (app)/curadoria/dia/AAAA-MM-DD_*`: os dados brutos, as intenções e as transcrições do dia;
     - `curadoria/aprendizado.json`, que é o que o motor usa e ganha uma versão por dia;
     - `curadoria/headlines-gta6.md`, a biblioteca de headlines, com uma seção nova por dia;
     - o relatório `claude/curadoria-cortes/AAAA-MM-DD.md` no projeto.
   - **Referências do Eduardo:** ficam em `intencoes.<nome>.referencias` no JSON e a curadoria mantém sempre.
   - **O que não faz:** só mede e aprende. Não posta e não mexe em robôs, filas nem contas.
2. **O motor escuta a fala e lê a intenção.** O FutureCut já transcreve a live com Whisper, com o tempo de cada palavra.
   - `intencao.py` acha os arcos de intenção somando quatro coisas:
     - o gatilho falado;
     - o payoff ou a reação falada, incluindo risada, exclamação e vogal esticada;
     - a energia do motor (volume e risada);
     - opcionalmente, a IA local (Qwen), que confirma a intenção, os limites e escreve a promessa e a headline.
   - `aprendizado.py` dá os tipos de momento por palavra, o formato, a duração, as headlines e a prioridade de cada streamer.
3. **O motor usa isso para cortar.**
   - A nota do momento é a nota atual + o bônus da intenção + o bônus do aprendizado.
   - O corte começa no gatilho e termina na reação.
   - A headline promete a intenção.

## Arquivos (já no Mac)

| Arquivo | O que é | Quem mexe |
| --- | --- | --- |
| `FutureCut.app/Contents/Resources/app/intencao.py` | Arcos de intenção (gatilho → payoff → reação), 11 intenções, bônus, IA opcional, chat (novo, testado) | chat do FutureCut integra; não precisa editar |
| `FutureCut.app/Contents/Resources/app/aprendizado.py` | Momentos por palavra, formato, duração, headlines, streamers (novo, testado) | chat do FutureCut integra; não precisa editar |
| `FutureCut (app)/curadoria/aprendizado.json` | Aprendizado do dia (v3: chave `intencoes` com funcionalidade_gameplay) | só a curadoria diária |
| `FutureCut (app)/curadoria/coleta_youtube_dia.py` | Coleta de Shorts (API interna do YouTube: busca + player), ~30 s | curadoria |
| `FutureCut (app)/curadoria/classifica_titulos.py` | Intenção de cada título + taxa de 10 mil por intenção | curadoria |
| `FutureCut (app)/curadoria/transcreve.py` | Transcreve os campeões (faster-whisper, palavras com tempo) | curadoria |
| `FutureCut (app)/curadoria/ler_intencao.py` | Roda o `intencao.py` nas transcrições e mostra o arco | curadoria |
| `FutureCut (app)/curadoria/tiktok_coleta.js` | Coleta do TikTok interceptando a busca da própria página | curadoria |
| `FutureCut (app)/curadoria/termos.txt` | Termos de busca (PT e `en:`) | curadoria |
| `FutureCut (app)/curadoria/headlines-gta6.md` | Biblioteca de headlines | curadoria (só acrescenta) |

Os dois módulos procuram o JSON nesta ordem:
1. a variável `FC_APRENDIZADO`;
2. `~/Library/Application Support/FutureCut/aprendizado.json`;
3. `~/Downloads/FutureCut (app)/curadoria/aprendizado.json`;
4. ao lado do módulo.

Sem arquivo, `intencao.py` usa o padrão embutido (o do lançamento) e `aprendizado.py` volta vazio. Nos dois casos o motor segue funcionando.

## API

```python
import intencao as IN
arcos = IN.arcos(palavras, energia=curva_energia, passo=0.5)
# palavras: [{'w','s','e'}] ou [{'word','start','end'}]; energia: volume/risada a cada passo (opcional)
# -> [{'intencao': 'teste_curiosidade', 'ini': 0.0, 'gatilho': 0.64, 'pico': 12.1, 'fim': 17.4, 'confianca': 0.65,
#      'nota': 0.46, 'formato': 'historia', 'evidencias': ['gatilho: momento da verdade', 'exclamação: Nããã!'],
#      'secundarias': [], 'promessa': '...', 'texto': '...'}]
IN.curva_bonus(arcos, duracao, passo=0.5, maximo=20)  # somar à curva de nota do motor
IN.classificar(palavras, ini, fim, llm=qwen)          # qwen(prompt:str)->str; a IA confirma ou corrige as regras
IN.prompt_llm(palavras, ini, fim) / IN.ler_llm(texto)   # se o ganchos.py preferir chamar o Qwen por conta própria
IN.headline('funcionalidade_gameplay')               # {'moldes': [...], 'exemplos': [...], 'promessa': '...'}
IN.intencao_chat([{'t': 100.0, 'texto': 'como faz isso?'}])  # chat reagindo em massa a uma intenção

import aprendizado as AP
ap = AP.carregar()
ap.curva_bonus(palavras, duracao, passo=0.5)          # momentos por palavra (polícia, física, detalhe...)
ap.formato(palavras, ini, fim); ap.duracao_alvo('tiktok', 'historia'); ap.exemplos_gancho(12); ap.prioridade_streamer('alanzoka')
```

## Missão para o chat do FutureCut

Texto para colar no chat do FutureCut:

> **Missão: o FutureCut cortar por INTENÇÃO e aprender com a curadoria diária.**
>
> Leia o doc do projeto `claude/futurecut-cortes-em-alta.md`. Já existem dois módulos novos e testados, que não precisam ser editados:
> - `app/intencao.py`: acha na fala o arco gatilho → payoff → reação de cada intenção (11 intenções, incluindo funcionalidade de gameplay).
> - `app/aprendizado.py`: momentos por palavra, formato, duração, headlines e streamers.
>
> A curadoria grava `curadoria/aprendizado.json` todo dia às 23h47. Integre assim, sem quebrar o que já funciona, e suba a versão quando terminar:
>
> 1. **motor_corte, intenção primeiro**
>    - Em cada análise, rode `arcos = intencao.arcos(palavras, energia=<curva de volume/risada do motor>, passo=<passo do motor>)`.
>    - Cada arco vira um candidato a corte com início = `ini` (o gatilho) e fim = `fim` (a reação).
>    - Some `intencao.curva_bonus(arcos, duracao, passo)` à curva de nota.
>    - Trecho sem intenção clara perde prioridade: nos dados, 1,6% desses cortes passam de 10 mil, contra 16% dos que têm intenção.
>    - Mostre na tela do corte a intenção e as evidências (ex.: "funcionalidade — gatilho 'dá pra', payoff 'funciona de verdade'").
> 2. **IA confirma a intenção**
>    - Nos 5 melhores arcos, chame `intencao.classificar(palavras, ini-10, fim+5, llm=<função que chama o Qwen do ganchos.py>)`.
>    - A IA confirma ou corrige a intenção e os limites, e devolve a promessa e a headline.
> 3. **Palavras como sinal extra**: some também `aprendizado.carregar().curva_bonus(palavras, duracao, passo)`, limitando o total de bônus a 20 e convertendo para a escala da nota.
> 4. **Duração e formato**
>    - Use o formato do arco (`piada` ou `historia`) e `ap.duracao_alvo(destino, formato)`:
>      - TikTok história: 60 a 75 s, para monetizar;
>      - piada: 15 a 20 s;
>      - Shorts história: 60 a 90 s.
>    - Se o arco for mais curto que o alvo, estenda pela reação e pelo contexto colado, nunca com preparação antes do gatilho.
>    - O final fica 1,5 a 3 s depois do pico e termina com 2 s na câmera do streamer.
> 5. **ganchos.py: a headline promete a intenção**
>    - Use `intencao.headline(intencao)['moldes']` e `['exemplos']`, junto com `ap.exemplos_gancho(12)`, como exemplos (few-shot) no prompt do Qwen.
>    - Na funcionalidade, a headline leva o número concreto (ex.: "O APP TEM 6 POSES, 7 EXPRESSÕES E 17 FILTROS").
>    - Molde visual: 2 linhas em CAIXA ALTA amarela + 1 linha branca entre parênteses, do quadro 0 até 3,5 s.
> 6. **radar.py (Em alta)**: multiplique a nota de cada live por `ap.prioridade_streamer(nome)`.
> 7. **Chat da live**: se o FutureCut lê o chat, some `intencao.intencao_chat(mensagens)` e `ap.momentos_chat(mensagens)` como sinais.
> 8. **Aba nova "Cortes em alta"**, ao lado de "Em alta"
>    - Lê `curadoria/dia/` do dia mais recente: os arquivos `_youtube.json`, `_intencoes.json` e `_tiktok.txt`.
>    - Mostra os cortes que mais bombaram: rede, views, views por hora, duração, conta, título e **intenção**.
>    - Mostra também o ranking das intenções do dia, os streamers da vez e as headlines campeãs.
>    - Cada item tem o botão **"Replicar momento"**:
>      1. acha a live ou o VOD original do streamer na hora aproximada do post;
>      2. transcreve o trecho;
>      3. localiza o arco da mesma intenção com `intencao.arcos`;
>      4. faz o nosso próprio corte, com a nossa identidade e a headline no molde.
>    - Nunca baixar nem repostar o corte de outro canal.
> 9. **Depois (fase 2)**: detecção visual nos quadros, para achar intenção que o streamer não narra.
>    - Exemplos: menu, app ou celular aberto (funcionalidade), estrelas de procurado no HUD (caos), batida, queda, NPC.
>
> **Regras**
> - Não mexa em `curadoria/`, que é da rotina diária.
> - `intencao.py` e `aprendizado.py` podem ser lidos e importados.
> - Teste com um VOD curto antes de subir a versão.

## Limites que continuam valendo

- Nada de repostar vídeo de outro criador. "Replicar" significa recortar o momento da live ou do VOD original do streamer, com a nossa edição.
- O TikTok só paga vídeo original com mais de 1 min (Creator Rewards). Por isso a história deve ter 60 a 75 s no TikTok.
- A curadoria precisa do Mac ligado e do app do Claude aberto às 23h47. Se não estiverem, ela avisa e não roda naquele dia.
- A transcrição dos campeões roda na máquina virtual do Mac, sem GPU, com o modelo small, e leva cerca de 1 s por segundo de áudio. Se travar, a curadoria pula essa parte e avisa.
