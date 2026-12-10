# Motor Motion SaaS (VMF), 27/11/2026

Pedido do Eduardo (27/11, 06:47): "outro motor de motion: Motion SaaS". Referências: promo do Framer (@auxestudios.co, enviada 2x, arquivos idênticos), promo do Lovable (@beemx.studio, gravada de um monitor), 2 reels do Instagram (não abrem daqui; provavelmente os mesmos dois) e um pin do Pinterest (pin.it/6CtckAhOx) que **fica para abrir no Mac do Eduardo** quando ele ligar.

Depois, no mesmo dia, entraram mais três referências, cada uma virou um pacote do motor (seções abaixo): **Future Tech** (10:35), **Design Agente** (11:07, "quero um pra luna nesse motor pra anúncio") e **Tipografia Cinética** (11:15, "essa referência no motor de Motion Sass").

- **Código:** Drive `motor-saas-vmf.zip`, file ID `1jdnERxO8gY8HjcFUgb_Z_sDLIBnCAs-n` (versão de 11:51, com os três pacotes novos e as fontes; a anterior, `12H1tZM8CV_mtJxjlYMSDmfT1H0ibZgsh`, foi para a lixeira). Os ícones dos gatos não vão no zip: `assets/luna/BAIXAR.txt` tem o comando para baixar do site de marca.
- **Testes enviados no chat:**
  - `motion_saas_futurecut.mp4` (07:10): promo do FutureCut, 26 s, 16:9, trilha sintetizada a 132 BPM, 80 efeitos, 2 viradas com 0,40 s de silêncio, −14,2 LUFS.
  - `motion_saas_luna.mp4` (07:44, pedido "faz um da Luna"): 26 s, 16:9, 128 BPM, 87 efeitos, −14,2 LUFS. Plano `planos/luna.json`.
  - `luna_future_tech.mp4` (11:28): 38 s, 16:9, 78 BPM, som cinematográfico, −15,5 LUFS. Plano `planos/luna-futuro.json`.
  - `luna_anuncio_design_agente.mp4` (11:43): anúncio 9:16, 42 s, 118 BPM, 200 efeitos, −14,2 LUFS. Plano `planos/luna-agente.json`.
  - `luna_tipografia_cinetica.mp4` (11:51): 9:16, 27 s, 130 BPM, −15,7 LUFS. Plano `planos/luna-tipo.json`.
- **Pendente:**
  - ver o pin do Pinterest no Mac;
  - trocar a trilha sintetizada por música de verdade (Future Sound ou biblioteca);
  - render final com `--n=2` (desfoque de movimento);
  - decidir se a tipografia cinética pode misturar serifas na Luna (a regra é uma palavra serifada por peça).

## Luna (planos/luna.json)

Copy tirada do institucional aprovado (`claude/luna-institucional-copy.md`):
1. "Todo negócio começa com uma *ideia*."
2. "Contratar? / Ou fazer / tudo *sozinho*?"
3. silêncio + "Agora tem *outro* jeito."
4. silêncio + logo no escuro: "Um time de inteligência *artificial*."
5. "Você *pede*." com o prompt "Cria os posts da semana da agência".
6. Cursores dos gatos (Luna, Pipa, Bento, Mia, Tom, com avatar e cor) escrevem "a Luna divide as tarefas".
7. "Nove gatos. Um *time*." com os 9 ícones em fila, cada um na sua cor.
8. "Todos ao mesmo *tempo*." com as telas explodindo.
9. "Você só *aprova*." com "Posts da semana" e o botão Aprovar → Aprovado, selo Publicado.
10. Logo final: "O seu negócio, agora, tem um *time*." + pílula "Fale com um especialista" (o CTA padrão).

Marca aplicada:
- fundo aurora (claro esverdeado) com a grade de pontos de 18 px e escuro com luz verde;
- Inter Display 900 e uma palavra por frase em DM Serif Display itálica, #4A6310 no claro e #C8E06A no escuro;
- logo com o ícone 3D da Luna e o nome em Archivo Black;
- botões verdes com texto preto.

Ícones dos 9 gatos baixados de luna-marca.onrender.com/baixar/gatos.

## Pacote Future Tech (`futuro.js`, fundo `futuro`, som `estilo: "futuro"`)

Referência: promo de app de performance esportiva (44 s, 1080x608).
- **Medido:** ~39 s de filme + end card; 26 saltos visuais; 2,0 picos de movimento e 1,83 ataques por segundo; ~79 BPM; quase sem voz; −13,7 LUFS; 42% da energia entre 2 e 8 kHz.
- **Visual:** preto com grade fina, neon com brilho, letras de matriz de pontos que se decodificam e viram texto limpo.
- **Sequência:** batimento → medidor no celular → palavra com aberração cromática → gráfico → letras espalhadas → uma linha que se ramifica em métricas → lista do time → partículas formando o atleta → batimento que vira o logo.

Blocos:
- `decode`, com os modos `embaralhar` e `espalhar`;
- `brilho`, com `anel`;
- `pulso`;
- `medidor`, com celular e mini gráfico;
- `grafico`;
- `ramos`;
- `lista`;
- `particulas`, formando o ícone da marca;
- `fim`.

O som `futuro` traz drone grave, batimento "tum-tum" na batida, tique e chilreios digitais. Os efeitos novos são `decode`, `pulso`, `linha` e `ponto`.

**Luna:**
- Pesquisa / Cria / Escreve / Entrega;
- medidor "Time pronto para o dia" 92;
- "Um time inteiro / toda manhã";
- gráfico de entregas;
- "Dividido.";
- ramos Pipa (Pesquisa), Bento (Roteiros) e Mia (Design);
- "O seu time inteiro / numa tela." com anel;
- lista dos 9 gatos;
- "Você só aprova.";
- partículas formando a Luna + "trabalhe *melhor*";
- batimento que vira o logo, com "O seu negócio, agora, tem um *time*."

## Pacote Design Agente (`agente.js`, fundo `cromo`)

Referência: promo de app de design com IA (80 s, ~118 BPM, 2,75 ataques por segundo, silêncio de 0,3 s antes de "Meet").
- **Linguagem:**
  - preto com fitas de cromo dobradas nos cantos (azul, alternando com laranja);
  - frases curtas palavra por palavra, com uma palavra em degradê;
  - palavra gigante com desfoque de movimento ("Meet", "Get", "Instantly");
  - ícone ou avatares dentro da frase;
  - "No more" com a palavra trocando sobre um rastro de luz.
- **Interface:**
  - barra de ferramentas com clique e brilho;
  - cursor desenhando com medidas;
  - o app inclinado em 3D com cursores do time (pílula com nome);
  - prompt digitando + enviar;
  - resultado se formando em pixels;
  - nós de imagens em 3D;
  - comentários;
  - galeria;
  - "Ready to vibe-design…" digitado;
  - logo com as letras se juntando.

**Uso:**
- Por cena: `"cromo": "topo|direita|esquerda|base|canto|nenhum"` e `"tom": "prata"`; sem `tom`, usa a cor da marca.
- Blocos: `frase` (modos `palavras`, `grande`, `digitar`, `troca`), `marca`, `ferramentas`, `app`, `pedido`, `gerar`, `comentario` e `nos`.
- Marcações no texto: `[palavra]` = degradê, `*palavra*` = serifa, `{gatos}` = avatares, `{img:caminho}` = ícone, `|` = quebra de linha.
- A fonte das frases é a Google Sans Flex 600, a do lettering de vídeo da Luna.

**Anúncio da Luna (9:16, 42 s)**, na regra Apple de só dizer IA na revelação:
1. "Fazer o negócio crescer / sempre exigiu contratar."
2. "Hora de mudar isso."
3. silêncio + "Conheça", depois o logo.
4. "O seu time de agentes de IA".
5. Barra com os gatos (clique na Pipa).
6. "Trabalhando junto com [avatares] o time inteiro".
7. Painel "Campanha de dezembro" inclinado, com os cursores da Pipa, Mia e Bento; a Mia arrasta "8 posts do mês" para Revisão.
8. "Chega de copiar e colar / montar relatório / ser babá da IA".
9. "Você pede uma vez.", com o prompt "Monte a campanha de dezembro da loja: posts, anúncios e o relatório."
10. "Pronto.": seis resultados se montando em pixels.
11. A Mia pergunta "Os 8 posts de dezembro estão prontos. Posso publicar?" e o cursor clica em Aprovar.
12. "Você só aprova."
13. Nós ligando a Luna aos resultados.
14. "Pronto para crescer / sem contratar?" digitado.
15. silêncio + logo, "O seu negócio, agora, tem um *time*." e a pílula "Fale com um especialista".

## Pacote Tipografia Cinética (`tipo.js`, fundo `papel`)

Referência: vídeo de tipografia cinética em papel claro e tinta preta (18 s, 702x494, ~130 BPM, 2,9 ataques por segundo, cortes secos). É um projeto de fã sobre uma música; a letra da música e o @ do autor não foram usados.
- **Efeitos:**
  - letra serifada itálica com um objeto 3D no lugar de uma letra;
  - área de trabalho com pastas e fotos com contador, com a palavra digitada e selecionada;
  - letras em fontes misturadas que trocam até travar;
  - contas pretas com letras;
  - anéis de frase girando em volta de uma tecla;
  - palavra pixelada com lupa e selos;
  - `Any{objeto}` → `Anything`;
  - palavra fatiada (glitch);
  - quadro preto com "?";
  - blocos invertidos cobrindo a tela;
  - letras gigantes em arco;
  - teclas de teclado 3D;
  - etiquetas de nome empilhando;
  - créditos.

Blocos: `objeto`, `mesa`, `colagem` (com `unificaEm`, `fonteFinal` e `sub`), `contas`, `espiral`, `pixel`, `chaves`, `fatias`, `flash`, `blocos`, `gigante`, `teclas`, `etiquetas` e `creditos`. Use `"entradaPadrao": "corte"` no plano.

Fontes novas no motor (OFL, do npm @fontsource): Bodoni Moda itálica, Instrument Serif itálica, Silkscreen (pixel), Space Mono, DM Serif Display reta e Google Sans Flex.

**Teste da Luna (9:16, 27 s):**
- "s[Luna]zinho?";
- mesa com "foco" e os gatos com contador;
- "tudo / ao mesmo / tempo" em fontes misturadas;
- contas "SEU TIME";
- espiral "um time inteiro." em volta da Luna;
- "pesquisa" saindo do pixel;
- "Tudo{gatos} pronto";
- "?";
- blocos com as entregas;
- teclas "você";
- "e o time" com as etiquetas dos 8 gatos;
- "LUNA" gigante;
- "luna:" com "O seu negócio, agora, tem um time.";
- "Fale com um especialista".

**Ponto de marca:** a mistura de serifas nas letras bate com a regra "uma palavra serifada por peça". Para peça oficial, dá para limitar a mistura às sans.

## Recursos de marca no motor (adicionados para a Luna)

- `*palavra*` em qualquer texto vira serifa itálica na cor de destaque (`marca.destaqueClaro` / `destaqueEscuro`).
- `marca.marcaImg` (logo em imagem), `fonteLogo`, `pesoLogo`, `tinta`, `tintaClara`, `botaoCor`, `botaoTexto`.
- `marca.fundo: "aurora"` e `marca.pontos: true` (grade de pontos).
- `cursores`: `cores` e `avatares` por cursor.
- itens com `imagem`, `cor`, `cor2`; `grade` com `quadrado` e `largura`.
- `logo` com `cta` (pílula) e `tamanho`.

## O que foi medido nas referências

| | Framer (auxestudios) | Lovable (beemx) |
|---|---|---|
| Duração do filme | 18,0 s + end card 4 s | 29,3 s + end card 4 s |
| Narração | nenhuma | nenhuma |
| Batida | ~135 BPM, ataque a cada 0,22 s (3,2 por s) | ~143 BPM (2,6 ataques por s) |
| Silêncio antes da virada | 4,06–4,48 s, e "An idea" entra no 1º ataque depois | 0–5,4 s quase sem ataque; o logo entra no 1º ataque forte (5,36 s) |
| Cortes | 6 em 18 s | 14 em 29 s |
| Picos de movimento | 0,6 por s | 1,5 por s |
| Loudness | −13,3 LUFS | −13,7 LUFS |
| História | it starts with → An idea → Give it form. → Make it Yours → Every screen. → Go live. → logo | Getting an idea is easy → Executing it? → That's where everyone quits → logo → prompt → telas geradas → publicar → logo |

**Fórmula comum:**
1. Gancho de texto (0–5 s): uma ideia ou uma dor, em palavras que entram uma a uma.
2. Silêncio de ~0,4 s e a virada (palavra grande ou logo) no primeiro ataque.
3. De 4 a 6 cenas de recurso, cada uma com uma frase de 2 ou 3 palavras no canto e uma interface com o cursor fazendo uma ação.
4. Clímax: o botão de publicar com o selo "no ar".
5. Logo com frase, e o end card de 4 s do Instagram (o mesmo modelo dos reels do motor viral).

O Lovable ainda usa outra moldura: monitor num quarto escuro, notebook embaixo com o logo do estúdio, a frase "Wait for the ending. Probably the best promo video you'll see today." no topo e a marca d'água do @ que muda de canto.

## Como usar

```
node render.mjs --p=planos/luna.json --stills=1,4,8,12      olhar
node render.mjs --p=planos/luna.json --video --out=out/filme.mp4 --eventos=out/eventos.json     (--n=2 = desfoque de movimento, 2x mais lento)
python3 som.py out/eventos.json --filme out/filme.mp4 --saida out/mix.wav      [--trilha musica.mp3]
```

Prévia ao vivo: servir a pasta (`python3 -m http.server`) e abrir `index.html?p=planos/luna.json&play=1`, ou `&t=8.5` para um quadro.

Instalar: `npm install` (puppeteer). Com o Chrome instalado: `PUPPETEER_SKIP_DOWNLOAD=1 npm install` e `CHROME_PATH`. Python: numpy e ffmpeg.

Tempo: na nuvem, de 0,5 a 0,9 s por quadro (42 s de filme ≈ 16 min). No Mac, bem menos.

## O plano (JSON)

```json
{ "formato": "16:9" ou "9:16", "bpm": 128, "estilo": "futuro" (opcional), "entradaPadrao": "corte" (opcional),
  "marca": { "nome", "cor", "cor2", "fundo": "tecido"|"gradiente"|"aurora"|"escuro"|"futuro"|"cromo"|"papel", "pontos", "fonte", "fonteFrase", "fonteLogo", "pesoLogo", "marcaImg"|"marcaSVG",
             "tinta", "tintaClara", "destaqueClaro", "destaqueEscuro", "botaoCor", "botaoTexto", "site", "tagline", "paleta": [...] },
  "itens": [ {"titulo": "...", "nota": 96, "imagem": "...", "cor": "#...", "cor2": "#...", "funcao": "..."}, ... ],
  "cenas": [ { "tipo": "...", "batidas": 4, "rotulo": "Frase no *canto*.", "fundo": "escuro", "entrada": "chicote"|"zoom"|"corte", "silencioAntes": true, "cromo": "topo", ... } ] }
```

Cada cena dura `batidas` × (60 / bpm) e corta na batida. `silencioAntes` abre 0,4 s de silêncio total antes dela e faz a virada bater junto.

## Blocos de cena (base)

| tipo | O que faz | Campos |
|---|---|---|
| `cursores` | cursores coloridos (com avatar) escrevem a frase, com guias de layout | `texto`, `nomes`, `cores`, `avatares`, `tamanho`, `peso`, `fonte` |
| `texto` | texto cinético grande: `whip` (chicote com rastro), `digitar`, `subir` (máscara), `palavras` (uma por batida) | `modo`, `texto`/`palavras`, `tamanho`, `peso`, `italico`, `cor` |
| `logo` | marca entra com overshoot, nome sai de trás, frase e pílula embaixo | `tagline`, `cta`, `tamanho` |
| `prompt` | caixa de pedido: digita e clica em enviar, brilho atravessa | `texto`, `chips` |
| `explosao` | telas geradas voando em 3D em volta da câmera | `n` |
| `grade` | cards entrando em cascata (cortes, posts, agentes) | `itens`, `colunas`, `largura`, `quadrado` |
| `numero` | número grande correndo até o valor | `de`, `ate`, `sufixo`, `legenda` |
| `janela` | site/app da marca inclinado em 3D; o cursor levanta um card | `titulo`, `itens`, `card` |
| `editor` | editor com camadas, tela e estilos; o clique numa cor muda o destaque | `titulo`, `cores`, `escolha`, `botao` |
| `telas` | desktop e celular juntos | `titulo` |
| `publicar` | zoom no botão, clique, selo "no ar" | `botao`, `botaoDepois`, `selo`, `titulo`, `itens` |

Em todas: `rotulo` (frase pequena em itálico no canto, aceita `*serifa*`), `fundo` (`escuro`/`claro`), `entrada`. Os blocos dos pacotes estão nas seções acima e no README do zip.

## Som (`som.py`)

Sem `--trilha`, sintetiza a batida no BPM do plano: bumbo 4x4, palma no 2 e 4, chimbal em semicolcheia, baixo no contratempo, pad em lá menor. Antes da 1ª virada tocam só o pad, o chimbal e um riser. Um efeito por evento visual: whoosh nos chicotes, clique nos cliques do cursor, tecla por letra, pop por card, impacto no logo. 0,40 s de silêncio total antes de cada virada. Master −14 LUFS. Com `--trilha`, usa a música dada e mantém o silêncio e os efeitos. Com `"estilo": "futuro"`, troca a batida por drone + batimento (ver o pacote Future Tech).
