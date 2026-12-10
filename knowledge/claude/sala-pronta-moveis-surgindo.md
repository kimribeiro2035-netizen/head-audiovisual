# Sala pronta com móveis surgindo — vídeo real + render (Seedance 2.5 · Higgsfield / Magnific)

Feito em 21/09/2026, atualizado 22/09 com o caso da sala de reunião e a versão universal.

## Princípio
`@Video1` = vídeo real (câmera, geometria, elemento estrutural). `@Image1` = render (acabamentos, móveis, luz). O prompt manda seguir a câmera do vídeo frame a frame e trocar o conteúdo pelo do render, com os móveis surgindo em "pop" na ordem em que a câmera chega neles.

## Workflow no Magnific (Space) — ordem dos nodes
**Upscale (render) → Keyframe (imagem) → Upscale (keyframe) → Gerador Seedance 2.5 → Upscale (vídeo)**
- Gerador: vídeo na porta de vídeo (`@Video1`), render upscalado na 1ª porta de imagem (`@Image1`), keyframe no **start frame**, duração = duração do vídeo, resolução máxima.
- Magnific referencia como `@Image1`, `@Video1`, `@Audio1` (sem colchetes, maiúscula), numeração pela ordem de entrada.
- Upscale das referências no modo mais fiel (criatividade mínima) — a referência ruim entra no vídeo; texto não conserta placa.
- Nunca escrever "render" ou "3D" no prompt; dizer "photograph".

## PROMPT UNIVERSAL (sem descrição de ambiente) — usar por padrão

```
Single continuous take, strictly no cuts. Follow the exact camera movement, framing, lens and timing of @Video1 frame by frame, from the same position inside the space. The camera path never changes. The viewpoint of @Image1 is NOT used: @Image1 provides only the finishes, the furniture, the objects and the light — never the camera angle.

From the very first frame the space is the finished interior shown in @Image1: every wall, ceiling, floor, window and fixed architectural element of @Video1 wears the finishes of @Image1, in the same positions they have in @Video1. No construction materials, no bare surfaces, no tarps, no cables, no dust, no stains.

The first frame has no furniture and no loose objects. The furniture and objects from @Image1 pop into place during the camera move, one at a time, in the order the camera reaches their spots: the largest pieces first, then the seating, then the small objects, plants and wall pieces last.

Each piece appears with one quick pop — a fraction of a second from nothing to full size, already at its final size, length and position — no fading, no floating, no sliding in, no growing, no stretching. What has appeared never moves again. By the last frame every piece is placed exactly as in @Image1, and nothing exists that is not in @Image1.

Lighting: exactly the light of @Image1, constant, no colour shift, no flicker.
Image quality: photoreal, shot on a full-frame cinema camera with a sharp prime lens, crisp fine detail in every surface and material, natural micro-contrast, clean image with no noise, no blur, no softness, no smearing, no plastic or CGI look, no over-smoothing. The references define what is in the scene, not the image quality: the output is sharper and cleaner than any reference.
Audio: quiet room tone, one soft dull thump per piece landing. No music.
Last frame: the finished furnished space of @Image1, seen from the final camera position of @Video1.
Never: no cuts, no people, no text, no change to the camera path, no viewpoint taken from @Image1, no extra furniture, no furniture changing size or shape, no construction materials visible.
```

### Keyframe universal (node de imagem) — `@Image1` = 1º frame do vídeo, `@Image2` = render
```
Keep the exact camera angle, lens, framing and perspective of @Image1. Rebuild this space as finished, applying only the finishes, materials and light of @Image2 to the walls, ceiling, floor, windows and fixed architectural elements exactly where they are in @Image1. Empty: no furniture, no loose objects, no plants, no screens. No construction materials, no tarps, no stains, no cables. Photoreal photograph, sharp fine detail, clean, no noise, no CGI look.
```

Por job muda só: os arquivos (vídeo, render, 1º frame do vídeo), a duração e o upscale. Quando voltar ao prompt específico: ambiente com muita mobília igual (open space) — "largest pieces first" vira uma leva só; uma frase descrevendo os grupos resolve.

## Caso 1 — Sala ADM (21/09)
`SALA_ADM_01-.mp4` (4,8 s, sala em obra) + render (nogueira, LED, carpete, mesa, poltronas caramelo, iMac). Vídeo termina quase no enquadramento do render. Prompt específico:

```
Single continuous take, strictly no cuts. Follow the exact camera movement, framing, timing and lens of @Video1 frame by frame — the same handheld path from the ceiling down and around the black-framed glass door into the room. The camera path never changes.

The room is the finished office of @Image1 from the very first frame: walnut wood-panelled wall, black ceiling with the warm LED light line, grey carpet tiles, black venetian blinds with soft daylight, the black steel and glass door exactly as in @Video1. No bare concrete, no corrugated metal, no cables, no dust.

The furniture from @Image1 pops into place during the camera move, in this order, as each spot comes into view: first the wooden executive desk with its dark base at the back wall; then the tan leather office chair behind it and the iMac on the desktop; then the two tan leather armchairs with black steel frames in the foreground, one then the other; last the round black side table with the small plant, and the tall plant in the black pot by the window.

Each piece appears with one quick pop — a fraction of a second from nothing to full size — no fading, no floating, no sliding in. What has appeared never moves again. By the last frame every piece is placed exactly as in @Image1.

Lighting: warm LED ceiling line and soft daylight through the blinds, constant, no colour shift, no flicker.
Audio: quiet room tone, one soft dull thump per piece landing. No music.
Last frame: the finished furnished room of @Image1, seen from the final camera position of @Video1.
Never: no cuts, no people, no text, no change to the camera path, no doors moving, no extra furniture, no furniture changing shape or colour, no construction materials visible.
```
Variante "obra → pronta": trocar o 2º parágrafo por `The room starts exactly as in @Video1 — bare concrete floor, corrugated black metal ceiling, dust. During the first second, as the camera comes down, the finishes of @Image1 sweep in from the far wall toward the camera: walnut wood panels, black ceiling with the warm LED line, grey carpet tiles, black venetian blinds. This happens quickly. The bare concrete never shows through a finished surface.`

## Caso 2 — Sala de reunião (22/09) — o take que saiu errado
`IMG_8170.MOV` (4 s, dentro da sala, pan da parede de vidro à esquerda até o forro escuro à direita) + render (ripado de madeira, LED, carpete, mesa longa, cadeiras caramelo, TV com logo GOX). Gerado no Magnific: 9 s, 2160×3840.

Diagnóstico (frames comparados):
1. **Câmera do render, não do vídeo** — o gerado começa fora da sala olhando a divisória de vidro, empurra pra dentro e termina no eixo da mesa (ângulo do render). Render e vídeo de pontos de vista diferentes → a imagem venceu.
2. **Duração 9 s pra vídeo de 4 s** — sobrou hold parado e liberdade pra inventar câmera. Duração = duração do vídeo.
3. **Mesa "cresceu"** em vez de pop (surgiu como banquinho e se esticou). Cadeiras deram pop certo.

Correção: keyframe no ângulo do 1º frame do vídeo como start frame (prompt universal acima), duração 5 s, e no prompt: "The viewpoint of @Image1 is NOT used", "already at its final size, length… no growing, no stretching", "no viewpoint taken from @Image1". Se ainda puxar pro ângulo do render: regravar o vídeo terminando no enquadramento do render.

## Regras de troca (prompt específico)
- Ordem dos móveis = ordem em que a câmera chega neles no vídeo.
- Máximo 4 blocos de móveis; ambientes cheios → agrupar.
- Cor e material de cada móvel sempre.
- Elemento estrutural do vídeo nomeado "exactly as in @Video1".
- Vídeo e render do mesmo ponto de vista. Duração = vídeo.

## Riscos mapeados
- Ignora o render ou ignora o vídeo → ângulos diferentes; keyframe no start frame; em último caso `end_image` = render.
- Dissolve em vez de pop → reforçar "one quick pop", proibir growing/stretching/sliding.
- Duração maior que o vídeo → hold parado + câmera inventada.
- Referência de baixa qualidade → vídeo de baixa qualidade; upscale antes, bloco "Image quality" no prompt, upscale do vídeo depois. "8K / masterpiece" no prompt não faz nada.
- Na edição: o vídeo real (obra) entra antes do take gerado, cortando no último frame.
