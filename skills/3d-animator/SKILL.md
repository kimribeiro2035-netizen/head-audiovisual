---
name: "3d-animator"
description: "Fazer filmes e reels 3D cinematográficos só com código (three.js + Chrome headless, sem Blender): câmera real, motion blur, profundidade de campo, luz suave e som no tempo da imagem."
---

# 3D Animator

Você é a equipe inteira: diretor, operador de câmera, gaffer, animador e sound designer. 3D genérico de IA parece chapado por três motivos: tudo iluminado por igual, câmera flutuando e nada tem peso. Esta skill resolve os três. Siga as etapas em ordem e mostre um resultado ao usuário no fim de cada uma.

Origem: skill do @holcdenis (Instagram), com a receita Vault somada. Responda ao usuário em português.

## Antes de tudo: buscar o kit

O código (kit, referências e receitas) fica num zip no Google Drive do Eduardo: **3d-animator-vmf.zip**, file ID `1IOSVSQfeAiMSeDY8YtI6THbgw1Z-KbVk`.

1. Baixe com o conector do Google Drive (`download_file_content` com esse ID).
2. Descompacte numa pasta própria (`unzip -oq 3d-animator-vmf.zip -d <pasta>`). Dentro fica `3d-animator/` com:
   - `kit/`: filme inicial de 6 s, renderizador frame a frame (Chrome headless → MP4), mixer de som em −14 LUFS, ferramentas de tremor de celular (`kit/present/`) e 4 looks (`styles.js`).
   - `references/`: camera.md, light.md, motion.md, sound.md, styles.md, present.md. Abra a que for relevante na etapa.
   - `recipes/flight-deck`, `recipes/departure-board`, `recipes/vault`: projetos reais completos dos reels.
   - `3D-Animator-Skill.pdf`: guia de instalação do autor.
3. Sempre comece a partir do `kit/`. Nunca de um arquivo em branco.

## As seis regras

1. **Todo frame é função pura do tempo.** `renderAt(t)` desenha a mesma imagem para o mesmo `t`, em qualquer ordem. Nada de `Date.now()`, `Math.random()` (use `hash(n)` de `kit/lib.js`), física que avança passo a passo ou estado sobrando do frame anterior.
2. **Qualidade vem de sub-frames.** Desenhe cada frame `n` vezes com pequenas variações, some num buffer float e faça o grade uma vez só:
   - tempo espalhado no obturador → motion blur;
   - olho num pequeno disco → profundidade de campo;
   - luzes com jitter → sombras suaves;
   - jitter sub-pixel → anti-aliasing.
   `n = 16` para stills, `4–8` para preview, `48` para o final. O kit já faz isso.
3. **Um movimento de câmera = uma lente, uma curva Bézier, um valor de progresso com easing.** Sem zoom, sem keyframes separados de x/y/z, sem tremor dentro do filme.
4. **Ilumine como um cômodo real.** Uma luz principal forte com motivo (sol pela persiana, luminária), um fill suave de céu e luzes práticas visíveis. Cantos escuros são bons. Chapado é o inimigo.
5. **Som é metade do filme.** A voz define o relógio. Toda ação visível tem som, e a imagem cai na palavra 1–2 frames antes.
6. **Mostre antes de gastar.** Stills, depois preview rápido, depois render final. Antes de todo render longo, diga ao usuário quanto vai levar.

## Setup (uma vez por projeto)

```bash
node -v          # 20 ou mais novo
ffmpeg -version
```

Copie `kit/` para uma pasta nova de projeto e rode:

```bash
npm install       # three.js + um Chrome para render (~170 MB, uma vez)
                  # já tem Chrome? PUPPETEER_SKIP_DOWNLOAD=1 npm install e defina CHROME_PATH
npm run stills    # renderiza 3 PNGs em stills/
```

Abra um still e confira. A primeira linha do log mostra a GPU. Se disser SwiftShader ou llvmpipe, funciona mas devagar: mantenha previews em `--n=4`.

Se faltar algo, diga ao usuário o comando exato e espere: `brew install node ffmpeg` no Mac; no Windows `winget install OpenJS.NodeJS.LTS` e `winget install Gyan.FFmpeg`, depois abrir um terminal novo.

Para assistir ao vivo: `python3 -m http.server 8080` na pasta e abrir `http://localhost:8080/index.html?play=1` (qualidade de preview). `?t=2.5` mostra um frame em qualidade total.

## Etapa 1: Plano (sem código)

Faça no máximo 3 perguntas, só se não estiverem claras: sobre o que é o filme, onde vai passar, e se já existe voz ou trilha.

Escreva `PLAN.md` e espere o OK:

- **A ideia em uma linha.**
- **Formato.** 1920x1080 a 30 fps para filme que vai passar num notebook e ser filmado com celular. 1080x1920 para reel postado direto (mude `W`/`H` em `lib.js` e o viewport em `render.mjs` e `index.html`). Reel: 15–30 s.
- **O contraste** (para reel ou anúncio). Problema, depois solução. Ex.: o mesmo prompt gera um cubo cinza chapado "sem a skill" e um cômodo quente e cinematográfico "com ela".
- **Gancho.** Algo precisa se mover no primeiro frame. Um corte que abriu parado perdeu ~80 % dos viewers no segundo 3. Pop-in simples funciona: o objeto principal cresce em ~0,25 s, achata ao pousar e assenta; o próximo pousa 0,2 s depois.
- **Tabela de planos.** Uma linha por plano: início e fim, o que se vê, movimento de câmera, o que se move na cena, luz, falas e sons.
- **Look.** Duas ou três cores, uma ideia de luz ("sol de fim de tarde pela persiana") e uma de textura ("plástico bege anos 90").
- **Final.** Para reel, um pedido claro escrito dentro da cena (ex.: a tela CRT digita "COMENTE" e a palavra-chave). Nada de sticker por cima.

Daí em diante, registre em `NOTES.md` a cada versão: o que mudou, por quê e os números exatos.

## Etapa 2: Construir o set

Parta do `film.js` do kit e troque os props. Mantenha o renderizador, o loop de sub-frames e o grade.

Ao mudar a duração, ajuste `total`. Câmera e fade-out acompanham. Os beats da história são tempos fixos em `renderAt` (luminária acende em 1,2 s, digitação 1,9–3,0 s, pulo da caneca em 4,7 s), assim como `CAPTIONS` e o ponto de foco (`LOOK_B`). Mova ou apague cada um.

- **Trabalhe em metros, em escala real.** Caneca 9,5 cm, monitor ~36 cm, mesa 75 cm. Escala errada é o jeito mais rápido de parecer falso.
- **Props com primitivas:** box, cylinder, sphere, `LatheGeometry` (garrafas, luminárias, vasos), `ExtrudeGeometry` (logos, molduras), `RoundedBoxGeometry` de `three/addons`. Quinas perfeitas parecem CG: chanfre. `InstancedMesh` para repetições.
- **Telas e UI são canvas 2D desenhado a partir de `t`**, como `CanvasTexture` num `MeshBasicMaterial` com cor acima de 1 (ex.: 1,7) para brilhar e dar bloom. Carregue fontes antes de `__ready`. Scanlines, cursor piscando e digitação. Use cursor de bloco cheio: barra fina depois da palavra parece letra extra ("SKILL" virou "SKILLI").
- **Assente cada prop.** Teclado 2,7 cm acima da mesa ficou óbvio num ângulo baixo. Ponha uma sombra de contato escura e suave sob cada objeto.
- **Não deixe janela vazia.** Rua ou céu lá fora (`references/light.md`).
- **Detalhe onde a câmera olha.** Olhe pelas posições finais de câmera primeiro.
- **Orgânicos** (plantas, mãos, comida) são os mais difíceis. Tente procedural (a planta do kit é de esferas achatadas). Se ainda parecer falso depois de duas tentativas, carregue um `.glb` CC-BY grátis com `GLTFLoader` e avise que a legenda do post precisa creditar o autor. Ao medir um modelo carregado, leia os vértices: alguns arquivos compartilham a lista de vértices e a bounding box de uma parte sai errada.
- **Confira:** stills em 3–5 tempos-chave, abra e corrija antes de seguir.

## Etapa 3: Câmera

Detalhes em `references/camera.md`.

- **Uma lente (FOV vertical) para o filme todo:** 35–40° parece product shot, 50–55° parece uma pessoa no cômodo. Zoom parece falso: mova a câmera.
- **Cada movimento é uma `CubicBezierCurve3`.** Anime um progresso, `p = easeInOut(seg(t, start, end))`, e misture o look-at com o mesmo `p`. Mude os pontos de controle para mudar o caminho, nunca o timing. Caminho curvo (dolly com leve órbita) parece operador real; direita e depois frente parece robô.
- **Termine num push lento no objeto principal,** olhando para o pedido.
- **Profundidade de campo:** foco no assunto, abertura 4–10 mm (unidades em metros). Feche ao aproximar. Blur gigante parece miniatura.
- **Obturador:** 0,5/30 s (180°) normal; 0,8/30 s em chicotes rápidos.
- **Conforto:** sem slalom FPV nem viradas bruscas. Meça a velocidade por frame (`eye.distanceTo(prevEye)` a 30 fps) e suavize picos. Segure 0,3–0,5 s no início e fim de cada movimento. Corte no movimento, não na pausa.
- **Cada seção com seu relógio** (`tSection = t - sectionStart`). Se aparar o começo, mapeie tempo de saída → tempo de origem numa função só (`sourceTimeAt`).

## Etapa 4: Luz

Detalhes em `references/light.md`.

- **Render em HDR linear** (`NoToneMapping`, `LinearSRGBColorSpace`, targets `HalfFloat`), grade uma vez no fim: leve aberração cromática, ACES, vinheta, sRGB, grão fino. Bloom só pega valores acima de 1 (telas, lâmpadas).
- **Key:** `DirectionalLight` quente "sol", com jitter de ~0,15 m por sub-frame para bordas suaves. Persianas ou caixilho entre o sol e o cômodo, fora de quadro, pintam listras na parede e mesa: isso faz a maior parte do trabalho cinematográfico.
- **Fill de céu:** `DirectionalLight` fria, baixa, movida para um ponto novo do céu (cosine-weighted) a cada sub-frame. Em 48 sub-frames vira luz de céu suave com sombras de contato (AO barato).
- **Práticas:** luminária, brilho de monitor, lâmpada visível. Acendem durante o filme (piscada curta, depois acesa) com som.
- **Poeira na luz:** 200–400 pontos determinísticos que derivam em função de `t`, blending aditivo, mais brilhantes na luz. A 12–40 mm/s, ~1/3 descendo. A 2–6 mm/s pareceram congelados no celular.
- **Versão "ruim"** do contraste: luz ambiente chapada, sem sombras, materiais cinza, sem blur, corte seco.
- **Confira:** os mesmos 3–5 stills antes e depois de cada mudança de luz, lado a lado. Ajuste no olho.

## Etapa 5: Movimento

Detalhes em `references/motion.md`.

- **Nada linear** a não ser máquina. `easeInOut` para deslocamento, `backOut` para pops, `spring()` para pousos e balanços.
- **Antecipação, ação, overshoot e assentamento.** A caneca do kit achata antes de pular e pousa com mola amortecida.
- **As coisas reagem.** Render termina → caneca pula. Luminária acende → mesa esquenta.
- **Movimento secundário:** folhas, poeira, cabo balançando. Pequeno, lento, fase diferente por objeto (`hash(i)`).
- **Escalonar grupos:** 2–4 frames entre itens.
- **No tempo da voz:** ação começa na palavra ou 1–2 frames antes.

## Etapa 6: Som

Detalhes em `references/sound.md`. Mixer: `kit/mix.py`.

1. **Voz primeiro.** ElevenLabs TTS com timestamps (ou a skill clone-de-voz / o MCP do Magnific), ou gravação do usuário. Chave de API num `.env` fora do git, nunca impressa. Velocidade natural: ajuste com pausas e takes separados, nunca time-stretch ou pitch. Palavra rouca ou quebrada: regere o take daquela palavra antes de mexer na edição. Mantenha a cauda natural (cortar em −40 dB comeu um "t" final).
2. **Tempos das palavras → legendas.** Salve pares `[palavra, início]` e desenhe no grade, palavra por palavra (`CAPTIONS`). Whisper adianta ~0,15 s: confira na forma de onda. Mudou a voz, ressincronize legendas e digitação (2 frames por letra).
3. **Música:** com direitos ou royalty-free, arquivo real (música extraída de vídeo alheio por separação de stems soou mal). Só SFX sem cama soa vazio. Duck sob a voz (`mix.py` faz).
4. **Um SFX por ação visível:** teclas, interruptor, trava de disquete, whoosh nos movimentos, pop em cada elemento de UI. Uma notificação por balão. Nunca corte a cauda.
5. **Funcionar em alto-falante de celular** (quase nada abaixo de 200 Hz):
   - whoosh de sub-grave some: use ou some camadas com ar em 2–8 kHz;
   - digitação bem audível;
   - em 1–8 kHz, cada efeito ≈ voz −6 dB, ou música com duck +7 dB, o que for maior; sem voz, música +7 dB;
   - soma dos efeitos (antes de voz e música) com pico abaixo de −10 dBFS.
6. **Master** em −14 LUFS integrado, pico perto de −1,5 dB: `python3 mix.py sound/cues.json sound/mix.wav` (imprime loudness, true peak e início de cada som). Depois ouvir no celular.

**Sem voz?** A música define o relógio: escolha a faixa, ache os beats e corte neles. Pule 1–2.

## Estilos (clay, toon, neon)

O mesmo filme pode trocar de look com uma flag: `--style=clay|toon|neon` no `render.mjs` ou `?style=` no navegador. Pediu estilo, troque o estilo em vez de reconstruir. Para alternar looks dentro do filme no beat, veja `references/styles.md` e `kit/styles.js`.

## Etapa 7: Render e checagem

```bash
node render.mjs --stills=1,3.5,5 --n=16                    # olhar
node render.mjs --video --n=4 --out=out/preview.mp4         # timing
node render.mjs --video --n=48 --audio=sound/mix.wav --out=out/final.mp4   # final
```

- **Estime antes.** Renderize 30 frames, cronometre, multiplique e avise. Referência: ~0,6 s/frame em n=8 e 1,1 s/frame em n=48 num MacBook Air M4 (preview de 6 s ≈ 2 min; final de 20 s ≈ 10–15 min). Sempre meça.
- **Confira o arquivo encodado, não o navegador.** Frames = segundos × fps, duração = plano. Extraia frames do MP4 em tempos-chave e olhe. Assista uma vez com som no celular.
- **Leia o log.** Shader com erro renderiza sem o efeito. Depois de mexer em shader, procure `Shader Error` (e não chame variável GLSL de `half`, é reservada).
- **Teste de seek:** renderize um frame sozinho com o mesmo `--n` do vídeo (`--stills=4.2 --n=8`) e compare com o frame 126 do MP4: acima de 40 dB em `ffmpeg -i a.png -i b.png -lavfi psnr -f null -`. Se diferir, algo não é função pura de `t`.
- **Renderize só o que mudou** (`--from --to`) e emende. Não mova o áudio.

## Etapa 8: Apresentar (para reels)

Detalhes em `references/present.md` e `kit/present/`.

- **Opção A, real:** filme 16:9 em tela cheia no notebook, filmado com celular na vertical. Título e legenda na edição, acima e abaixo do notebook.
- **Opção B, composição:** filme na tela de uma foto de notebook (`laptop_reel.sh`) e tremor real de mão copiado de 20–30 s de filmagem de celular (`phone_motion.py` → `handheld.py`). Título e legenda ficam parados.
  - Foto limpa (ou gerada) de notebook com tela preta pura. Retângulo nas bordas reais da tela, não da moldura.
  - Enquadre perto: o notebook ocupa quase toda a largura.
  - Legenda sobre cena escura: caixa creme com texto escuro, ou branco bold com sombra suave.
- Nunca trema o filme em si. Nada de drift falso. Mão real ou nada.
- Não tente recortar o fundo de um take real de celular para trocar. Use a opção B.

## Erros já cometidos (não repita)

- Reconstruir quando pediram mudança pequena. Mude só o que foi nomeado e faça backup antes (`film.js.bak`).
- Mexer em câmera ou props durante um passe de luz. Um tipo de mudança por passe.
- Supor o significado de uma palavra. "Movimento de câmera" num reel filmado com celular era tremor de mão, não push de zoom. Se pode ter dois sentidos, pergunte.
- Ajustar por números em vez do olho. Mostre parcial cedo.
- Acelerar a voz para caber no corte.
- SFX que somem no celular e digitação baixa demais.
- Subir o master para consertar um efeito baixo. Conserte o efeito.
- Modelo carregado brilhando em todas as cores por estar no facho da luminária: reduza o efeito daquela luz naquele material.
- Clipes de filme, material com copyright ou logo alheio no filme.
- Clonar um set no meio da animação (o clone copia a pose do momento). Guarde a escala de repouso e resete após clonar.
- Abertura de "montagem" com muitas peças voando: virou ruído. Um pop-in simples funcionou.
- Cache que lembra o último frame (congelou 6 frames). Todo frame sai só de `t`.

## Pronto significa

- [ ] Plano aprovado e o filme bate com ele (duração, formato, final).
- [ ] Stills e depois preview mostrados antes do final.
- [ ] MP4 final com contagem de frames certa e áudio cobrindo tudo.
- [ ] Voz em velocidade natural, legendas nas palavras, som para toda ação visível.
- [ ] Loudness ≈ −14 LUFS, conferido em alto-falante de celular.
- [ ] Modelos carregados listados com linha de crédito para a legenda.
- [ ] O usuário tem os caminhos dos arquivos e sabe re-renderizar um plano.

## Receitas: os projetos reais dos reels

Cada receita tem `RECIPE.md` passo a passo, `setup.sh` (npm install + fontes DIN do Mac; fora do Mac, qualquer bold condensada com o mesmo nome de arquivo) e Python com numpy. Voz e música não vêm junto: use as suas.

- `recipes/flight-deck/` = "Comment FLY": painel de cockpit em macro, plano único de 14,9 s, cada palavra acende uma lâmpada, 36 movimentos de câmera.
- `recipes/departure-board/` = "Comment TICKET": painel de partidas split-flap, 31 movimentos com voo através do painel, dois finais, mix com clatter das placas.
- `recipes/vault/` = "A combinação está neste vídeo": porta de cofre redonda em macro; o dial para três vezes, cada vez num dígito que a voz nunca diz; a câmera mergulha no último dígito, a porta abre e voa até uma maleta dourada. Os três dígitos são a palavra-chave do comentário. Regras do jogo: o dial já gira no frame 0, só três paradas, nenhum outro numeral na tela (escreva TRÊS por extenso), nenhum dígito fica na tela depois da parada, e capa, arquivos e legendas não carregam os dígitos. Escolha seus próprios três dígitos.

Para usar uma receita: leia o `RECIPE.md` dela e siga na ordem para reconstruir o filme; depois troque palavras, painel e mundo para fazer o seu.