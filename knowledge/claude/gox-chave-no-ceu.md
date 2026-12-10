---
tags: [cliente/gox, video, seedance, animatico, 3d, upscale]
criado: 2026-10-20
atualizado: 2026-10-20
---

# GoX · Chave no céu (take inteiro com câmera em movimento)

Pedido do Eduardo em 20/10/2026, 17:27, com `VIDEO_JOGANDO_A_CHAVE.mp4`: "na hora que ela joga a chave pra cima acontece um movimento de câmera onde a chave fica enquadrada no fundo do céu, a chave girando em câmera lenta, aí ela cai e a personagem segura a chave de novo". Fluxo pedido: cena 3D → aprovação → Seedance → upscale 4K.

- **Situação atual:** o take inteiro do Seedance 2.5 foi gerado e entregue (11 s, 1080p, 176 cr). **Falta decidir o próximo passo:** no take gerado, a câmera ficou parada nos primeiros 5 s e no fim (ver medição abaixo).
- Take gerado:
  - media `c8b5f6df-cc90-405a-98c7-f807f2eb1efd`: https://d2ol7oe51mr4n9.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/c8b5f6df-cc90-405a-98c7-f807f2eb1efd.mp4
  - job `d47267f2-bcab-4385-8009-554a2edff909`.
- Página "Chave no Céu", versão 5 (animático v5): https://claude.ai/artifact/KyD7wj22RfSCFa24TrHWDH

## Take inteiro gerado (20/10, ~22:35) · 176 créditos
- Aprovação: "Aprovado, direto em 1080p". Não teve rascunho.
- Configuração: Seedance 2.5 omni_reference, 11 s, 1080p, 9:16, sem áudio.
- Referências, em ordem: imagem 1 local `3c1b67fe-…`, imagem 2 corpo `7a4c08f9-…`, imagem 3 rosto `58eb439a-…`, imagem 4 chave `066049dc-…`, imagem 5 chave no céu `ce4d45f6-…`, vídeo 1 original `1a688f6e-…`.
- Prompt: `chave/prompt_v5_final.txt`. Mapas: `chave/mapa_brilho_v5.json` e `chave/mapa_sonoro_v5.json`.
- Medição (sandbox `/home/user/chave5`): 265 quadros a 24 fps, 11,04 s.
  - **Modelo, roupa, carro e local: muito fiéis ao original.**
  - **Câmera de 0 a ~5 s: parada.** Deslocamento global de 0 a 1 px por quadro. O modelo copiou a câmera parada do vídeo de referência, como a skill alertava.
  - **5,0–6,4 s:** a câmera sobe e inclina (~20 px por quadro) até o rosto dela, com a chave acima da cabeça.
  - **Câmera lenta de ~5,2 a 8,6 s funcionou.** A chave gira sempre no mesmo sentido: selo (5,9–6,4 s), borda, botões (7,2–7,9 s), borda.
  - **8,9–9,1 s:** a câmera desce rápido (55 a 59 px por quadro em 7 quadros). Não é corte, mas é um tranco.
  - **9,2–11 s:** câmera parada. Ela vira e vai para o carro.
  - Diferente do animático: a chave aparece acima da cabeça dela, com o rosto em quadro. Não fica sozinha no céu.

## Histórico das reprovações
1. **1080p montado (v3 gerado, 132 cr), reprovado.** Palavras dele: "FICOU HORRIVEL, NADA FLUIDO E A CHAVE AINDA VOLTA INVERTIDA… QUERO UM VIDEO COM O MOVIMENTO DE CAMERA CINEMATICA USANDO GRAFICO DE MOVIMENTO CERTO… CRIAR A CENA INTEIRA". Causas:
   - o giro trocava de sentido entre os planos A e B;
   - a colagem deu tranco.
2. **Animático v4, reprovado.** Ele escreveu: "Está acontecendo uma gafe porque, antes do trecho, não tem uma movimentação de câmera acontecendo para que esse take aconteça… o take inteiro… seja correto". Causas:
   - o começo e o fim eram o original com a câmera parada;
   - a velocidade caía de uma vez.

## Animático v5 (aprovado)
- **Cena:**
  - three.js;
  - manequim articulado com a ação do original;
  - Range Rover em volume e a chave Land Rover;
  - arquivo `chave3d/scene5.html`.
- **Câmera, um movimento só:**
  - órbita contínua da esquerda para a direita;
  - Hermite mais suavização gaussiana de 0,2 s;
  - a velocidade nunca chega a zero.
- **Fases:**
  - 1 chegada, 0–3,9 s;
  - 2 aproxima, 3,9–4,96 s;
  - 3 sobe com a chave, 4,96–5,7 s;
  - 4 céu em câmera lenta, 5,7–8,7 s;
  - 5 desce, 8,7–9,4 s;
  - 6 saída, 9,4–11 s.
- **Tempo:** rampa contínua 100% → 5% → 100%, com rampas de 0,27 s.
- **Chave:** 3 voltas no voo, sempre no mesmo sentido; sai e volta com os botões para cima.
- **Arquivos:**
  - `animatico_chave_no_ceu_v5.mp4`: 9:16;
  - `quadro_chave_no_ceu_v5.mp4`: 16:9, com o original, o 3D, o mapa e o gráfico (`scripts/animatic_chave_v5.py`).

## Decisões do Eduardo (20/10)
- 17:33: mandou a foto da chave.
- 17:57: "mostre o lado da logo". 18:09: "natural, sem travar na logo". 18:10: "girar na vertical".
- ~18:20: aprovou a v3 (132 cr), com "só 1080p por enquanto".
- Noite: reprovou o 1080p montado e depois o animático v4.
- ~22:15: aprovou o v5, "direto em 1080p" (176 cr).
- **Regras:**
  - O giro é vertical e sempre no mesmo sentido.
  - A chave não fica parada no logo.
  - A chave volta para a mão como saiu.
  - A cena é inteira, sem colagem.
  - A câmera se move do primeiro ao último quadro.

## Vídeo base (medido)
7,04 s, 1080×1920, 25 fps, 176 quadros. Áudio só de ambiente (−27 dB). Céu em 255.
- q124 (4,96 s): a chave sai da mão direita.
- q136 (5,44 s): a chave volta para a palma.
- A mão esquerda fica no joelho.
- O carro é um Range Rover Sport grafite com placa GoX.

## Gastos nesta cena
- 132 cr na v3 (imagem + 2 planos).
- 176 cr no take inteiro v5.
- Total: 308 cr.

## Lições
- **Com o vídeo original em `video_references`, o Seedance copia a câmera parada do original,** mesmo com o texto pedindo movimento. Para a câmera andar, gerar só com imagens ou dar uma referência de movimento sem gente.
- O Seedance 2.5 `omni_reference` não respeita o start_image. O end_image segura, mas faz o movimento parar.
- Não gerar a ação em dois planos quando há giro.
- Colagem não vira fluidez.
- O animático tem que mostrar a câmera no take inteiro.
- O modo rascunho do Seedance 2.5 (`draft`) gera em 480p (33 cr por 11 s) e dá para finalizar em 1080p. Validar o movimento barato antes do 1080p.
- Upload para o Higgsfield: o contêiner não alcança o Higgsfield. Os arquivos sobem pelo sandbox (media_upload + PUT + media_confirm).
