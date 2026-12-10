---
name: motor-perspectiva-3d
description: "Fazer reel com letras e objetos presos no cenário que andam com a câmera: palavra em arco 3D em volta da pessoa, palavras empilhadas em perspectiva, frase digitada num plano, cartões de vidro, directs flutuando, imagem colada na parede e legenda amarela. O motor vem dentro da skill (pasta motor/)."
---

# Motor Perspectiva 3D (v1, 03/12/2026)

Um bruto de pessoa falando (de preferência com a câmera andando ou girando) + um plano JSON viram um reel 1080×1920 a 30 qps onde o texto e os objetos parecem estar no ambiente:
- **arco:** palavra enrolada num cilindro em volta da pessoa, crescendo em perspectiva ("responder", "conhecimento técnico");
- **empilhado:** palavras uma embaixo da outra com profundidade, branco e vermelho ("Antes / de / te");
- **plano:** frase deitada num plano do cenário, aparecendo digitada ("gravando e editando tudo pelo celular");
- **cartao:** cartão de vidro com borda clara grossa e print/imagem, voando para o lugar e flutuando;
- **notificacao:** direct/comentário escuro em vidro descendo do alto;
- **painel:** imagem colada numa parede ou fachada, rastreada naquela região;
- **legenda:** palavra por palavra, amarela (#ECA211), Figtree 800.

Como funciona: a câmera real é rastreada (fluxo óptico nos pontos do fundo, fora da pessoa → homografia por quadro) e essa homografia entra no vertex shader de cada objeto da cena three.js. A pessoa é recortada (MediaPipe) e passa na frente do que estiver marcado `atras`.

Tudo está em `motor/`. Leia `motor/LEIA-ME.md` (formato completo do plano) antes de começar.

## 1. Preparar (uma vez por máquina)
`bash motor/preparar.sh` (Playwright + Chromium, numpy, pillow, opencv-contrib, mediapipe, fontes e modelo). No Mac use um venv e tenha o ffmpeg.
Fumaça: `cd motor && python3 gravar.py planos/teste-banco.json teste.mp4` e compare com `referencias/exemplo-motor-v1.mp4`.

## 2. Fazer um reel
1. **Cenas:** cada corte do bruto vira uma cena (`arquivo`, `inicio`, `de`, `ate`, `grade`). Elemento só vive na cena em que começa.
2. **Legenda:** transcreva com o `transcrever.py` da skill presenter-reel (`--nomes` com as marcas) e grave com `--transcricao palavras.json`. Ou escreva `legenda.palavras` à mão.
3. **Elementos:** posicione por onde devem aparecer na tela (`x`, `y`); `z` só muda a perspectiva. Comece de `planos/teste-banco.json`.
4. **Prévia com relatório:** `python3 gravar.py plano.json quadros --quadros t1,t2,…`. Leia o relatório de composição antes de olhar as imagens:
   - `tela` < 85%: a câmera levou o elemento para fora. Reposicione ou baixe `paralaxe` (0,3 a 0,7).
   - `pessoa` alto em elemento `atras`: acima de 30% ele vem para a frente sozinho (regra do Luiz: pode ficar um pouco atrás, mas tem de ser lido).
   - `rosto` alto em elemento da frente: tire de cima do rosto.
5. **Filme:** `python3 gravar.py plano.json saida.mp4` (~0,3 s por quadro; recorte e rastreio só na 1ª vez de cada trecho).
6. **Conferir:** último quadro de cada cena, legenda legível no celular, nada essencial nos 250 px de cima e 400 px de baixo, som `ffmpeg -i saida.mp4 -af ebur128=peak=true -f null -` (com voz: −14 LUFS).

## 3. Regras de composição deste estilo
- Um herói por momento: um arco OU um empilhado OU um par de cartões, não tudo junto.
- Arco perto da cabeça, com `giro` negativo (começa longe à esquerda e cresce para a direita) e `z` positivo para a perspectiva ficar forte.
- Branco para a palavra principal, vermelho #D60705 para o contraste ("Antes", "técnico", "caro").
- Cartões e directs entram voando e ficam presos no ambiente; saem antes do corte.
- A legenda amarela não compete: fica a 73,5% da altura, sempre na tela, nunca em 3D.

## Limites
- Rastreio 2.5D: em fundo muito próximo com paralaxe forte, use `paralaxe` menor ou `rastreio: "fixo"`.
- Sem borrão de movimento ainda; sem vídeo dentro do cartão (só imagem).
- Testado com vídeo de banco; ajuste a grade com o bruto real.
