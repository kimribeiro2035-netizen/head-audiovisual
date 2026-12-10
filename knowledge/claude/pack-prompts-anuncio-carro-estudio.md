# Pack de prompts — anúncio de carro no estúdio (Seedance 2.5 · Higgsfield)

Feito em 21/09/2026 a partir dos vídeos `RANGE_ROVER_2020_-_DISPONIVEL.mp4` (17 s) e `RANGE_ROVER_SPORT_2022_-_DISPONIVEL.mp4` (19 s). Complementa `carro-que-cai-do-ceu.md` (Urus + Cayenne).

## Anatomia do anúncio (o que é geração e o que é edição)

| Tempo | Plano | Origem |
|---|---|---|
| 0–2,5 s | Queda no estúdio escuro: carro minúsculo no alto à esquerda, faróis acesos, cai na diagonal, pousa na poça do spot, sopro de névoa | **Prompt A** (5 s, acelerar na edição) |
| 2,5–5 s | Hero parado 3/4 frontal + título "RANGE ROVER Sport" | Sobra do Prompt A + texto na edição |
| 5,2 s | Flash branco + card "MODELO 2022 / A partir de R$ X /mês" sobre perfil lateral | Frame do **Prompt B** + texto na edição |
| 5,3–7 s | Órbita lenta 3/4 frontal | **Prompt B** |
| 7–10,6 s | Macros: vent do para-lama + roda, chicote da carroceria, raios da roda, farol (assinatura LED acesa) | **Prompts C1, C2, C3** (chicotes = speed ramp na edição) |
| 10,6–14 s | Traseira: centro → 3/4 traseira, selos "Incluso · IPVA · Manutenção · Seguro" | **Prompt D** + selos na edição |
| 14–17 s | 3/4 frontal baixo, flash, 3/4 traseira aberta | Cortes curtos de B e D |
| 17–19 s | Wide parado + logo GOX | **Prompt E** + logo na edição |

Regra do formato: cada corte no anúncio tem 1–2 s. Gerar tudo em 5 s e cortar curto na edição (sobra material, transições ficam secas).

## Referências (o que anexar)

- `@Image1` = **carro no estúdio, 3/4 frontal**, faróis acesos, piso polido refletindo, spot branco frio de cima/frente, paredes chumbo indo pro preto. Uma imagem só faz carro + lugar. **Anexar primeiro** (a geração herda a proporção da primeira imagem → 9:16).
- `@Image2` = **mesmo carro, 3/4 traseira**, mesmo estúdio, lanternas acesas, placa GO-X. Só para o Prompt D.
- Gerar as duas imagens no Higgsfield a partir de uma foto real do carro (3/4, carro inteiro, nada na frente). Prompt de imagem:

```
The exact same car as the reference, same colour, same wheels, same trim, license plate "GO-X", parked in a dark charcoal photo studio: smooth polished dark concrete floor with soft mirror-like reflections, walls fading to black, one cool white spotlight from above and slightly in front creating a pool of light on the floor around the car, thin haze catching the light. Front three-quarter view from headlight height, headlights on, whole car in frame with room above and below, vertical 9:16, photoreal automotive advertising photograph. No people, no text, no logos on the walls, no other cars.
```
Para a `@Image2`: trocar "Front three-quarter view… headlights on" por "Rear three-quarter view from taillight height, taillights on".

Variante "estúdio 2020" (tubos de LED no teto): acrescentar `several thin white LED light tubes crossing at angles high on the ceiling, reflected in the floor` nas imagens e no bloco Lighting dos prompts.

## Ajustes no Higgsfield

Video → Create video → anexar `@Image1` primeiro → colar o prompt inteiro com as quebras → Seedance 2.5 · 5 s · 9:16 · 1080p. Rascunhar em 720p/fast, subir pra 1080p só o plano aprovado. Recusar qualquer preset que o servidor sugerir (`declined_preset_id`). Via MCP: `generate_video`, `model: seedance_2_5`, `mode: omni_reference`, `image_references` = media_id do upload.

Atalho pra queda: Genjutsu motion control (`hf_mult_motion_control`) com `video_references` = take aprovado da queda (Urus `1bf6219b…` ou o bruto do Range Rover) e `image_references` = imagem do carro novo. Copia queda, câmera e pouso sem reescrever física. Sai sem áudio — usar o áudio do take original.

## Trocas por carro (só isso muda)

1. `[COR] [CARRO]` — ex.: `dark grey Range Rover Sport`, `black BMW X6`, `white Porsche Macan`
2. `[PESO]` — SUV grande 2.5-ton · SUV médio 2.2-ton · sedã/esportivo 1.8-ton
3. Se o estúdio for o dos tubos de LED, acrescentar a frase dos tubos no Lighting.
Não acrescentar mais nada: cada frase extra disputa os mesmos 5 segundos.

---

## Prompt A — Queda no estúdio (5 s · @Image1)

```
Single continuous take, strictly no cuts.
Physics: real gravity throughout — the car is a heavy [PESO] SUV in free fall, accelerating continuously from the very first frame until impact. It never hovers, never floats, never glides, never pauses mid-air, and never changes size abruptly. It is already falling when the video starts — it does not pop into the scene.

0s–1s: The dark studio from @Image1, camera locked low at wheel height. The [COR] [CARRO] from @Image1 is already in frame on the very first frame: a small distant silhouette high in the upper-left of the frame, about one tenth of the frame wide, headlights on and cutting through thin haze, dropping visibly fast and growing steadily larger.

1s–2s: The car keeps accelerating diagonally down toward the pool of spotlight at the centre of the floor, now about half the frame wide, nose down a few degrees, slight motion blur on its edges, headlight beams sweeping the haze.

2s–3s: Impact. The front wheels touch a fraction before the rear, the suspension gives a few centimetres in one damped sink, and a low ring of fine dust and haze bursts outward across the polished floor and fades. The car never bounces, never rocks, never tilts more than a few degrees.

3s–5s: The car sits perfectly still, parked exactly as in @Image1, front three-quarter view, headlights on, mirrored in the polished floor, haze thinning slowly. Nothing else moves.

Camera: locked static wide shot, vertical 9:16, no push-in, no handheld wobble.
Lighting: one cool white spotlight from above and slightly in front, a pool of light on the floor, walls falling off to black, thin haze catching the light, no colour shift through the take. No lens flares, no extra lights, no visible ceiling rig.
Audio: air rushing louder as the fall speeds up, one heavy muffled impact with a short empty-warehouse echo, dust settling, faint engine idle. No music.
Last frame: the parked car from @Image1, haze clearing, dark studio behind it.
Never: no cuts, no people, no text, no logos, no second car, no open doors, no open bonnet, no camera movement.
```

Depois: acelerar a queda na edição (~2,1x até pouco antes do impacto, 1,35x na aproximação, 100% do impacto em diante — receita e ffmpeg no artefato do Urus, seção 07). A queda do anúncio original dura ~2,3 s.

## Prompt B — Hero, órbita 3/4 frontal → perfil (5 s · @Image1)

```
Single continuous take, strictly no cuts.
The [COR] [CARRO] from @Image1 is parked in the dark studio from @Image1, front three-quarter view, headlights on, mirrored in the polished floor. The car is completely still for the whole clip; only the camera moves.

0s–5s: One slow, perfectly smooth lateral dolly at headlight height, moving from the front three-quarter around toward the side of the car, keeping the whole car in frame with air above and below, constant speed, arriving at a clean full side profile on the last frame. Reflections slide across the paint as the angle changes.

Camera: motorized slider move, perfectly smooth, no handheld wobble, no zoom, no tilt, no speed changes.
Lighting: one cool white spotlight from above and slightly in front, pool of light on the floor, walls falling off to black, thin haze, no colour shift. No lens flares.
Audio: quiet studio room tone, faint engine idle. No music.
Last frame: full side profile of the car, whole car in frame, mirrored in the floor.
Never: no cuts, no people, no text, no logos, no second car, no open doors, no wheels turning, no car movement.
```

O frame final (perfil) é o fundo do card de preço.

## Prompt C1 — Macro flanco: vent + roda (5 s · @Image1)

```
Single continuous take, strictly no cuts.
Extreme close-up on the [COR] [CARRO] from @Image1 in the dark studio from @Image1. The car is completely still; only the camera moves.

0s–5s: The camera glides slowly along the side of the car at wheel-arch height, starting on the front fender air vent and sliding back across the front wheel and the lower door, shallow depth of field, the alloy wheel spokes and brake caliper sharp as they pass, the paint filling most of the frame with soft sliding reflections of the spotlight.

Camera: slow motorized slider, constant speed, macro lens, shallow depth of field, no handheld wobble, no zoom.
Lighting: one cool white spotlight from above, hard highlight line running along the body, background falling to black. No lens flares.
Audio: quiet studio room tone. No music.
Last frame: the front wheel and lower door filling the frame.
Never: no cuts, no people, no text, no reflections of people or camera in the paint, no wheel turning, no car movement.
```

## Prompt C2 — Macro farol (5 s · @Image1)

```
Single continuous take, strictly no cuts.
Extreme close-up on the front headlight of the [COR] [CARRO] from @Image1 in the dark studio from @Image1. The car is completely still; only the camera moves.

0s–5s: The headlight's LED daytime-running signature is lit, crisp and bright. The camera drifts very slowly from the outer edge of the headlight across the lamp toward the grille, shallow depth of field, the lit signature staying sharp while the grille mesh comes into focus at the end.

Camera: slow motorized drift, constant speed, macro lens, shallow depth of field, no handheld wobble, no zoom.
Lighting: cool white spotlight from above, the headlight itself as the brightest source, background falling to black. No lens flares, no bloom.
Audio: quiet studio room tone, faint electrical hum. No music.
Last frame: the lit headlight signature and the edge of the grille filling the frame.
Never: no cuts, no people, no text, no flicker in the headlight, no car movement.
```

## Prompt C3 — Macro roda (5 s · @Image1)

```
Single continuous take, strictly no cuts.
Extreme close-up on the front alloy wheel of the [COR] [CARRO] from @Image1 in the dark studio from @Image1. The car is completely still; only the camera moves.

0s–5s: The camera arcs slowly around the wheel at hub height, from a straight-on view of the spokes to a slight angle, shallow depth of field, the machined spoke faces catching the spotlight, the brake caliper visible between the spokes, the tyre sidewall soft in the foreground.

Camera: slow motorized arc, constant speed, macro lens, shallow depth of field, no handheld wobble, no zoom.
Lighting: cool white spotlight from above, hard highlights on the machined spokes, background falling to black. No lens flares.
Audio: quiet studio room tone. No music.
Last frame: the wheel at a slight angle filling the frame, spokes sharp.
Never: no cuts, no people, no text, no wheel rotation, no car movement.
```

Os chicotes de carroceria do anúncio (frames borrados) são speed ramp + motion blur na edição em cima dos macros — não pedir "whip" ao modelo.

## Prompt D — Traseira, centro → 3/4 (5 s · @Image1 estúdio, @Image2 carro traseira)

```
Single continuous take, strictly no cuts.
The [COR] [CARRO] from @Image2 is parked in the dark studio from @Image1, seen from directly behind, taillights on, license plate exactly as in @Image2, mirrored in the polished floor. The car is completely still for the whole clip; only the camera moves.

0s–5s: One slow, perfectly smooth lateral dolly at taillight height, moving from dead-centre rear around toward the rear three-quarter, keeping the whole car in frame with air above and below, constant speed, arriving at a clean rear three-quarter view on the last frame. The red taillight glow reflects on the floor.

Camera: motorized slider move, perfectly smooth, no handheld wobble, no zoom, no tilt.
Lighting: one cool white spotlight from above and slightly behind, pool of light on the floor, walls falling off to black, thin haze, no colour shift. No lens flares.
Audio: quiet studio room tone, faint engine idle. No music.
Last frame: rear three-quarter view of the car, whole car in frame, mirrored in the floor.
Never: no cuts, no people, no text other than the license plate, no logos on the walls, no second car, no open tailgate, no car movement.
```

Se anexar só `@Image1` (frontal) e pedir traseira, o modelo inventa a traseira — a placa pesa mais que o texto. Gerar a `@Image2`.

## Prompt E — Wide parado pra cartela final (5 s · @Image1)

```
Single continuous take, strictly no cuts.
Locked static wide shot of the [COR] [CARRO] from @Image1 parked in the dark studio from @Image1, front three-quarter view, the car small at the centre of the frame with a lot of dark space above it for a title, headlights on, mirrored in the polished floor.

0s–5s: Nothing moves except thin haze drifting very slowly through the spotlight beam and a subtle shimmer of the reflection on the floor. The car and the camera are perfectly still for the whole clip.

Camera: locked static, vertical 9:16, no push-in, no drift.
Lighting: one cool white spotlight from above and slightly in front, pool of light on the floor, walls to black, thin haze. No lens flares.
Audio: quiet studio room tone, faint engine idle. No music.
Last frame: identical to the first frame.
Never: no cuts, no people, no text, no logos, no camera movement, no car movement.
```

## Verificação (antes de opinar)

Extrair frames com ffmpeg e olhar: (1) o dolly chegou no destino ou passou? (2) apareceu algo proibido (gente, texto, segundo carro, porta aberta)? (3) o carro é o meu (rodas, grade, cor)? (4) na queda: ele já está caindo no primeiro frame e não flutua? (5) o último frame serve de fundo pro texto?

## Defeitos comuns → causa
- Carro flutua na queda → falta a linha Physics, ou queda espalhada demais. Cravar start/end frame.
- Dolly passou do ponto / continuou girando → normal; usar `end_image` com a vista de destino ou cortar na edição.
- Traseira errada → gerou sem `@Image2`.
- Macro mostrou o carro inteiro → faltou "filling most of the frame" e a lista de proibições.
- Cortou no meio → pediu coisa demais; tirar um bloco, nunca a linha "no cuts".
