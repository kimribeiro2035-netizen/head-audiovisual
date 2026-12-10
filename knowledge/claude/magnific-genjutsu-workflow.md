# "Genjutsu" no Magnific — workflow de transferência de movimento / sujeito / cenário (Seedance 2.5)

Feito em 22/09/2026. Objetivo: reproduzir no Space do Magnific o que o Genjutsu do Higgsfield faz — vídeo de referência como base de movimento e enquadramento; imagens de referência trocando o sujeito (carro ou pessoa), o cenário e a luz.

Princípio: Genjutsu = Seedance 2.5 em omni reference + prompt que declara o que tirar de cada referência. No Magnific, o mesmo é um gerador Seedance 2.5 com portas de vídeo/imagem e um node de texto com prompt fixo.

## Nodes do template (criar uma vez, salvar)

| Node | Porta | Papel | Cuidados |
|---|---|---|---|
| Vídeo "BASE" | vídeo | `@Video1` — câmera, enquadramento, lente, timing, coreografia do sujeito | Duração da geração = duração dele |
| Imagem "SUJEITO" | imagem 1 | `@Image1` — carro ou pessoa que entra no lugar | 3/4, inteiro, nada na frente, fundo limpo |
| Imagem "CENÁRIO" | imagem 2 | `@Image2` — lugar **e** luz | Fotografar de ângulo parecido com o vídeo |
| Texto "PROMPT GENJUTSU" | prompt | template abaixo | Só dois campos mudam |
| Gerador Seedance 2.5 | — | 9:16 (ou proporção do vídeo) · 1080p (rascunho 720p) | Duração = vídeo base |
| Imagem "KEYFRAME" (opcional) | start frame | sujeito de @Image1 dentro do cenário de @Image2 no enquadramento do 1º frame do vídeo | "Modo forte": trava identidade e cenário desde o frame 1 |

Ordem das portas é posicional: primeira porta de imagem = `@Image1`. Cabo invertido = prompt falando do carro como se fosse cenário.

## Prompt (node de texto)

```
Single continuous take, strictly no cuts.

Reference map:
@Video1 is motion only. Copy its camera movement, framing, lens, timing and the movement, pose and blocking of its [SUJEITO: car / person] frame by frame. Ignore its subject's appearance, its location, its lighting and its colours — nothing of them survives.
@Image1 is the subject. The [SUJEITO] from @Image1 replaces the [SUJEITO] in @Video1: same shape, colour, proportions and details exactly as in @Image1, [DETALHE QUE NÃO PODE MUDAR: license plate / face, hair, skin tone and clothes].
@Image2 is the location and the light. The scene, surfaces, background, light direction, colour temperature, time of day and shadows are exactly as in @Image2.

The [SUJEITO] from @Image1 performs exactly the movement of the [SUJEITO] in @Video1 — same position in frame, same scale, same speed, [wheels turning with the road / same gestures and expressions] — standing on the ground of @Image2 with correct contact shadows and reflections from that location.

Camera: identical path to @Video1, no added moves, no reframing.
Lighting: as in @Image2, constant, no colour shift, no flicker.
Audio: natural ambience of the location in @Image2. No music.
Last frame: the [SUJEITO] from @Image1 in the location of @Image2, at the final framing of @Video1.
Never: no cuts, no text, no second [SUJEITO], no element of @Video1's original background or subject, no change to the subject's identity, no change to the camera path.
```

Campos: `[SUJEITO]` = car / person · `[DETALHE QUE NÃO PODE MUDAR]` = license plate (carro) / face, hair, skin tone and clothes (pessoa) · escolher `wheels turning with the road` ou `same gestures and expressions`.

## Modos (mesmo node)

- **Só o sujeito** (mantém cenário e luz do vídeo): desligar `@Image2`; trocar o parágrafo do @Image2 por `The location, lighting, colours and everything else stay exactly as in @Video1. Only the [SUJEITO] is replaced.`
- **Só o cenário** (mantém o sujeito do vídeo): desligar `@Image1`; trocar o parágrafo do @Image1 por `The [SUJEITO] stays exactly as in @Video1 — same identity, same appearance. Only the location and the light change to @Image2.`
- **Tudo**: template como está.

## Onde quebra → o que fazer

- **Pessoa vaza do vídeo** (a referência de vídeo carrega a identidade junto com o movimento): modo forte (keyframe no start frame); se ainda vazar, descrever a pessoa nova com mais texto — o parágrafo maior ganha.
- **Cenário ou vídeo ignorado**: enquadramento do @Image2 diferente do vídeo. Fotografar o cenário de ângulo parecido; ou keyframe.
- **Fundo precisa ficar pixel-idêntico** (replace object de verdade): esse node aproxima; o Higgsfield `hf_mult_replace_object` ainda é o caminho.
- Rascunho 720p; 1080p só no take aprovado.

## Relação com os outros docs
- `carro-que-cai-do-ceu.md` — Genjutsu motion control usado no Higgsfield (Cayenne a partir do Urus): `video_references` = take aprovado, `image_references` = carro novo, sai sem áudio.
- `sala-pronta-moveis-surgindo.md` — mesmo princípio (vídeo real como câmera + render como conteúdo), com móveis surgindo.
