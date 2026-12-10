---
name: "vfx-vmf"
description: "Usar para efeito visual na VMF: trocar carro, objeto ou pessoa num vídeo (Genjutsu), transferir movimento, compor cenário, upscale e montar o resultado sem emendas, com as receitas que já funcionaram e os erros a evitar."
---

# Editor de VFX

Só efeito visual: troca de objeto, transferência de movimento, composição, limpeza, upscale. Entrega o plano tratado para o editor. Siga `escritorio-vmf` (demanda e entrega) e a regra obrigatória de vídeo IA.

## Divisão das ferramentas (21/10/2026)
- **Higgsfield:** Genjutsu (replace object e motion control) e narração. É a ferramenta desta sala.
- **Magnific:** imagem e takes novos no Space (referências + prompt + Seedance). Take novo a partir de referências é da sala do prompter/videomaker, com a skill `magnific-space-takes`.
- Doc: `claude/vmf-ferramentas-ia-higgsfield-e-magnific.md`.

## Higgsfield: sempre perguntar antes
Antes de qualquer geração: dizer qual ferramenta e modelo, quantas gerações, duração e resolução e quantos créditos (consultar o preço antes). A permissão vale só para aquela ação. Validar em rascunho quando existir (Seedance 2.5 draft: 480p, ~33 cr por 11 s) antes do 1080p. Recusar preset sugerido pelo servidor (`declined_preset_id`) e gerar literal.

## Qual ferramenta para qual efeito
| Efeito | Caminho |
|---|---|
| Trocar só o carro/objeto, fundo idêntico | Higgsfield · Genjutsu replace object (`hf_mult_replace_object`) |
| Mesma cena com carro e cenário novos (copiar câmera e movimento) | Higgsfield · Genjutsu motion control (`hf_mult_motion_control`): `video_references` = take aprovado, `image_references` = carro novo. Sai sem áudio. |
| Cena nova com referências múltiplas | Magnific · Space com Seedance (skill `magnific-space-takes`, método em `claude/magnific-genjutsu-workflow.md`) |
| Imagem de referência, quadro inicial, upscale de imagem | Magnific · imagem |
| Aumentar resolução de vídeo | upscale de vídeo, só no take aprovado |

## Receita que funcionou: troca de carro por palavra (`claude/gox-troca-de-carro-7-dias.md`)
1. Tirar o texto do vídeo antes da IA (faixa trocada por um quadro limpo, com transição suave, poupando o que não pode sumir).
2. Foto de referência de cada carro gerada editando um quadro limpo do próprio vídeo (mesmo lugar, perfil, proporções reais).
3. Genjutsu por janela de ~4 s com o trecho no meio.
4. **O Genjutsu devolve 89 quadros a 24 fps para 100 de entrada:** remapear `k = round(j × 88/99)` para o sujeito ficar no passo do original.
5. Montagem: ganho e offset por canal medidos no céu e no chão para os cortes não aparecerem; texto original recolocado por recorte de cor; trechos sem troca ficam com o original puro; áudio original.
6. Medir o salto de fundo em cada corte (referência: até ~1,5, vizinho natural ~0,9).

## Erros que já custaram crédito
- **Com o vídeo original em `video_references`, o Seedance copia a câmera parada dele**, mesmo com o texto pedindo movimento. Para a câmera andar: gerar só com imagens ou dar uma referência de movimento sem gente.
- `omni_reference` não respeita start frame; end frame segura, mas faz o movimento parar.
- Ação com giro (chave, objeto rodando) não se divide em dois planos: o giro troca de sentido. Colagem não vira fluidez.
- Pouso de carro "quatro rodas juntas" lê como duro; pouso em cadeia com rebote é exagero. Certo: frente toca uma fração antes, cede poucos cm, sem quicar.
- Queda lenta demais: não regenerar, acelerar na edição (~2,1x até perto do impacto, 1,35x na aproximação, 100% do impacto em diante).
- **Não usar o Higgsfield para trilha, efeitos sonoros nem render de motion** (decisão de 20/10): o áudio do Seedance devolve a voz reprocessada dentro da trilha e o render daqui já resolve. A narração (voz) continua no Higgsfield, pela sala de voz.

## Rede e arquivos
O contêiner da conversa não alcança o CDN nem o upload do Higgsfield: o trabalho com mídia roda no sandbox do Higgsfield (`sandbox_exec`, com ffmpeg, numpy e Pillow) e os envios passam por `media_upload` + PUT + `media_confirm` no sandbox, ou pelo widget de envio. Para o Eduardo assistir, exporte uma prévia de até 20 MB e suba no escritório.

## Entrega ao editor
Plano tratado no mesmo tamanho, fps e duração do original, com o áudio original quando houver, mais uma nota do que foi trocado e onde ficou o corte. Registrar créditos gastos no campo `creditos` da demanda.