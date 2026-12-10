---
tags: [imobiliario, ia-video, seedance, prompt, cliente/gox]
criado: 2026-09-29
atualizado: 2026-10-01
fonte: claude-project-vmf
---

# Prompt — obra vira loja pronta, com o vídeo de drone

Feito em 29/09/2026 no chat "Prompt para vídeo da loja". O pedido: gerar um vídeo com a loja pronta e o terreno asfaltado, trocando a loja em obra do vídeo pela loja da imagem. Ainda não foi gerado.

É a receita C de [[imobiliario-metodo-video-ia]]. O princípio (vídeo dá o movimento, imagem dá o conteúdo, keyframe trava o cenário) está em [[magnific-genjutsu-workflow]].

## O material

- `Drone_-_Gox.mp4`: take único de 9,5 s em 4K, 16:9. Drone alto em 3/4 frontal, descendo e avançando devagar.
- No vídeo: um Porsche 911 GT3 preto entra pela esquerda e cruza até o centro; duas Range Rover paradas à direita; sol baixo vindo da esquerda, sombras longas; prédio em obra, chão de terra.
- Foto da loja pronta, tirada do chão e de frente.
- `drone_gox_frame01.jpg`: primeiro quadro do drone em 4K, exportado para servir de base do keyframe.

**Atenção:** a loja descrita neste prompt (chapa preta, dois andares de vidro fumê, letreiro GO-X em aço escovado) tem aparência diferente da loja dos renders de 01/10 (contêineres amarelos, brises, torre com o X). Falta confirmar se é a mesma unidade em outra versão do projeto ou outra loja.

O ângulo da foto é muito diferente do ângulo do drone. Por isso o trabalho é em dois passos: sem o keyframe, o modelo tende a ignorar o cenário.

## Passo 1 — keyframe (editor de imagem)

Entradas: imagem 1 = `drone_gox_frame01.jpg`; imagem 2 = foto da loja.

```
Edit image 1. Keep the exact camera angle, framing, lens, drone height, the black Porsche 911 GT3 (position, wing, shadow), the two Range Rovers on the right, the neighbouring houses, trees, street and the low golden-hour sun from the left with long shadows. Change only two things:

1. The building: replace the unfinished structure with the finished GO-X store from image 2, same footprint and volume. Matte black corrugated metal cladding, two floors of full-height tinted glass in black frames, flat roof with black trim. The large brushed-steel "GO-X" letters with the lime-yellow dash on the upper-left glass module of the front facade, facing the camera exactly as in image 2. No scaffolding, no exposed trusses, no construction material, no protective film on the glass. Glass reflects the sky and the trees.

2. The ground: the whole dirt lot becomes fresh dark-grey asphalt, smooth and clean, with a light-grey concrete kerb and a narrow paved walkway along the building base. No red soil, no gravel, no tyre tracks, no fence or construction cone.

Photorealistic, same colour grade and light as image 1. The car's shadow falls on the asphalt with the same shape and direction.
```

## Passo 2 — vídeo (Seedance 2.5 em modo de referências, ou o Genjutsu do Higgsfield)

Entradas: `@Video1` = drone original; `@Image1` = keyframe do passo 1, também como quadro inicial; `@Image2` = foto da loja. Duração de 9,5 s, 16:9, rascunho em 720p.

```
Single continuous take, strictly no cuts.

Reference map:
@Video1 is motion only. Copy its drone camera path frame by frame — slow descent and gentle push-in toward the building, same framing, lens and timing — and the exact movement of the black Porsche 911 GT3: entering from the left, driving slowly across the lot and turning toward the centre, same position in frame, same scale, same speed, wheels turning with the ground. The Porsche and the two parked Range Rovers stay exactly as in @Video1. Ignore @Video1's unfinished building and dirt ground — nothing of them survives.
@Image1 is the first frame and the look of the whole shot: the finished GO-X store and the asphalt lot seen from the drone.
@Image2 is the store's identity: black corrugated cladding, two floors of tinted glass in black frames, large brushed-steel "GO-X" letters with the lime-yellow dash on the upper-left glass of the front facade. Keep the letters sharp, correctly spelled and fixed to the facade throughout.

Ground: fresh dark-grey asphalt across the entire lot, clean, no dirt, no gravel, no red soil, no construction material.
Light: low golden-hour sun from the left, long shadows to the right, constant, no flicker. The Porsche casts a solid contact shadow on the asphalt; its black paint reflects the sky and the glass facade.
Camera: identical path to @Video1, no added moves, no reframing.
Audio: soft engine rumble of the Porsche and light outdoor ambience. No music.
Last frame: the Porsche at the centre of the lot, broadside, in front of the finished GO-X store, at the final framing of @Video1.
Never: no cuts, no scaffolding, no unfinished structure, no dirt ground, no misspelled or melting logo, no extra cars, no people, no change to the camera path.
```

## Onde costuma quebrar

- **O letreiro "GO-X" deforma quando a câmera se move.** Subir a resolução só no take aprovado. Se continuar deformando, gerar sem letreiro e aplicar o logo na edição, com track de 4 pontos na fachada. É o caminho mais seguro para marca.
- **A estrutura em obra vaza do vídeo** (andaime, treliça aparente). Usar a troca de objeto do Higgsfield (`hf_mult_replace_object`) com o keyframe como referência. Ela respeita melhor o fundo original.

## Para usar em outro imóvel

Trocar no keyframe a descrição do prédio e do piso; trocar no vídeo a descrição do que se move (aqui, o Porsche) e a identidade do prédio. O resto do prompt fica igual: mapa de referências, luz, câmera, último quadro e lista de proibições.

## Relacionadas
- [[nucleo-imobiliario]]
- [[imobiliario-metodo-video-ia]]
- [[gox-loja-ficha-do-projeto]]
- [[gox-loja-externa-do-chao-ao-ceu]]
- [[magnific-genjutsu-workflow]]
