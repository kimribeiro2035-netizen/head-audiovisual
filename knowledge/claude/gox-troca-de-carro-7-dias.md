---
tags: [cliente/gox, video, genjutsu, higgsfield, storyboard, animatico, entregue]
criado: 2026-10-19
atualizado: 2026-10-19
---

# GoX · Sete dias, sete carros (troca de carro por palavra)

Pedido do Eduardo em 19/10/2026, 15:11: usar o vídeo `VIDEO_DE_TROCA_DE_CARRO.mp4` como base e trocar só o carro, um carro por palavra (SUNDAY a SATURDAY). **Entregue em 19/10 à noite.**

- **Vídeo final:** `SETE_DIAS_SETE_CARROS.mp4`, 15,52 s, 1080×1920, 25 fps, áudio original. No Higgsfield: media `1c756b1b-bb94-4941-a1af-4193a5b445e8` (https://d2ol7oe51mr4n9.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/1c756b1b-bb94-4941-a1af-4193a5b445e8.mp4).
- Página "Sete Dias, Sete Carros": https://claude.ai/artifact/XkgPmz4APj2RP9UBp2GohH (storyboard v3 + animático)
- **Créditos gastos: 492** (saldo 5.047,84 → 4.555,84), exatamente o aprovado.

## Ordem final (v3, aprovada)
| Palavra | Quadros | Carro |
|---|---|---|
| (abertura) | 0–17 | Range Rover original |
| SUNDAY | 18–45 | Porsche Taycan 4S, preto |
| MONDAY | 46–73 | BMW 320i M Sport, azul Portimão |
| TUESDAY | 74–101 | Porsche Cayenne, prata |
| WEDNESDAY | 102–128 | Mercedes-Benz C300 AMG Line, branco |
| THURSDAY | 129–140 | Corvette Stingray C8, vermelho |
| FRIDAY | 141–155 | Tesla Cybertruck, inox |
| SATURDAY → fim | 156–387 | Range Rover original (porta fecha, sai, logo GOX) |

## Decisões do Eduardo (19/10)
- 15:51 "Fazer com o Genjutsu não é mais fácil?" → Genjutsu (`hf_mult_replace_object`) é a ferramenta usada.
- "SUNDAY já tem que trocar o carro"; depois, 16:03, "na parte final não tá trocando" → Range Rover original volta no SATURDAY (troca nas 7 palavras).
- Sem preferência → BMW Série 3, cores da proposta, fotos de referência geradas no lugar.

## Receita que funcionou (repetível)
1. Tirar as palavras do vídeo antes de mandar para a IA: faixa y 575–730 trocada pelo quadro 0 (sem texto), com 25 px de transição, poupando o poste (x 890–950).
2. Foto de referência de cada carro: Nano Banana 2.1, 2K, 9:16, editando o quadro 227 limpo ("replace the Range Rover with…, same spot, side profile facing left, real proportions"), `enable_image_search: true`. 2 cr cada.
3. Genjutsu 1080p, janela de 4 s (100 quadros) por carro com o trecho da palavra no meio: Taycan 0,00 · BMW 0,40 · Cayenne 1,52 · C300 2,60 · Corvette 3,40 · Cybertruck 3,92 s. 80 cr cada; ~13 min por lote.
4. **O Genjutsu devolve 89 quadros a 24 fps para 100 quadros de entrada** (mesmo conteúdo, comprimido): quadro gerado k = round(j × 88/99), j = quadro dentro da janela. Com isso a modelo fica no mesmo passo do original em todos os cortes.
5. Montagem (sandbox do Higgsfield, `assemble.py`): ganho/offset por canal medido no céu e no chão (erro de fundo caiu de 2,9 para 1,3), palavras do original recolocadas por recorte de cor (azul-petróleo contra a placa limpa), original puro nos trechos do Range Rover, áudio original copiado.
6. Medido no final: salto de fundo nos cortes 0,7–1,5 (vizinho natural do original: 0,9); nos dois cortes da Cybertruck, 2,7–3,0 por textura do chão, sem diferença de luz (luminância igual ±1).

## Limites técnicos
- O contêiner da conversa **não alcança** `upload.higgsfield.ai` nem a CDN do Higgsfield (403 no proxy). Todo o trabalho com mídia roda no **sandbox do Higgsfield** (`sandbox_exec`, ffmpeg + numpy + Pillow); o vídeo original entra pelo widget de envio (Eduardo seleciona o arquivo). Arquivos ficam em `/home/user/troca` no sandbox (src, clean, win, gen, final).
- Calibração da câmera: roda dianteira x=175 px, chão y≈1194 px, 235 px/m no entre-eixos, 188 px/m nos balanços, 215 px/m na altura.
