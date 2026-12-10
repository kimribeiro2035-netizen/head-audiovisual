---
tags: [ferramenta, motor, motion, retencao, reel, vidro, tipografia, lima, replica, template, layout-relativo, legibilidade, recorte]
criado: 2026-11-27
atualizado: 2026-11-27 22:20
fonte: chat "Edição de vídeo - Automática"
---
# 🎬 Motor de Retenção: o estilo "vidro + trio tipográfico + lima" vira template

> Pedido de 27/11/2026, 18:21: "Motor de edição e Motion de retenção. Eu quero esse estilo 100%." Referência: reel de 7,4 s, 1080×1920, sem fala, com a frase "You're not competing on price → value → Does your content show it? → Let's make it pay".
> 18:31: "Usa as skills de motion design que eu adicionei… mesmo design, posicionamento, estilo, animação, cine effects, tudo… eu fiz isso na mão e não quero mais fazer na mão… transformar isso em um template… tornar isso um motor desse estilo."
> 19:17: "Por que o modelo em português tem o design de posicionamento das letras, a distância das limas entre as palavras e afins diferentes da versão em inglês?" Corrigido com o **layout relativo**.
> 21:41: "A palavra vamos fazer, o fazer ficou atrás ali, ficou escondido… você tem que ter atenção pra composição… a palavra pode ficar escondida de certa forma, mas que consiga ser lida… E na referência o cartão fica atrás da pessoa." Corrigido com a **composição legível** e o **recorte da pessoa**.

## Onde está
- Código: `claude/motor-retencao/`, com os arquivos `motor.js`, `motor.html`, `gravar.py`, `som.py`, `recorte.py`, `preparar.sh`, `comparar.py`, `tiras.py` e `LEIA-ME.md`.
  - O `LEIA-ME.md` traz o formato completo do plano, as camadas e as medidas da referência.
- Planos:
  - **`planos/molde-4-batidas.json`**: o template, com os textos como `{b1_linha}`, `{b1_script}`, `{b1_comp}`, `{b1_grande}`, `{b2_linha}`, `{b2_grande}`, `{b3_linha}`, `{b3_grande}`, `{b3_fim}`, `{b4_linha}` e `{b4_grande}`;
  - `planos/textos-en.json` e `planos/textos-pt.json`: os textos de cada versão;
  - `planos/replica-ref.json`: a réplica 1:1 com posições fixas (a medição original).
- Uso: `python3 gravar.py planos/molde-4-batidas.json saida.mp4 --textos planos/textos-pt.json`.
- Para montar numa sessão nova: gravar os arquivos numa pasta e rodar `bash preparar.sh`. Ele instala:
  - Playwright, Chromium, MediaPipe e opencv-contrib;
  - as fontes Inter Tight e Imperial Script;
  - o modelo `selfie_multiclass_256x256`;
  - o `sfx/` do claude-motion (MIT).

## Recorte da pessoa: o cartão atrás dela (22:20)
Na referência, a pessoa fica **na frente** do cartão de vidro. O vidro aparece atrás da cabeça e dos ombros, com a entrada em zoom (1,3→1).
- `recorte.py` faz uma máscara por quadro com MediaPipe `selfie_multiclass`:
  - roda a 540×960, com média 65/35 contra tremida;
  - borda pelo guided filter;
  - grava PNG com alfa;
  - 228 quadros levam ~41 s.
  - O `gravar.py` chama sozinho e guarda as máscaras junto dos quadros, para não refazer.
- Camadas, de trás para a frente: fundo → cartão de vidro → textos com `atras_da_pessoa` → **pessoa recortada** (com a mesma cor, zoom e foco do fundo) → holofote e vinheta → textos e enfeites → câmera → topo.
- Opções: `pessoa_na_frente: false` desliga; `na_frente: true` no `celular` põe o cartão na frente.

## Composição legível (22:20)
- **O erro:** o "d" de "render" (letra que sobe) entrava na linha "Vamos fazer" e escondia o fim do "fazer". No inglês não acontecia, porque "pay" não tem letra que suba. O molde só olhava a caixa do texto, não a tinta.
- **A regra:** uma palavra pode encostar ou ficar um pouco coberta, mas tem de continuar legível.
- **Como o motor faz:** ao abrir o plano, ele mede a tinta real de cada palavra, pixel a pixel, sem sombra nem brilho. Para cada par de palavras inteiras na tela ao mesmo tempo, ele calcula quanto da tinta de uma fica coberta pela outra.
  - Acima de **2%**, a menor sobe ou desce de 3 em 3 px até ficar livre. A linha dela vai junto, e os enfeites presos a ela acompanham (as bolhas seguem o "Vamos fazer").
- **Por que pixel e não caixa:**
  - na 1ª tentativa, por caixa, o motor afastou também o "You're not" do "competing", que no original encostam de propósito;
  - por pixel, o inglês não muda nada (0 ajustes) e o português tem 1 ajuste: "Vamos fazer" cobria 9,9% e subiu 27 px.
- O `gravar.py` imprime cada ajuste. Para liberar uma sobreposição de propósito: `pode_cobrir: true` no texto, ou `legibilidade: {cobertura_max}` no plano.
- Entregue: `ref_en_pt_v3.mp4` (referência | inglês | português).

## Layout relativo (19:40)
- **O erro:** as posições tinham sido medidas para as palavras em inglês e gravadas fixas na tela. Em português, cruzes, cometa, bolhas, anel, arcos e as linhas pequenas não acompanhavam a palavra. Além disso, eu tinha diminuído tamanhos à mão.
- **Âncoras** (`ancora: {id, borda: esq|dir|centro, dx, dy}`): `dx` e `dy` em tamanhos da fonte da palavra-alvo, a partir das caixas medidas no inglês com `caixas()`.
  - cruz grande: ponta de `trio0_g` (+0,281; −0,402);
  - cruz pequena: começo de `trio0_l` (−2,415; −0,819);
  - cruz mínima: começo de `trio0_g` (+0,061; +0,616);
  - "Does your content": começo de `show_g` (+0,137; −0,768);
  - "it?": fim de `show_g` (−0,281; +0,256);
  - bolhas: começo de `pay_l`;
  - anel: centro de `trio1_g`; arcos: centro de `show_g`.
- O anel e os arcos crescem com a largura da palavra (`escala_largura`).
- O cometa segue o comprimento da linha (`caminho_rel`).
- `largura_max`: a letra mantém o tamanho do original e só encolhe se não couber (0,84 da tela nas palavras grandes, 0,62 na linha de cima).

## Como funciona
- `motor.js` desenha cada quadro num canvas só a partir do tempo, com `renderAt(t)`.
  - **Borrão de movimento:** 5 subquadros a 180°. Não atravessa corte de cena.
  - **Cada troca de fundo é um corte seco:** um elemento só aparece na cena em que começou.
- `gravar.py` roda o motor num Chrome sem janela e manda cada quadro direto para o ffmpeg. 7,43 s levam ~1 min 20 s, mais ~40 s de recorte na 1ª vez.
- `som.py` lê o mesmo plano e põe cada efeito no tempo do evento:
  - cometa → whoosh;
  - slam → riser + impacto;
  - escrita e anel → scratch;
  - quadradinhos → pops;
  - clique → riser + click;
  - vidro → whoosh + pop;
  - selo → chime;
  - corte → whoosh.
  - Mixagem a −14,5 LUFS.

## Elementos do estilo (todos parametrizados)
- **Trio tipográfico:**
  - linha Inter Tight 400, 68 px, −0,045 em;
  - script Imperial Script lima, um pouco engrossada;
  - palavra grande Inter Tight 700, cromada ou em degradê, com ponto lima.
- **Entradas:** cometa, escrever, slam, zoom, blur, glitch, pop, move, sobe.
- **Saídas:** smear, blur, glitch, encolhe, zoom, corte.
- **Outros:** cartão de vidro com pílula que vira botão com selo, cruzes lima, quadradinhos de carregamento, cursor, anel à mão, arcos, bolhas, objetos caindo, fundo de pontos.

## Medidas da referência
- Lima `#F8F945`.
- Trio em x 0,49. Linha de base 0,251; script +0,036; grande +0,12. No 2º estado: 0,288 / +0,048 / +0,142.
- Cartão: 0,58 × 0,495 em (0,5; 0,36), raio 130, atrás da pessoa. Vira botão de 0,26 × 0,146 em (0,5; 0,157) em 0,13 s, depois do clique em 2,93 s.
- Batidas:
  - abertura 0–0,2 s;
  - cometa 0,15–0,6;
  - slam 0,83;
  - script 0,9–1,17;
  - anel 3,16–3,95;
  - smear 4,04–4,4;
  - corte 4,6 (zoom 1,62 à direita);
  - corte 5,96 (zoom 1,6→1, foco 22→0).
- Som: −14,8 LUFS na referência; −14,7 LUFS no nosso.

## Teste (27/11)
- Apresentador de fundo verde do Mixkit (28302), recortado sobre preto, porque o bruto original não veio.
- Entregues:
  - `ref_x_replica.mp4`;
  - `molde_pt.mp4` (1ª versão, com posições fixas);
  - `en_x_pt.mp4` (layout relativo);
  - `ref_en_pt_v3.mp4` (cartão atrás da pessoa + composição legível).

## Lições
- **Conferir a composição em cada idioma no último quadro de cada cena**, não só nos quadros de transição. O "fazer" escondido só aparecia no quadro final.
- Palavras com letras que sobem (b, d, f, h, k, l, t) e que descem (g, j, p, q, y, ç) mudam a altura real da linha. Medir a tinta, não a caixa.
- Antes de dizer que reproduz a referência, conferir **a ordem das camadas** (o que fica na frente de quê), não só posição e tempo.

## Método usado (skills da biblioteca de motion)
- `reverse-any-video`: quadros seguidos em cada transição.
- `motion-doctrine`: corte no meio do movimento.
- `review-loop` e `sound-design`: folha em cada batida; som ligado ao evento.

## Limites conhecidos
- Fontes substitutas: Inter Tight no lugar da Helvetica Neue, Imperial Script no lugar do script original.
- Os objetos que caem ainda têm posição fixa.
- A legibilidade não mede quanto a pessoa cobre um texto marcado como `atras_da_pessoa`: conferir no olho.

## Próximos passos
- Rodar com o bruto do Eduardo e ajustar a grade de cor.
- Gerar os textos a partir de um roteiro.
- Marca via `marca` no plano.

## Relacionadas
- [[presenter-reel]]
- [[liquid-glass-motor]]
- [[vmf-legendas-referencias-pinterest-2026-11]]
