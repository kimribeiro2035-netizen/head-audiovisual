---
tags: [ia-video, biblioteca, referencias, ferramenta, saude, imobiliario, automotivo, gox]
criado: 2026-10-07
fonte: claude-project-vmf
---

# Biblioteca de Referências por nicho (saúde, imobiliário, automotivo) e por cliente (GoX)

Ferramenta única para guardar reels de referência por nicho e por cliente, listar concorrentes, aprovar ou excluir cada vídeo e ligar as referências à demanda que precisa delas. Feita em 06 e 07/10/2026, a pedido do Eduardo.

## Onde está

| O quê | Onde |
|---|---|
| A ferramenta (cópia de uso) | `~/Downloads/Biblioteca de Referências.html`, aberta no Chrome |
| Cópia no Obsidian | cofre PRIVATE, `05-CONHECIMENTO/IA Vídeo/biblioteca-de-referencias-por-nicho/` |
| Arquivos de montagem | mesma pasta do cofre, `biblioteca-de-referencias-fonte.zip` |
| Notas das coletas | `coleta-reels-saude-e-estetica`, `coleta-reels-imobiliario`, `coleta-reels-automotivo` (pasta acima) e `referencias-gox-captacao-yasmin-e-thiago` (em `01-CLIENTES/GoX/04 · Referências/`) |
| Memória | `99-MEMORIA-CLAUDE/ia_video_biblioteca_de_referencias_por_nicho.md` (no cofre) |
| Decks antigos | `~/Downloads/Deck Purosangue.html` e `Deck Transformação.html` (continuam valendo, com Aprovar e Excluir) |
| Ligação com o menu game car | `claude/altera-garage-reels.md` |

Não foi publicada no claude.ai de propósito: lá o Instagram não deixa embutir o vídeo, e o Eduardo pediu três vezes para assistir dentro da ferramenta.

## O que tem dentro (07/10/2026)

| Campo | Coleta | Vídeos | Perfis |
|---|---|---|---|
| Saúde e estética | Estética e saúde, 06/10/2026 | 109 | 101 |
| Imobiliário | Vídeo imobiliário, 07/10/2026 | 83 | 75 |
| Automotivo | Ferrari Purosangue (05/10) e Transformação de carro (06/10) | 94 + 82 | 144 |
| **GoX** (cliente) | Captação Yasmin e Thiago, 02/10/2026 | 5 | 5 |
| **GoX** (cliente) | Conteúdo para o Assinaturas e estáticos para os três perfis, 07/10/2026 | 108 vídeos + 132 imagens | 222 |

Dos 368 vídeos dos três nichos, 292 tocam dentro da ferramenta, 56 abrem o Instagram ao dar play e 20 não deixam embutir (aparecem como link). Os 5 da captação da GoX tocam. Dos 108 vídeos da coleta de conteúdo da GoX, 91 tocam, 14 abrem o Instagram e 3 são só link. Total em 07/10/2026: 481 vídeos e 132 imagens paradas.

## Campo da GoX (07/10/2026)

Pedido do Eduardo: "adiciona biblioteca de reels as reels do projeto de captação, gere um campo só pra GoX".

- A GoX aparece na barra de cima depois dos nichos, com o rótulo "cliente" e a cor azul-clara da marca (`#a8d6fb`). No `nichos.json` é um campo com `"cliente": true`.
- Entraram as cinco referências de `claude/gox-captacao-yasmin-e-thiago.md`: VW Passat (`DQrmTipkivs`), Mercedes-AMG GLC 43 (`DanhF4GxuHe`), Porsche 911 (`DbvRXfGTId4`), BYD Song Plus (`DaECoEkvOU2`) e Zeekr (`DM8n9NAO4jv`).
- Os tipos são os pilares do planejamento: Marca, Drive, Explore, Rent.
- Os cortes são os do storyboard do projeto (111 takes, lidos de `REFSB` na página do storyboard), não os do medidor de cor. O medidor achou menos cortes nos vídeos escuros de detalhe (14, 7 e 20 planos contra 22, 12 e 23 do storyboard).
- Views, curtidas e comentários lidos no Instagram em 07/10/2026: 3,0 mi · 430 mil · 268 mil · 26 mil · 171 mil views, na ordem 01 a 05.
- A demanda **Captação Yasmin e Thiago** já vem criada, com as cinco referências, a lista dos reels da Yasmin e os links do briefing e do storyboard. Demanda de fábrica fica em `_demandas` no `nichos.json`, entra uma vez só (lista `sem` no estado) e não volta se o Eduardo apagar.
- Com menos de 8 vídeos num campo, a tela mostra "sem veredito" no lugar da comparação com a mediana, e o filtro Fortes fica vazio.
- Ainda fora: os 81 reels de `claude/gox-biblioteca-de-reels.md` (coleções Car studio e Car 2026). Entram se o Eduardo pedir; precisam dos códigos do Instagram, pela API da coleção salva.

## Coleta de conteúdo e de estáticos da GoX (07/10/2026)

Pedido do Eduardo: referências de conteúdo para o Instagram da GoX Assinaturas e posts estáticos para Assinaturas, Franquias e Invest, com o Pinterest buscado pelo modelo de design GoX. Detalhe completo, achados e parte técnica em `claude/gox-coleta-conteudo-e-estaticos.md`.

- O campo GoX passou a ter sete coletas: Captação, Conteúdo · Assinaturas (108 vídeos), Estáticos · Assinaturas, Franquias e Invest (30, 32 e 24 pins), Elementos e texturas (13 pins) e Estáticos · Instagram do setor (33 posts).
- A página ganhou imagem parada: pin pelo player do Pinterest e post pelo player do Instagram. Pin não tem views nem curtidas; a carta mostra só o formato.
- Tipos novos no campo: Tipografia e foto, Número e gráfico, Carro em destaque, Pessoa e depoimento, Elemento 3D e textura, Grade e carrossel, Capa de reels. Os vídeos continuam nos pilares.
- Marcas em grupos (perfil, formato, vídeo, origem, modelo de design). O seletor de tipo e as marcas mostram só o que existe na coleta escolhida; Fortes e Tocam aqui somem quando a coleta só tem imagem.
- Padrões: a tabela por tipo conta só vídeo, e há uma tabela separada de imagens por tipo e por origem.
- O endereço aceita a coleta: `#gox/refs/est-franquias` abre direto no bloco.

## O que a ferramenta faz

- **Referências**: uma carta por vídeo com o player do Instagram, views, engajamento, duração e ritmo. Aprovar, Detalhes, Excluir (com Restaurar). Filtros: tipo, Fortes, Aprovadas, Não assistidas, Tocam aqui, marcas do campo, busca. Adicionar por link.
- **Concorrentes**: perfis por campo; os sem vídeo na biblioteca ficam "sem coleta" e entram no botão Copiar pedido de coleta.
- **Demandas**: nome, cliente, o que precisa; referências ligadas; leitura do que elas têm em comum (com 3 ou mais); Copiar briefing.
- **Padrões**: números do campo e tabela por tipo, comparados com a mediana.
- **Salvar cópia / Abrir cópia**: arquivo `biblioteca-de-referencias.json` com concorrentes, demandas e marcações.

## Onde o estado fica

No `localStorage` do navegador:

- `biblioteca-referencias-v1`: `{conc:{campo:[{p,nota,em}]}, links:[{c,n,p,nota,tipo,em}], dem:[{id,n,nome,cliente,pedido,refs,em}], sem:[ids das demandas de fábrica já postas]}`.
- Uma chave por coleta, no formato dos decks, `{vistos:{}, esc:[aprovadas], exc:{excluídas}}`: `deck-saude-v1`, `deck-imobiliario-v1`, `deck-purosangue-v1`, `deck-transformacao-v1`, `deck-gox-captacao-v1`, e as seis da coleta da GoX de 07/10 (listadas em `claude/gox-coleta-conteudo-e-estaticos.md`). As de carro são as mesmas dos decks em HTML e do módulo do Altera Garage.
- Links colados pelo Eduardo: `bib-suas-<campo>-v1`.

Trocar o arquivo por uma versão nova não apaga nada disso.

## Como montar de novo

O HTML é uma página só. Os dados estão no objeto `BIB`, dentro do próprio arquivo: dá para extrair dali se o zip sumir.

No zip: `bib/modelo.html` (a página com o marcador `/*BIB*/null`), `bib/nichos.json` (campos, tipos, marcas, achados, método, listas de player e demandas de fábrica), `bib/data_saude.js`, `bib/data_imob.js`, `bib/data_gox.js`, os seis `bib/data_gox_*.js` da coleta de 07/10, `site/data.js` (Purosangue), `site/data_transf.js` (Transformação) e `bib/build.py`:

```
cd bib && python3 build.py "../saida/Biblioteca de Referências.html" DD/MM/AAAA
```

Testes: `teste/b1.js` (duas larguras: aprovar, excluir, ficha, concorrente, demanda, briefing, padrões, link, persistência), `teste/b3.js` (medidas da carta), `teste/b4.js` (player por nicho) e `teste/b5.js` (campo da GoX, demanda de fábrica, estado antigo preservado). `teste/b6.js` cobre as coletas novas da GoX (pins, posts, marcas por coleta, ficha, padrões) e `teste/b7.js` o endereço com a coleta. Tudo passou sem erro de página em 1440 e 400 px.

Para um campo novo: acrescentar o bloco em `nichos.json`, o arquivo de dados e a entrada em `_dados`. Cliente leva `"cliente": true`.

## Como a coleta é feita

Tudo roda dentro de uma aba do Instagram no Chrome logado do Eduardo (ele escolhe o navegador na tela de confirmação; o dele se chama `kimribeiro`).

1. **Busca**: `/api/v1/fbsearch/web/top_serp/?query=…` com o cabeçalho `X-IG-App-ID`, duas páginas por termo. Para um vídeo já conhecido, `/api/v1/media/<pk>/info/` (o `pk` sai do código em base 64).
2. **Seleção**: os mais vistos, os mais engajados com pelo menos 100 mil views e os mais vistos das buscas do recorte pedido (premium, IA, 3D). Depois, triagem pela legenda e pelos quadros.
3. **Medição**: baixar o MP4 pela página de embed, ler as tabelas do arquivo e decodificar com WebCodecs. Corte = diferença de histograma de cor acima de 0,32 entre quadros alternados, com pelo menos 0,3 s do corte anterior. Cor média em 24 fatias. Tira de 12 quadros por vídeo.
4. **Leitura**: tiras vistas por captura de tela, cinco por tela. Daí saem o tipo, as marcas e o resumo.
5. **Player**: buscar `/reel/<código>/embed/` sem credenciais. `EmbedBrokenMedia` = não embute (vai para `semPlayer`); sem `video_url` = o play abre o Instagram (vai para `fora`).

Lições desta rodada:

- Aba em segundo plano tem os temporizadores travados. Não usar `setTimeout` para esperar: disparar a fila sem aguardar e consultar o estado em outra chamada.
- Três filas em paralelo medem um vídeo a cada 3 segundos.
- Se o Mac dormir, as buscas falham com "Failed to fetch" e a extensão desconecta. A aba guarda o que já foi medido: basta reconectar o mesmo navegador e reenfileirar.
- Atributo `data-nicho` no `<html>` fazia todo clique trocar de nicho, porque o tratador de clique procurava `[data-nicho]` no ancestral. O tema usa `data-tema`.
- `showModal()` foca o primeiro elemento focável, que era o iframe do Instagram, e aí o Esc não fechava. O foco vai para o botão Fechar.
- O medidor de cor conta menos cortes em vídeo escuro de detalhe. Quando existe decupagem take a take, vale a decupagem.

## O que a coleta mostrou

**Saúde e estética** (109 vídeos; mediana de 889 mil views, 2,0% de engajamento, 12,6 s):

- 7 dos 10 mais vistos são dica do especialista, e 7 dos 10 são plano único.
- O formato de apontar (o dedo sobe, surgem a foto do problema e o produto) aparece em 8 vídeos, com mediana de 1,6 milhão de views.
- Humor engaja mais: 3,2% na mediana; 6 dos 10 de maior engajamento.
- Acabamento premium (27 vídeos): 1,2 s por plano, 408 mil views na mediana. Serve para marca, não para alcance.
- Fala longa para a câmera (13 vídeos, 50 s): 559 mil views e 1,1% de engajamento.

**Imobiliário** (83 vídeos; mediana de 1,8 milhão de views, 4,2% de engajamento, 25,6 s):

- Tour é o tipo com mais vídeos (21) e está em 5 dos 10 mais vistos.
- Os 3 vídeos de obra entre os 10 mais vistos são feitos com IA e não têm corte.
- Vídeo com IA que oferece o prompt tem 2.909 comentários na mediana, contra 843 do nicho.
- Referências diretas para o Núcleo Imobiliário, com o lote marcado em luz e o prédio subindo dentro: @oyohanbernardo, @jayupfilms, @montani3d (3 vídeos), @egb.content, @brad.ziemer e @wallstreet.corporate.

**Automotivo**: ver `claude/purosangue-deck-de-referencias.md` e a nota `coleta-reels-automotivo` no cofre.

**GoX, coleta de 07/10** (108 vídeos; mediana de 515 mil views, 4,9% de engajamento, 20,8 s): empresa de assinatura ou locação alcança pouco (38 vídeos, 61 mil views); som do carro engaja mais (14 vídeos, 920 mil views, 8,8%); sem rosto alcança o dobro de com rosto; escolha de carro e entrega são formatos prontos. Ver `claude/gox-coleta-conteudo-e-estaticos.md`.

**GoX, captação**: as duas referências mais vistas são as de som, sem rosto (01 e 02). As três sem rosto cortam a cada 1,1 a 1,3 s; as duas com rosto, a cada 2,0 s. São só cinco vídeos: formato, não padrão.

## Em aberto

- O Eduardo ainda não listou os concorrentes de cada campo.
- A coleta do imobiliário foi feita sem pedido por escrito, para o nicho não nascer vazio. Confirmar o recorte com ele.
- Os 81 reels da biblioteca de reels da GoX não estão no campo da GoX.
- Retenção não é pública; áudio e música não foram lidos.
- A coleta por concorrente (reels de um perfil específico) ainda não foi feita: vai precisar da página do perfil, não da busca. Em 07/10 o feed de @goxassinaturas e @goxfranquias também não pôde ser lido.
- GoX: falta o Eduardo aprovar e excluir nas coletas novas, e decidir o tom do Invest (dourado, menos dourado ou platina).
