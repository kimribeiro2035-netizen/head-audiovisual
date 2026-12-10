# GoX — Loja externa "do chão ao céu" (Seedance 2.5)

## Decupagem das referências (medida)

**LOJA EXTERNA - CONSTRUINDO.mp4** (9 s, 1080×1920, plano único)
- Drone alto, canto frontal esquerdo do estacionamento, olhando para baixo ~30°.
- Push-in lento que desacelera até parar:

| Trecho | Push-in (%/s) |
|---|---|
| 0–1,5 s | 4,5 |
| 1,5–3 s | 3,4 |
| 3–4,5 s | 2,6 |
| 4,5–6 s | 1,6 |
| 6–7,5 s | 0,6 |
| 7,5–9 s | 0 |

- Crescimento total do prédio: ~20%. Câmera travada nos últimos ~3 s. Sem órbita, tremor 0,03% (liso).
- Ordem da obra no vídeo: esqueleto de aço da torre + vitrine térrea → containers amarelos empilhando → torre revestida de preto com o X → carros chegando → palmeiras e paisagismo.

**LOJA EXTERA - take aereo.mp4** (9 s)
- Mesmo ponto de partida do fim do "construindo".
- O drone desce e se aproxima acelerando:

| Trecho | Push-in (%/s) |
|---|---|
| 0–1,5 s | 0,6 |
| 4,5–6 s | 4,8 |
| 7,5–9 s | 11,8 |

- Leve deslocamento para a direita. Um esportivo preto atravessa o estacionamento.

## Plano de edição
1. Clipe gerado (15 s): a loja se monta com gravidade invertida e termina exatamente no **primeiro quadro do take aéreo**.
2. Corte seco para o take aéreo original (9 s). Total: ~24 s.

## Leitura adotada
- "Sem a parte de terra": o estacionamento já está pronto, asfaltado e pintado. A área da loja é uma laje de concreto limpa.
- As peças sobem por alçapões mecânicos na laje, que abrem e fecham sozinhos. Não há solo, rachadura nem escavação.
- A câmera segue o take "construindo": aérea, lenta e travada no fim. Não é o FPV do guia original.

## Configuração
- Modelo: Seedance 2.5 · Duração 15 s · Proporção 9:16 · Áudio ligado · Teste em 720p.
- `@Image 1` = primeiro quadro do take aéreo (`gox-image1-quadro-final.jpg`). Vai no campo de **end frame / last frame**. Se o campo não existir, entra como referência.
- Nunca usar como quadro inicial.

## Prompt

```
@Image 1 is the only reference. @Image 1 shows the exact finished GOX car store and its surroundings, and it defines the final frame of this video: the building's architecture, proportions, materials, colours, logos, parking lot, landscaping, parked cars, neighbourhood, sky and the high aerial three-quarter camera perspective from the front-left corner of the parking lot. @Image 1 is not the opening frame. The video begins with the store not yet built and ends as an exact match to @Image 1.

Create one continuous 15-second aerial construction shot with no cuts. The parking lot is already finished from the first frame: dark asphalt, white diagonal parking stripes, the white kerbs, the curved kerbed planting island in front of the store (still empty, its beds covered in dark decorative gravel), the grass embankment at the bottom right, the street, the neighbouring houses, the green hills and the golden-hour sky with soft pink clouds are already in place and never move. Where the store will stand there is only a flat, clean, light-grey concrete pad.

The entire build happens under INVERTED GRAVITY. For the first 12 seconds every building component rises upward from beneath the concrete pad through clean rectangular steel hatches that slide open in the pad directly below the position where each component will be installed, then slide shut again. The components assemble themselves piece by piece with mechanical precision, like transforming machinery: black steel columns and beams, the steel lattice skeleton of the tall tower on the left corner, floor-to-ceiling glass showroom panels with slim black frames, bright yellow corrugated shipping containers, yellow vertical slat screens, black corrugated tower cladding, the white X logo and the large white GOX letters.

The finished store must remain completely faithful to @Image 1: a two-level container-architecture car dealership; a fully glazed ground-floor showroom glowing with warm interior light, with cars displayed inside; an upper level of bright yellow shipping containers wrapped in yellow vertical slats, with large white GOX letters on the front container; a yellow container cantilevered out to the left with horizontal stripes; a tall black corrugated tower on the left corner carrying a white X logo near its top; a smaller yellow container stacked behind the tower; palm trees and low tropical plants in the curved island; a blue sports coupe parked on the plaza in front of the showroom, a black sports car parked in the lot on the left and dark SUVs parked to the right of the store. Nothing may be added or removed.

00:00–00:01 — THE PAD AWAKENS
Seams of light open across the concrete pad and the first steel hatches slide open. This happens quickly.

00:01–00:03 — STEEL RISES
Black steel columns and beams shoot up out of the hatches, rotate into position and lock together into the frame of the showroom with bright sparks. On the left corner the steel lattice skeleton of the tower climbs upward section by section.

00:03–00:05 — THE SHOWROOM CLOSES
Tall glass panels rise vertically out of narrow slots, flash in the low sun and snap into the black frames one after another, closing the ground floor. The warm interior lights switch on.

00:05–00:07 — THE CONTAINERS TRANSFORM
Yellow shipping containers rise out of the largest hatches with their corrugated walls folded open, unfold like mechanical plates, rotate through 90 degrees and stack onto the showroom roof. The left container slides outward into its cantilever exactly as in @Image 1, and the smaller container locks behind the tower.

00:07–00:09 — THE SKIN WRAPS
A wave of yellow vertical slats ripples across the front container from left to right while black corrugated panels wrap the tower lattice from the bottom to the top.

00:09–00:10 — THE BRAND LOCKS IN
The white GOX letters fly up and lock onto the front container one by one, and the white X logo rides up the tower face and locks near the top. This happens quickly.

00:10–00:12 — EVERYTHING ELSE LIFTS
The palm trees and tropical plants rise above the planting island, and the blue coupe, the black sports car and the SUVs float up out of hatches in their parking bays. All of them hang suspended a few metres above their final spots.

00:12–00:13 — GRAVITY RETURNS
For one instant everything hangs perfectly still. Then gravity switches back to normal.

00:13–00:15 — FINAL LANDING
The palms and plants drop into the planting island and the cars land on their tyres with a short suspension bounce, all in one synchronized impact. The last hatches slide shut and vanish seamlessly into the asphalt and the pad. The final frame is an exact visual match to @Image 1 and is held completely still.

CAMERA
High aerial drone at the front-left corner of the parking lot, about 25 metres up, looking down at about 30 degrees, framing the whole store as in @Image 1. One slow push-in toward the store along the lens axis, about 4% per second at the start and gently easing out, so the store grows about 20% in size in total and the camera arrives on the exact framing of @Image 1 by 00:08. From 00:08 to the end the camera is locked on that framing and only the building components, plants and cars move. No FPV flight, no fly-through, no orbit, no tilt, no roll, no handheld wobble, no whip pans.

GRAVITY RULE — CRITICAL
From 00:00 to 00:12 all components, sparks and concrete dust move UPWARD. From 00:12 to 00:15 gravity is normal and everything still suspended moves DOWNWARD into its final position. Never reverse this logic.

EMERGENCE RULE — CRITICAL
Every component rises out of a steel hatch in the concrete pad or in its parking bay, directly below where it will be installed. Nothing emerges from the street, the neighbouring houses, the sky or empty air. The asphalt, the parking stripes, the kerbs, the grass embankment and the neighbourhood never crack, move or change.

LIGHT
Golden hour, low warm sun from behind the store on the left, warm rim light along the yellow containers, long soft shadows falling toward the bottom right of the frame, the sky with soft pink clouds unchanged from the first frame to the last. The showroom interior glows warm orange once the lights switch on.

AUDIO
Low mechanical hum, steel hatches sliding open and shut, hydraulic hisses, heavy steel locking, glass panels snapping into frames, corrugated metal folding and unfolding, bolts and sparks, rushing air, and a deep synchronized landing impact with tyres and suspension settling at the end. No music.

NEVER
No soil, no dirt, no earth, no excavation, no cracked ground, no cracked asphalt, no construction workers, no people, no cranes, no scaffolding, no extra floors, no extra containers, no extra cars, no text other than GOX and the X logo, no change of building colours, no morphing or redesign of the building, no cuts.
```

## Depois de gerar, conferir
1. A câmera parou no enquadramento do `@Image 1`, ou continuou se aproximando até o fim?
2. Apareceu terra, rachadura ou gente?
3. As peças sobem antes de 00:12 e caem depois?
4. O último quadro encaixa no primeiro quadro do take aéreo, para o corte seco?

---

## Versão 2 — com vídeo de referência (atual)

- `@Video 1` = render "LOJA EXTERNA - CONSTRUINDO" (câmera, altura, ângulo, velocidade). Sem pessoas no vídeo, seguro como referência.
- `@Image 1` = frame inicial enviado pelo Eduardo (pendente).
- `@Image 2` = primeiro quadro do take aéreo, no campo de último quadro.
- 10 s, 9:16, áudio ligado, teste em 720p. Gravidade volta aos 00:08. Câmera trava aos 00:07.
- Edição: clipe gerado (10 s) + corte seco para o take aéreo original (9 s).
- Também está na apresentação "Rising From The Earth", seção Loja GoX, com botão de copiar.

```
@Video 1 is the camera reference. Copy its camera path, height, angle, framing and speed exactly: a high aerial drone at the front-left corner of the parking lot, about 25 metres up, looking down at about 30 degrees, making one slow push-in toward the store that starts at about 4.5% per second and eases out until it stops completely at 00:07, so the store grows about 20% in size in total. From 00:07 to the end the camera is locked and only the building components, plants and cars move. Do not copy the way the building assembles in @Video 1; replace it with the effect described below.

@Image 1 is the opening frame. The video starts exactly on @Image 1.
@Image 2 is the final frame. It shows the exact finished GOX car store and its surroundings: the architecture, proportions, materials, colours, logos, parking lot, landscaping, parked cars, neighbourhood, golden-hour sky and camera framing. The video ends as an exact visual match to @Image 2.

One continuous 10-second aerial shot with no cuts. The parking lot is already finished: dark asphalt, white diagonal parking stripes, white kerbs, the curved kerbed planting island, the grass embankment at the bottom right, the street, the neighbouring houses, the green hills and the sky are in place from the first frame and never move. Everything of the store that is not yet visible in @Image 1 lies hidden beneath its clean concrete pad.

The build happens under INVERTED GRAVITY. Until 00:08 every missing component rises upward from beneath the concrete pad through clean rectangular steel hatches that slide open directly below the position where it will be installed, then slide shut. The components assemble themselves with mechanical precision, like transforming machinery.

00:00–00:01 — Seams of light open across the concrete pad and the first steel hatches slide open. This happens quickly.

00:01–00:03 — Black steel columns and beams shoot up, rotate into position and lock into the showroom frame with bright sparks, while the steel lattice skeleton of the tall tower on the left corner climbs section by section. Tall glass showroom panels rise out of narrow slots and snap into their black frames, and the warm interior lights switch on.

00:03–00:05 — Bright yellow corrugated shipping containers rise out of the largest hatches with their walls folded open, unfold like mechanical plates, rotate through 90 degrees and stack onto the showroom roof. The left container slides outward into its cantilever and the smaller container locks behind the tower.

00:05–00:07 — A wave of yellow vertical slats ripples across the front container while black corrugated panels wrap the tower from the bottom to the top. The white GOX letters fly up and lock onto the front container one by one, and the white X logo locks near the top of the tower.

00:07–00:08 — The palm trees, the tropical plants and the parked cars float up out of hatches in the planting island and in their parking bays and hang suspended a few metres above their final spots.

00:08–00:10 — For one instant everything hangs still. Then gravity switches back to normal: the plants drop into the island and the cars land on their tyres with a short suspension bounce, in one synchronized impact. The last hatches close and vanish seamlessly. The final frame matches @Image 2 exactly and is held still.

GRAVITY RULE — CRITICAL: until 00:08 all components, sparks and concrete dust move UPWARD; from 00:08 everything still suspended moves DOWNWARD. Never reverse this.

EMERGENCE RULE — CRITICAL: every component rises from a steel hatch in the concrete pad or in its parking bay, directly below its final position. Nothing emerges from the street, the houses, the sky or empty air. The asphalt, stripes, kerbs, embankment and neighbourhood never crack, move or change.

LIGHT: golden hour, low warm sun from behind the store on the left, warm rim light on the yellow containers, long soft shadows toward the bottom right, soft pink clouds unchanged from start to end, warm orange glow inside the showroom once its lights are on.

AUDIO: low mechanical hum, steel hatches sliding, hydraulic hisses, heavy steel locking, glass snapping into frames, corrugated metal folding, sparks, rushing air, and one deep landing impact with tyres and suspension settling. No music.

NEVER: no soil, no dirt, no excavation, no cracked ground or asphalt, no workers, no people, no cranes, no scaffolding, no extra floors, containers or cars, no text other than GOX and the X logo, no colour changes, no morphing or redesign of the building, no orbit, no fly-through, no tilt, no handheld wobble, no cuts.
```
