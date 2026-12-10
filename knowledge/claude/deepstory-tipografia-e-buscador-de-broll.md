# DeepStory: tipografia medida e buscador de B-roll (12/11/2026)

Complementa [[deepstory-decupagem-podcast-motivacional]].

## Tipografia (corrigida após o Eduardo apontar que composição, posição e fonte não batiam)
Medido em pixel nos quadros 1920×1080. Recriações lado a lado com o original na página "DeepStory decupado" (https://claude.ai/artifact/CWUBpBf1ZyskNSRBqcdaQu), seção Tipografia.

**Regra de composição:** a palavra grande é a âncora; as pequenas grudam nela.
- Linha pequena de cima alinhada à borda ESQUERDA da palavra grande; linha de baixo alinhada à borda DIREITA (diagonal). Linha de cima curta sozinha vai para a direita (NÚMERO 1).
- Condensada: base da linha de cima a 0,16× a altura da maiúscula grande acima do topo dela; topo da linha de baixo a 0,10× abaixo da base. Letra alta da pequena = 0,26× a maiúscula grande.
- Serifada: base da linha de cima ~0,18× a altura-x acima do topo do "x"; se a palavra começa com letra alta (d, l, t…), a linha de cima começa depois dela, sob a haste. Altura-x da pequena = 0,22–0,31× a da grande.
- Pesada minúscula: pequena = 0,33× a altura-x.
- Bloco no espaço vazio ao lado do rosto; centro vertical entre 40% e 52% da altura; borda entre 50% e 80% da largura. Nunca embaixo.
- Entrada: palavra grande inteira; pequenas palavra por palavra, fade ~4 quadros.

**Fontes (grátis, escolhidas por sobreposição com o original):**
| Sistema | Fonte | Tamanho 1080p | Tracking Premiere | Cor |
|---|---|---|---|---|
| Condensada | League Gothic | 213–236 px (maiúscula 158–175 px) | 0 | #FD0301 / #E8C34A |
| Pequenas da condensada | Inter Tight Medium | 63 px | −20 | branco |
| Serifada | Playfair ExtraBold (largura 95, tamanho óptico 24) | 166–236 px | −80 | #D1B547 |
| Pequenas da serifada | Inter Tight Regular | 38–43 px | −10 | branco |
| Pesada | Inter Tight ExtraBold | 150 px (pequena 49 px) | −60 | branco |
| Fala no estúdio | Inter Tight Regular + Bold na palavra | 61 px, entrelinha 61 px, 2 linhas, começa em ~50–52% da largura | −25 | branco |
| Narrativa | EB Garamond Medium, caixa alta | 49 px (maiúscula 33 px), centro y=540 | +130 | #F3EEE6, sombra 60% blur 6 |
- League Gothic bate a largura do original em 98–100%; Playfair 81% e Inter Tight 80% de sobreposição. A condensada original parece Alternate Gothic.

## Buscador de B-roll cinematográfico (teste 1)
Página: https://claude.ai/artifact/8gN2NKUxkKMhSanZwHNMLt — 4 trechos do reel "Treine todos os dias", 8 vídeos por trecho com prévia rodando, botão Escolher, total de créditos e "Copiar escolhidos".
- Fonte: banco de vídeos do Magnific/Freepik (`stock_search`, content_type video, video_type footage, orientation landscape). ~200–240 resultados por busca. Premium 600 créditos, gratuito 150.
- Uma página publicada não carrega prévias de sites de fora; por isso o fluxo roda pelo Claude: busca → baixa miniaturas e prévias com marca d'água (videocdn.cdnpk.net acessível pelo terminal) → ordena → publica o quadro com as prévias como arquivos próprios.
- Ordenação (CLIP ViT-B-32): 40% parecença com os 30 B-rolls não-filme do DeepStory, 35% relevância com a busca, 25% "cara de cinema" (texto cinematográfico × stock genérico). O resultado ficou visualmente no estilo deles.
- Cenas de filme (Rocky, Interstellar etc.) não entram: o banco tem equivalentes licenciados com a mesma sensação; o que faltar sai em IA.
- Próximo: rodar com o roteiro do Thiago; depois da escolha, `stock_download` (confirmar créditos antes).
