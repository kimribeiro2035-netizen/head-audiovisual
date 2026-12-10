---
tags: [imobiliario, metodo, ia-video, seedance, prompt]
criado: 2026-10-01
atualizado: 2026-10-01
fonte: claude-project-vmf
---

# Método — vídeo imobiliário com IA

As quatro receitas de vídeo de arquitetura do núcleo, o estado de cada uma na GoX e como cada uma se liga ao modelo 3D. Extraído dos chats "IMOBILIARIO - VFX" (01/10/2026), "Prompt para vídeo da loja" (29/09) e das notas de sala pronta (21 e 22/09).

Volta para [[nucleo-imobiliario]].

**Estado em 01/10/2026:** os prompts da loja estão escritos, mas nenhum vídeo da loja foi gerado ainda. O teste em 720p foi oferecido duas vezes e ficou sem resposta. Só a receita de interiores (sala pronta) já rodou de verdade: o take da sala de reunião saiu errado e o diagnóstico está documentado.

## Qual receita usar

| Quero mostrar | Receita | Entradas | Nota com o prompt |
|---|---|---|---|
| O prédio surgindo do nada até a foto final | A. Do chão ao céu | Foto do prédio pronto como último quadro | [[gox-loja-externa-do-chao-ao-ceu]] |
| O prédio montando com a câmera que eu escolhi | B. Depth map do modelo 3D | Vídeo do modelo em depth map mais fotos do prédio | Página "VFX Imobiliário" (resumo do tutorial; prompts ainda não adaptados à loja) |
| A obra real virando a loja pronta | C. Obra para pronta, com drone | Vídeo de drone da obra, keyframe editado, foto da loja | [[imobiliario-prompt-drone-loja-pronta]] |
| A sala vazia ganhando os móveis | D. Sala pronta com móveis surgindo | Vídeo real da sala, render da sala | [[sala-pronta-moveis-surgindo]] |

## Antes de qualquer receita: medir a câmera

O vídeo de referência é medido, não descrito no olho. A skill `decupar-referencia-para-prompt` mede a aproximação em porcentagem por segundo, trecho a trecho.

Medidas dos dois takes da loja (9 s cada; o "construindo" em 1080×1920):

| Take | 0–1,5 s | 1,5–3 | 3–4,5 | 4,5–6 | 6–7,5 | 7,5–9 |
|---|---|---|---|---|---|---|
| Construindo | 4,5 | 3,4 | 2,6 | 1,6 | 0,6 | 0 |
| Aéreo | 0,6 | 1,6 | 2,1 | 4,8 | 8,7 | 11,8 |

- **Construindo:** drone alto no canto frontal esquerdo, olhando cerca de 30° para baixo. A loja cresce cerca de 20% no quadro e a câmera para por volta dos 7 s.
- **Aéreo:** começa onde o outro termina, desce e acelera.

Esses números entram no prompt como velocidade de câmera e como o instante em que ela trava.

## A. Do chão ao céu

Origem: tutorial "67. Rising From The Earth" (Notion), resumido na página "Rising From The Earth".

**A ideia:** uma foto do prédio pronto define o último quadro. O vídeo começa no terreno vazio, a gravidade se inverte, as peças sobem e se montam, a gravidade volta e tudo cai no lugar no enquadramento da foto.

**Configuração do tutorial:** Seedance 2.5 no Higgsfield, 15 s, 9:16, áudio ligado, teste em 720p e versão final em 1080p ou 4K. A foto entra como referência ou como último quadro, nunca como primeiro.

**Estrutura fixa do prompt:**
- Dez cenas cronometradas.
- Regra da gravidade: até 12 s tudo sobe; de 12 a 15 s tudo desce.
- Regra de surgimento: cada peça sai do chão logo abaixo de onde vai ficar. Nada sai da rua, dos vizinhos ou do ar.
- Áudio: só efeitos de obra, sem música, com um impacto no fim.
- Um momento próprio para o elemento marcante do prédio.
- Nunca citar número de andares; o prompt se refere aos andares da foto.

**Adaptação da GoX:** o cliente não quis terra. O terreno já aparece asfaltado e as peças sobem por alçapões de aço numa laje de concreto. A câmera é a do take "construindo", aérea e travada no fim, e não o voo rente ao chão do tutorial.

| Versão | Duração | Entradas | Câmera trava | Gravidade volta | Edição |
|---|---|---|---|---|---|
| v1 | 15 s | `@Image 1` = primeiro quadro do take aéreo, no campo de último quadro | 00:08 | 00:12 | 15 s gerados + 9 s do take aéreo |
| v2 (atual) | 10 s | `@Video 1` = take "construindo" (só câmera) · `@Image 1` = frame inicial (ainda não enviado) · `@Image 2` = frame final | 00:07 | 00:08 | 10 s + 9 s, corte seco |

Os dois prompts completos estão em [[gox-loja-externa-do-chao-ao-ceu]].

**Conferir depois de gerar:**
1. A câmera parou no enquadramento do quadro final?
2. Apareceu terra, rachadura ou gente?
3. As peças sobem antes da virada e caem depois?
4. O último quadro encaixa no primeiro quadro do take seguinte?

## B. Depth map do modelo 3D

Origem: tutorial "Villa Prompts" (PDF de 3 páginas, de @keanu.visuals), resumido na página "VFX Imobiliário".

**A ideia:** em vez de deixar a IA inventar câmera e volumes, anima-se uma maquete 3D, converte-se em depth map e usa-se esse vídeo como guia, junto com fotos do prédio.

**O fluxo do tutorial:** maquete no Blender com a câmera e a obra animadas, convertida em depth map; Seedance 2.5 com o depth map e 6 fotos; 9:16, 1080p, 15 s. São três prompts: o principal, em seis blocos, com dia virando noite, e dois de transição (abertura e fechamento).

**Como o núcleo já atende a isso:** a página "GoX Loja Externa 3D" tem modo Depth map, modo Maquete e montagem animada com linha do tempo. O `gox-loja-externa.glb` leva a cena e uma câmera 9:16 para o Blender. Ou seja, o modelo 3D feito para apresentar o projeto é também a guia do vídeo.

**O que falta:** gravar o depth map da montagem na ordem corrigida e adaptar os três prompts do tutorial para a loja. Foi oferecido e não feito.

## C. Obra para pronta, com drone

Feito em 29/09 para o vídeo `Drone_-_Gox.mp4`: take único de 9,5 s em 4K, drone alto em 3/4 frontal descendo e avançando devagar, um carro cruzando o terreno de terra.

**Dois passos:**
1. **Keyframe.** Editor de imagem com o primeiro quadro do drone mais a foto da loja pronta. Troca só o prédio e o chão; mantém câmera, carros, vizinhança e luz.
2. **Vídeo.** Seedance 2.5 em modo de referências, ou o Genjutsu do Higgsfield, com `@Video1` = drone original (só movimento), `@Image1` = keyframe (também como quadro inicial), `@Image2` = foto da loja. Duração igual à do vídeo, rascunho em 720p.

O keyframe existe porque a foto da loja (do chão, de frente) tem ângulo muito diferente do drone. Sem ele, o modelo tende a ignorar o cenário.

**Onde quebra:**
- O letreiro deforma com a câmera em movimento. Subir a resolução só no take aprovado; se continuar, gerar sem letreiro e aplicar o logo na edição, com track de 4 pontos.
- A estrutura em obra vaza para o resultado. Usar a troca de objeto do Higgsfield com o keyframe como referência.

Prompts completos em [[imobiliario-prompt-drone-loja-pronta]]. O princípio geral está em [[magnific-genjutsu-workflow]].

## D. Sala pronta com móveis surgindo

Vídeo real da sala em obra ou vazia mais o render da sala pronta. O prompt manda seguir a câmera do vídeo e trocar o conteúdo pelo do render, com os móveis surgindo em "pop" na ordem em que a câmera chega neles.

Regras que saíram dos dois casos (sala ADM e sala de reunião):
- Vídeo e render do mesmo ponto de vista. Se forem diferentes, o render vence e a câmera sai errada.
- Duração da geração igual à do vídeo.
- Keyframe no ângulo do primeiro quadro do vídeo como quadro inicial.
- Nunca escrever "render" ou "3D" no prompt; dizer "photograph".
- Upscale das referências antes; referência ruim vira vídeo ruim.

Prompt universal, keyframe e diagnóstico em [[sala-pronta-moveis-surgindo]].

**Ligação com o modelo 3D:** as capturas em 1ª pessoa do modelo navegável, tiradas no ângulo do render, servem para planejar o caminho da câmera antes de gravar a sala real.

## Regras comuns

- Rascunho em 720p, versão final só no take aprovado.
- A imagem pesa mais que o texto. Texto e imagem em conflito dão um meio-termo sem nitidez.
- Cada referência tem um papel declarado no prompt: o vídeo dá só a câmera, a imagem dá o conteúdo.
- Marca na fachada é o ponto mais frágil. Conferir letra por letra.
- Limites do Seedance 2.5 Pro para vídeo de referência e o que a API aceita estão na nota `claude/gox-biblioteca-de-reels.md` do projeto vmf.

## Fontes
- [67. Rising From The Earth – AI Architecture Video Guide](https://efficient-mink-952.notion.site/67-Rising-From-The-Earth-AI-Architecture-Video-Guide-3e29502993ae8045b604ec1976f71985)
- [Resultado de exemplo do tutorial (Instagram)](https://www.instagram.com/p/DdlgiK8SAdY/)
- Página "Rising From The Earth": https://claude.ai/artifact/VgMwnNSbFFcLjaX32uLLi7
- Página "VFX Imobiliário": https://claude.ai/artifact/5PzpD5WiZu1VmSRBDDSTzS

## Relacionadas
- [[nucleo-imobiliario]]
- [[gox-loja-externa-do-chao-ao-ceu]]
- [[imobiliario-prompt-drone-loja-pronta]]
- [[sala-pronta-moveis-surgindo]]
- [[magnific-genjutsu-workflow]]
- [[skill-seedance-prompting]]
- [[skill-linguagem-de-camera]]
- [[_IA Vídeo]]
