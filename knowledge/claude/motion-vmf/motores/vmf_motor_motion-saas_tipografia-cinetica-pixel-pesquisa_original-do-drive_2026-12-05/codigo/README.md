# Motor Motion SaaS (VMF)

Promo de produto digital (SaaS, app, ferramenta) em motion, do jeito das promos do @auxestudios.co (Framer) e do @beemx.studio (Lovable), medidas em 27/11/2026, somadas ao estudo do charchit.creates (`claude/filme-produto-saas-charchit.md`). Sem narração: a música manda no relógio. Interface recriada em vetor (nunca gravação de tela), cursor agindo, frase curta por cena, silêncio antes da virada, logo no fim.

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
3. De 4 a 6 cenas de recurso, cada uma com uma frase de 2 ou 3 palavras no canto ("Give it form.", "Every screen.") e uma interface com o cursor fazendo uma ação: clicar, arrastar, digitar, escolher cor.
4. Clímax: o botão de publicar com o selo "no ar".
5. Logo com frase, e o end card de 4 s do Instagram.

## Como usar

```
node render.mjs --p=planos/futurecut.json --stills=1,4,8,12      olhar
node render.mjs --p=planos/futurecut.json --video --out=out/filme.mp4 --eventos=out/eventos.json     (--n=2 = desfoque de movimento, 2x mais lento)
python3 som.py out/eventos.json --filme out/filme.mp4 --saida out/mix.wav      [--trilha musica.mp3]
```

Prévia ao vivo: servir a pasta (`python3 -m http.server`) e abrir `index.html?p=planos/futurecut.json&play=1`, ou `&t=8.5` para um quadro.

Instalar: `npm install` (puppeteer). Com o Chrome instalado: `PUPPETEER_SKIP_DOWNLOAD=1 npm install` e `CHROME_PATH`. Python: numpy e ffmpeg.

Tempo: aqui na nuvem, 0,8 s por quadro (26 s de filme ≈ 11 min). No Mac, bem menos.

## O plano (JSON)

```json
{ "formato": "16:9" ou "9:16", "bpm": 132,
  "marca": { "nome", "cor", "cor2", "fundo": "tecido"|"gradiente"|"escuro", "fonte", "site", "tagline", "marcaSVG", "paleta": [...] },
  "itens": [ {"titulo": "...", "nota": 96}, ... ],
  "cenas": [ { "tipo": "...", "batidas": 4, "rotulo": "Frase no canto.", "fundo": "escuro", "entrada": "chicote"|"zoom"|"corte", "silencioAntes": true, ... } ] }
```

Cada cena dura `batidas` × (60 / bpm) e corta na batida. `silencioAntes` abre 0,4 s de silêncio total antes dela e faz a virada bater junto.

## Blocos de cena

| tipo | O que faz | Campos |
|---|---|---|
| `cursores` | cursores coloridos de colaboração escrevem a frase de abertura, com guias de layout | `texto`, `nomes`, `tamanho` |
| `texto` | texto cinético grande: `whip` (chicote com rastro), `digitar` (com cursor de texto), `subir` (palavras saem de máscara), `palavras` (uma por batida) | `modo`, `texto`/`palavras`, `tamanho`, `peso`, `italico`, `cor` |
| `logo` | marca entra com overshoot, nome sai de trás, frase embaixo | `tagline` |
| `prompt` | caixa de pedido: digita e clica em enviar, brilho atravessa | `texto`, `chips` |
| `explosao` | telas geradas voando em 3D em volta da câmera | `n` |
| `grade` | cards verticais com nota entrando em cascata (cortes, posts, produtos) | `itens`, `colunas` |
| `numero` | número grande correndo até o valor | `de`, `ate`, `sufixo`, `legenda` |
| `janela` | site/app da marca inclinado em 3D; o cursor levanta um card | `titulo`, `itens`, `card` |
| `editor` | editor com camadas, tela e estilos; o clique numa cor muda o destaque | `titulo`, `cores`, `escolha` |
| `telas` | desktop e celular juntos (toda tela) | `titulo` |
| `publicar` | zoom no botão, clique, selo "no ar" | `botao`, `botaoDepois`, `selo`, `titulo` |

Em todas: `rotulo` (frase pequena em itálico no canto), `fundo` (`escuro`/`claro`), `entrada`.

## Som (`som.py`)

Sem `--trilha`, sintetiza a batida no BPM do plano: bumbo 4x4, palma no 2 e 4, chimbal em semicolcheia, baixo no contratempo, pad em lá menor. Antes da 1ª virada tocam só o pad, o chimbal e um riser. Um efeito por evento visual, com timbre audível em celular: whoosh nos chicotes, clique nos cliques do cursor, tecla em cada letra digitada, pop em cada card, impacto no logo. 0,40 s de silêncio total antes de cada virada. Master −14 LUFS. Com `--trilha`, usa a música dada (escolher no BPM do plano) e mantém o silêncio e os efeitos.

## Arquivos

- `index.html`, `motor.js` (núcleo e blocos), `fundo.js` (shader do fundo), `render.mjs`, `som.py`.
- `planos/futurecut.json`: exemplo completo com o FutureCut.
- `fonts/`: Inter e Inter Display (OFL), Anton e Archivo Black (OFL).

## Pacote Future Tech (`futuro.js`, fundo `futuro`, som `estilo: "futuro"`)
Referência: promo de app de performance (preto, grade fina, neon). Blocos: `decode` (letras de matriz de pontos que se decodificam; modos `embaralhar` e `espalhar`), `brilho` (palavra com aberração cromática; `anel`), `pulso` (linha de batimento), `medidor` (arco + número + celular com mini gráfico), `grafico` (linha que se traça com valores), `ramos` (uma linha que se divide em métricas), `lista` (time em linhas com status), `particulas` (nuvem de pontos formando a marca + chuva de pontos), `fim` (letras espaçadas com batimento que viram o logo).
Som `futuro`: drone grave, batimento "tum-tum" na batida, tique, chilreios digitais; FX `decode`, `pulso`, `linha`, `ponto`. Exemplo: `planos/luna-futuro.json` (16:9, 78 BPM).

## Pacote Design Agente (`agente.js`, fundo `cromo`)
Referência: promo de app de design com IA (80 s, ~118 BPM, 0,3 s de silêncio antes de "Meet"). Fundo preto com fitas de cromo; por cena `"cromo": "topo|direita|esquerda|base|canto|nenhum"` e `"tom": "prata"` (senão usa a cor da marca).
Blocos: `frase` (modos `palavras`, `grande`, `digitar`, `troca`; no texto `[palavra]` = degradê da marca, `*palavra*` = serifa, `{gatos}` = avatares, `{img:caminho}` = ícone, `|` = quebra), `marca` (ícone + letras que caem e se juntam + frase + botão), `ferramentas` (barra com clique e brilho), `app` (painel inclinado em 3D com cursores com nome, arrasto de card e câmera em quadros-chave), `pedido` (prompt escuro com chips e enviar), `gerar` (resultado se montando em pixels), `comentario` (mensagem do agente + Aprovar → selo), `nos` (centro ligado aos resultados em 3D).
Fonte de frase: `GSans` (Google Sans Flex). Exemplo: `planos/luna-agente.json` (9:16, anúncio, 118 BPM).

## Pacote Tipografia Cinética (`tipo.js`, fundo `papel`)
Referência: vídeo de tipografia cinética em papel claro (18 s). Use `"entradaPadrao": "corte"` no plano.
Blocos: `objeto` (peças de texto em fontes diferentes + imagem no lugar de uma letra), `mesa` (pastas, fotos com contador, palavra digitada e selecionada), `colagem` (letras em fontes misturadas que trocam até travar; `unificaEm` + `fonteFinal` + `sub`), `contas` (letras em bolinhas que se alinham), `espiral` (anéis de frase girando em volta de um objeto), `pixel` (palavra sai do pixel, lupa e selos), `chaves` (`antes{objetos}depois`), `fatias` (glitch em faixas), `flash` (quadro preto com um caractere), `blocos` (caixas invertidas cobrindo a tela), `gigante` (letras enormes em arco), `teclas` (teclas 3D formando a palavra), `etiquetas` (pílulas de nome empilhando), `creditos`.
Fontes extras (OFL, em `fonts/`): Bodoni Moda itálica, Instrument Serif itálica, Silkscreen (pixel), Space Mono, DM Serif Display reta. Exemplo: `planos/luna-tipo.json` (9:16, 130 BPM).
