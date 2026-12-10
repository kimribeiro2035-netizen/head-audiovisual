---
tags: [motion, referencias, biblioteca, behance, pinterest]
criado: 2026-10-12
fonte: claude-project-vmf
---
# 🎞️ Coleta de motion design institucional (Behance e Pinterest)
> 104 projetos do Behance e 238 pins de vídeo do Pinterest sobre motion design institucional: apps, tipos de animação, transição, tipografia, posicionamento de letras, SFX e elementos. Campo **Motion design** da Biblioteca de Referências.

Pedido do Eduardo em 12/10/2026: "faça também uma coleta de motion design institucional, aplicativos, tipos de animação, transição, tipográfica, design de posicionamento de letras, sfx, elementos. procure no pinterest, behance, reels". Os reels ficaram para quando o Instagram estiver logado no Chrome usado.

Abrir: `Downloads/Biblioteca de Referências.html`, no Chrome, campo **Motion design**. O endereço `#motion/refs/beh` abre nos projetos e `#motion/refs/pin` nos pins.

---

## O que entrou

| Coleta | Itens | De onde |
|---|---|---|
| Projetos · Behance | 104 | 18 buscas, 1.131 projetos lidos, escolhidos pela capa e pelo tema entre os mais apreciados |
| Pins de vídeo · Pinterest | 238 | 20 buscas, 877 pins lidos, 275 de vídeo |

Os tipos, nos dois blocos: institucional e explainer (76), tipografia em movimento (81), elementos, formas e 3D (60), interface e app (43), logo e marca (36), transição (17), títulos e abertura (13), som e SFX (11), showreel (5).

## O que dá para ler

- **Dois blocos, dois usos.** O Behance é a referência de acabamento: o projeto inteiro, com vídeo e pranchas, dos estúdios mais apreciados. O Pinterest é a referência rápida: um movimento por pin, que toca na hora dentro da página.
- **Tipografia em movimento é o maior tipo nos dois.** O que mais se repete: a palavra entra em blocos, o peso muda de leve para pesado no meio da frase, a letra se estica ou se empilha antes de parar.
- **Interface e app.** Os que convencem mostram o aparelho inteiro com a tela animando dentro, e trocam de tela por zoom ou deslizar, não por corte seco.
- **Logo e marca** é o tipo mais apreciado do Behance (mediana de 2,6 mil apreciações, o dobro do campo). As coleções de animação de logo mostram dez revelações em um minuto.
- **Transição** no Pinterest é quase toda tutorial de After Effects ou Premiere: serve para copiar o mecanismo, não o estilo. A marca **Tutorial ou template** filtra.
- **Som e SFX.** No Behance, projetos de desenho de som com o som desenhado junto do movimento; no Pinterest, pacotes de efeito para edição.
- **Institucional e explainer.** Os projetos de empresa grande (Microsoft, Google, IBM, Nornickel, AutoStore) usam formas simples da identidade, uma cor por cena e texto curto que entra com o movimento.

## Números

- Behance: mediana de 15,8 mil views e 1,3 mil apreciações por projeto. Views e apreciações estão em cada carta.
- Pinterest não mostra views nem curtidas; os pins têm só duração (mediana de 15 s) e formato.
- Sem reel ainda, o campo não tem mediana de views nem veredito: a aba Padrões diz isso em vez de mostrar número.

## Como foi feito

- Behance pela API interna do site (GraphQL de busca), no Chrome do Eduardo, sem login. O projeto aparece pelo player oficial do Behance (capa com play; o vídeo e as pranchas abrem lá). Um projeto (36 Days of Kinetic Type) não deixa embutir e ficou de fora.
- Pinterest pela busca interna, sem login. O pin de vídeo toca no player oficial do Pinterest.
- Nada foi copiado para a página: só os players e os números.

## Pendências
- [ ] Reels de motion design do Instagram: coletar quando o Instagram estiver logado no Chrome ligado ao Claude.
- [ ] Eduardo aprovar e excluir, por coleta.
- [ ] Decidir se o campo Motion vira campo de nicho fixo ou se as peças vão para o cliente que pediu.

## Relacionadas
- `biblioteca-de-referencias-por-nicho` · `coleta-gox-conteudo-e-estaticos` · `coleta-reels-automotivo`
- `ia_video_biblioteca_de_referencias_por_nicho` (memória)

## Para refazer ou ampliar (técnico)

- Dados: `bib/data_motion_beh.js` (104 projetos) e `bib/data_motion_pin.js` (238 pins), gerados por `motion/final.py` a partir de `motion/beh_sel.txt` e `motion/pin_sel.txt` (seleção por índice e tipo). Campo `motion` em `bib/nichos.json`, com as coleções `beh` e `pin`. Tudo no `biblioteca-de-referencias-fonte.zip` do cofre.
- Linha do Behance: código = id do projeto, views em `views`, apreciações em `curtidas`, origem `'beh'`, tamanho `404x316`. Linha do pin de vídeo: duração em décimos de segundo no campo de duração, origem `'pin'`.
- Página: tipo `beh` é item fixo com `bv` (views) e `ba` (apreciações); player `https://www.behance.net/embed/project/<id>?ilo0=1` em 404×316, escalado pela largura da carta; carta mostra Views e Apreciações; ficha mostra "projeto do Behance". Pin de vídeo mostra "vídeo de N s". Padrões sem vídeo mostram o aviso "sem views" em vez dos indicadores. Tema `motion` roxo (`#b48cff`).
- Behance: `/v3/graphql` com `x-bcp` (cookie `bcp`) e `x-requested-with: XMLHttpRequest`; query `search(query:$q, type:PROJECT, first:48, after:$after)` com `nodes{... on Project{id name slug url stats{appreciations{all} views{all}} covers{size_404{url}} owners{username} fields{label} tags{title}}}`. Introspecção é bloqueada; `/search/projects?search=` em JSON volta vazio. O embed falha para alguns projetos só no cliente (a resposta do servidor é igual): conferir por captura de tela com iframes em grade.
- Pinterest: a mesma busca interna da coleta da GoX funciona sem login; o campo `videos.video_list` indica pin de vídeo e traz a duração.
- Chaves de marcação: `deck-motion-behance-v1`, `deck-motion-pinterest-v1`.
- Marcas: origem `B` Behance, `P` Pinterest, `R` reels; formato `V` vídeo, `E` imagem; `t` tutorial ou template; `b` do Brasil.
- Buscas do Behance: motion design app, app motion design ui animation, motion graphics institucional, corporate motion graphics, brand motion design, kinetic typography, typography animation, motion design transitions, logo animation, motion branding, ui animation microinteraction, motion design 3d elements, sound design motion sfx, explainer video motion design, institutional video motion graphics, vídeo institucional motion, motion design showreel 2026, title design typography motion.
- Buscas do Pinterest: motion design app, app ui animation, motion graphics corporate video, vídeo institucional motion design, motion design institucional, kinetic typography, typography animation motion, text animation reveal, motion design transitions, logo animation reveal, motion graphics elements shapes, 3d motion design elements, sound design sfx motion, brand motion identity, motion design title layout, letras posicionamento design tipografia, motion graphics explainer, animated infographic motion, motion design storyboard frames, after effects transition.
