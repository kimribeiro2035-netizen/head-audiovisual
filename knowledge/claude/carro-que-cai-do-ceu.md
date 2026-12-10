# Carro Que Cai do Céu — Lamborghini Urus (Seedance 2.5 · Higgsfield)

**Artefato completo (tutorial em português):** https://claude.ai/code/artifact/d6ec1944-09ca-4dd1-af7a-c2bf6e635ffc
Feito em 21/08/2026. Baseado no PDF do @justdodani (BMW wagon) que está nos arquivos do projeto. Versão @videomakerdofuturo.

## Arquivos
- **Take escolhido do Urus (bruto, 5 s):** job Higgsfield `1bf6219b-8daf-4761-9e55-c4a65ba8de6a` (21/08 19:53).
- **Versão final com a queda acelerada (3,96 s, 1080×1920):** no Mac do Eduardo, `Downloads/e216c951-573c-4dce-8488-44a496757c70.mp4` — cópia com nome legível em `Downloads/Claude outputs/urus-queda-acelerada.mp4`.
- Os outros dois takes do Urus: `56682348…` (17:59, sem a linha Physics — carro pairando) e `3a7441ff…` (19:59, com start/end frame cravados).
- O CDN do Higgsfield (`d8j0ntlcm91z4.cloudfront.net`) e o S3 de upload são **bloqueados na rede da sessão e no Mac via bridge**. Pra baixar um take: o Eduardo salva em Downloads. Pra subir referência: `media_upload_widget`.

## O que foi gerado
Lamborghini Urus laranja, parado num mirante de montanha árida ao entardecer. Uma foto só fez os dois papéis (carro + lugar = @Image1). 5 s · 9:16 · 1080p · 1 geração, sem corte.

## Ajustes no Higgsfield
Video → Create video → anexar a foto do lugar PRIMEIRO (a geração herda a proporção da primeira imagem) → colar o prompt inteiro com as quebras de linha → Modelo Seedance 2.5 · Duração 5s · Proporção 9:16 · Resolução 1080p.
Via MCP: `generate_video` com `model: seedance_2_5`, `mode: omni_reference`, media com role `image_references` (media_id do upload — job_id de imagem gerada NÃO funciona como referência), `resolution: 1080p`, `aspect_ratio: 9:16`, `duration: 5`. Recusar o preset "FREE FALL" que o servidor sugere (`declined_preset_id`).

## O prompt que gerou o take escolhido (colar em inglês, com as quebras)

```
Single continuous take, strictly no cuts.
Physics: real gravity throughout — the car is a heavy 2.5-ton SUV in free fall, accelerating continuously from the very first frame until impact. It never hovers, never floats, never glides, never pauses mid-air, and never changes size abruptly. It is already falling fast when the video starts — it does not pop into the scene.

0s–1s: High-sky opening. Camera points upward into the dusk sky. The orange Lamborghini Urus from @Image1 is already in frame on the very first frame — a small, distant falling silhouette, centered, about one tenth of the frame wide — dropping visibly fast and growing steadily larger.

1s–2s: Mid-air push-in & downward tracking. The camera tracks downward with the falling car, which keeps accelerating — clearly faster than in the first second — now about a third of the frame wide, slight motion blur on its edges. The car stays level, nose down a few degrees.

2s–3s: The desert mountain overlook from @Image1 rushes in from the bottom of the frame as the car keeps accelerating. Arid mountains and the winding road rise fast past the edges of the frame.

3s–4s: Impact at exactly three seconds. All four wheels slam onto the rough ground at once, suspension compressing hard, a wide ring of dust and small stones thrown outward. Camera settles to a low three-quarter front view at wheel height.

4s–5s: Dust drifts off to the left, the car sits still, parked exactly as in @Image1, engine idling.

Lighting: soft warm dusk light just after sunset, pink-orange glow in the sky, deep soft shadows under the car, no colour shift through the take. No lens flares and no glowing light spots in the sky.
Audio: wind rushing louder as the fall speeds up, one heavy impact, gravel settling, engine idle. No music.
Last frame: the parked car from @Image1, dust clearing, desert mountains and the winding road behind it.
```

## Pra fazer com outro carro — só três trocas
1. O objeto, na linha 0s–1s: `the orange Lamborghini Urus from @Image1`
2. O lugar, na linha 2s–3s: `The desert mountain overlook from @Image1`
3. A luz, na linha Lighting: descrever a luz da SUA foto (a placa manda mais que o texto)
Se carro e lugar forem fotos diferentes: @Image1 = lugar (anexar primeiro), @Image2 = carro, e ajustar as menções.
Trocar a superfície (`rough ground`) pelo que for: gravel, sand, wet road, grass — é a poeira que vende o peso.
Não acrescentar nada: cada frase extra disputa os mesmos 5 segundos.

## Aprendizados desta geração
- **A linha `Physics:` é obrigatória.** Sem ela a primeira geração veio com 1 s de céu vazio e o carro pairando ao surgir.
- Se ainda flutuar: cravar start frame (carro já em queda no céu) e end frame (foto do carro estacionado).
- Julgar o último quadro antes de tudo — é dele que se corta pra filmagem real.
- **A queda veio lenta demais para a batida. Não regenerar: acelerar na edição.** Do início até pouco antes do impacto ~2,1x; aproximação final ~1,35x; do impacto em diante 100%. Impacto foi de ~2,6 s para ~1,4 s, clipe fechou em ~4 s. Áudio acompanha (atempo). Comando ffmpeg completo está no artefato, seção 07.

## Defeitos comuns → causa
- Cortou no meio → pediu coisa demais; tirar um bloco (normalmente o 1s–2s), nunca a linha "no cuts".
- Carro não é o meu → referência ruim; foto 3/4, carro inteiro, nada na frente.
- Pouso não bate com a filmagem → última linha não cita a foto do lugar, ou ela não foi a primeira anexada.
- Parece câmera lenta → queda espalhada demais; 3 s caindo + 2 s de rescaldo é o limite. Se o take é bom, acelerar na edição.

---

# Segunda rodada — Porsche Cayenne Coupé GO-X no estúdio (11/09/2026)

Referência: Cayenne cinza escuro, placa GO-X, estúdio escuro com spot branco frio e piso liso (imagem gerada no Higgsfield em 11/09 04:58, `hf_20260911_045846_89b4e77d…png` em Downloads; media_id do upload `0d91c3e1-2e4c-4f0e-a58d-bdef96b1b520`). Uma imagem só = carro + lugar.

Trocas feitas no prompt: SUV de 2,2 t; "dark void of the studio ceiling" no lugar do céu; "smooth grey studio floor… pool of spotlight" no lugar do mirante; anel de poeira fina/névoa no lugar de cascalho; luz = um spot branco frio de cima/frente, paredes chumbo indo pro preto; áudio com eco de galpão vazio.

## Os quatro takes (todos 1080×1920, 5 s)
1. `3f53adc0-e32f-4fda-81a8-3370e6910abb` — prompt-base (quatro rodas ao mesmo tempo). **Eduardo: pouso duro/estranho, "quatro rodas juntas".**
2. `b1b36a01-6802-4549-bb90-7e411a541725` — pouso em cadeia: frente bate → nariz afunda → traseira bate → rebote nas molas → nivela. Câmera movida pro bloco 2s–3s pra deixar o 3s–4s só com o pouso. **Eduardo: exagerado demais.**
3. `3b9c3da1-9baa-413e-89f4-67e9ded25ed7` — pouso contido: frente toca uma fração antes, suspensão cede poucos cm, um afundar amortecido; proibido quicar, balançar, inclinar mais que alguns graus.
4. **`6c1075a3-fa76-4267-bf9a-1aac8770a4ee` — Genjutsu motion control** (`model: hf_mult_motion_control`, `video_references` = take do Urus `1bf6219b…`, `image_references` = Cayenne). Copia queda, câmera e pouso do Urus com carro e cenário trocados. 1080p, bitrate high. **Sai sem áudio** — usar o áudio do take do Urus (já sincronizado com o mesmo movimento) ou camada na edição. Eduardo deu "ok".

## Aprendizados desta rodada
- **"All four wheels at once" é o que o tutorial original prescreve, e lê como duro.** Um SUV real pousa com o nariz levemente abaixado: frente, traseira, assenta.
- **Pouso em cadeia com rebote passa do ponto.** Três eventos num bloco = exagero. O meio-termo é "frente uma fração antes, cede poucos cm, um afundar amortecido" + proibições (never bounces, never rocks, never tilts more than a few degrees).
- **Genjutsu (motion control) é o caminho pra repetir a mesma cena com carro/cenário diferentes** sem reescrever física: o movimento vem do vídeo aprovado. Pra "mesma cena, cenário diferente" é motion control, não replace object (esse manteria o mirante).
- Preset sugerido pelo servidor no Genjutsu ("IN THE DARK") também foi recusado — gerar literal.
- O servidor Higgsfield sugere presets em toda geração parecida com um deles; a resposta é sempre `declined_preset_id` e gerar literal.

## Pendente
- Eduardo salvar o take escolhido da Cayenne em Downloads → aplicar a aceleração da queda (mesma receita: ~2,1x até pouco antes do impacto, 1,35x na aproximação, 100% do impacto em diante) e, se for o Genjutsu, casar o áudio do take do Urus.
