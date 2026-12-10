---
tags: [futurecut, missao, postagem, fila, layout, curadoria]
data: 2026-11-19
---

# Missão para o chat do FutureCut: 19/11/2026, 00h

O Eduardo mandou estes pedidos ao chat da curadoria por engano, às 23h54 e às 23h55 de 18/11. A curadoria não mexe no app, então a missão abaixo vai para o chat do FutureCut. Os números são da fila do app às 00h05 (lidos por `GET /api/projetos` e `GET /api/projeto/<id>`, só leitura).

## Como está a fila (18/11)

| | Cortes |
| --- | --- |
| Feitos hoje (11 lives) | 1.039 |
| Já saíram e foram apagados | 24 (14 postados) |
| Na fila das 3 redes | 704 |
| Fora da fila | 311 |
| Sem título | 172 |
| Com 60 s ou mais | 0 (813 entre 20 e 40 s) |

- **Por streamer:** Bistecone 258, alanzoka 239, Gameplayrj 224, brino 82, DavyJones 79, JonVlogs 75, kosky 58.
- **Ritmo:** cerca de 5 posts por hora, contra cerca de 150 cortes por hora. O TikTok leva de 4 a 5 minutos por post.

## Comparação com o que viralizou hoje (curadoria)

- **Títulos repetidos e genéricos.** De 843 cortes com título, 613 repetem o título de outro corte. As palavras que mais aparecem são APRONTANDO (216), CHAT (164), CONSEGUIU (128), SURTOU (125) e LEVOU SUSTO (104). 72% começam pelo nome do streamer, 1% tem número e 2% têm pergunta. Os campeões do dia prometem uma coisa concreta: "Será que arrumaram essa geladeira?" (909 mil), "A MECÂNICA DO RASTREADOR" (224 mil), "NÃO ROUBE UM AVIÃO JUMBO". Nos Shorts PT, só 1,6% dos títulos sem intenção clara passaram de 10 mil views. Com intenção clara foram 16%.
- **Duração.** Nenhum corte tem 1 minuto, e o TikTok só paga acima de 1 minuto. No TikTok BR, a faixa que mais passa de 100 mil é a de 40 a 90 s.
- **Streamers.** Bistecone, Gameplayrj e brino geraram 564 cortes, mas são os de menor rendimento por corte no estudo. alanzoka, DavyJones e Piuzinho rendem mais por corte.

## Texto para colar no chat do FutureCut

> **Missão de 19/11 (o Eduardo mandou estes pedidos por engano para o chat da curadoria).** Dados e contexto: doc do projeto `claude/futurecut-missao-2026-11-19.md`.
>
> **1. Hoje: postar os cortes de 18/11 (prioridade máxima)**
> - **O problema:** são 1.039 cortes, 704 na fila e só cerca de 5 posts por hora. Clipar e postar precisam andar no mesmo ritmo.
> - **Ritmo por conta (regra do Eduardo):**
>   - **Instagram @futuregamesbr_** é conta de teste. Sem limite: terminou um post, começa o próximo.
>   - **TikTok @futuregamesbr_** é conta nova, de teste. Sem limite, postando sem parar.
>   - **YouTube @VMFUTURE** precisa "estar pipocando". Suba o ritmo. Quando o YouTube avisar o limite diário de envio, pause só o YouTube até o dia seguinte.
>   - **TikTok @videomakerdofuturo** é a conta principal. Precisa de curadoria para não ser bloqueada: só os melhores, num ritmo seguro.
> - **As contas principais recebem só os de maior chance de viralizar.** A nota combina intenção, nota do corte e prioridade do streamer: use `intencao.py` e `aprendizado.py`, conforme `claude/futurecut-cortes-em-alta.md`. As contas de teste recebem o resto, em ordem dessa nota.
> - **Vazão:**
>   - um robô por conta trabalhando em paralelo, cada um com seu perfil de navegador;
>   - o post de uma rede não espera as outras;
>   - o arquivo final (vídeo + título + capa) fica pronto antes da vez do post;
>   - a fila anda pela nota, não pela idade.
> - **Previsão para o Eduardo:** diga quantos sobem por hora com isso e a que horas a fila de hoje termina. A 4 a 5 minutos por post, cada conta faz cerca de 13 por hora. Se não der para subir todos hoje, sobem primeiro os melhores.
> - **Títulos repetidos (613 de 843):** antes de postar, gere de novo o título de cada corte com título repetido ou genérico (APRONTANDO, O CHAT SURTOU, LEVOU SUSTO, GOSTA DE). O título novo promete a intenção concreta do momento. Isso vale pelo menos para as contas principais; nas de teste, nunca repita o mesmo título na mesma conta. Os 172 cortes sem título também ganham título.
>
> **2. Título e legenda**
> - O título fica na tela **do início ao fim** do vídeo, não só no começo, porque segura a retenção.
> - O título fica numa faixa reservada só para ele. **A legenda nunca passa por cima do título.** Hoje isso acontece em muitos cortes.
> - Os cortes que ainda vão ser postados saem já com o layout novo: renderize de novo antes do post.
>
> **3. Lives e projetos**
> - **Apagar o projeto de uma live não apaga os cortes dela.** Um corte só pode ser apagado depois de postado em todos os destinos.
> - **Live que acabou sai da lista,** junto com as que estão "esperando live". Nada volta a clipar sozinho.
> - A clipagem só começa por ação do Eduardo: escolher a live e clicar em "Clipar" ou "Clipar agora". A partir de amanhã, as novas clipagens começam só assim, pela aba Em alta.
>
> **4. Tela de Postagens**
> - No topo do app fica só "X cortados".
> - Na aba Postagens, a primeira coisa é a **headline**: o título do post, do jeito que vai sair sobre a headline.
> - Logo abaixo vem a **análise**:
>   - posts feitos;
>   - cortados;
>   - postados por conta (cada conta);
>   - na fila;
>   - **quantos serão postados nos próximos 60 minutos**, por conta.
>
> **5. Motor e conteúdo (depois de normalizar a postagem)**
> - Integre a missão de `claude/futurecut-cortes-em-alta.md`:
>   - cortar por intenção;
>   - headline que promete a intenção;
>   - aba "Cortes em alta".
> - **Duração:** nenhum corte de hoje passou de 40 s com folga, e nenhum chegou a 60 s. Faça os cortes de história com 60 a 75 s para o TikTok monetizar, e as piadas com 15 a 20 s.
> - **Streamers:** priorize alanzoka, DavyJones, Piuzinho e Paulinho o Loko. Bistecone, Gameplayrj e brino vão para as contas de teste.
> - **Próximo passo do produto:** o FutureCut é uma ferramenta de geração de conteúdo automatizado, não só de corte. Além dos cortes, ele deve postar curiosidades, funcionalidades de gameplay e notícias do nicho GTA 6. A curadoria diária (23h47) entrega no relatório do dia as pautas desses posts e as intenções em alta. O aprendizado em `curadoria/aprendizado.json` é atualizado todo dia.
>
> Quando terminar cada parte, mande ao Eduardo o número de posts por hora antes e depois.

## O que a curadoria já fez (sem mexer no app)

- **`curadoria/aprendizado.json`**: `headline.mostrar_s` agora é `"inteiro"`, com a regra do Eduardo, que é título do início ao fim e legenda nunca por cima. Também passou a evitar títulos genéricos repetidos. O estudo do lançamento tinha medido o título entre 0 e 3,5 s nos campeões, mas a regra que vale é a do Eduardo.
- **A curadoria diária passa a comparar os nossos cortes do dia com os campeões do mercado.** Ela lê a fila do app só pela API de leitura e entrega pautas de posts que não são corte (curiosidade, funcionalidade, notícia).
