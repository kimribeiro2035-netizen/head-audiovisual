# Fluxo · Personagem com roupas e poses diferentes · 13/11/2026

> **Para que serve:** gerar imagens de um personagem real (Cauã, Thiago ou quem entrar) em várias roupas e poses, mantendo o rosto e o corpo iguais.
> **Base:** as regras do VMF de 12/11 e os testes de rosto em [[gox-dupla-teste-rosto-modelos]]. Exemplos prontos: [[gox-caua-prancha-personagem]] e [[gox-clone-thiago-fase-2]].
> **Ferramenta:** Magnific. **Para um personagem sozinho, usar Seedream 4.5** (piloto de 13/11, ver abaixo); Nano Banana Pro fica como alternativa. **O GPT está vetado** para imagem e serve só para escrever prompt.
> **Space pronto:** [Personagem · roupas e poses (Thiago)](https://www.magnific.com/app/spaces/a3379c6a-a7c7-4352-9f45-5572462663f0), na pasta da GoX.

## As 4 regras que não mudam
1. **Nada de colar ou recortar rosto.** A imagem sai certa da geração ou é gerada de novo.
2. **Só entram estas referências:** personagem + pose + roupa + prompt. Mais nada.
3. **No máximo 3 imagens de referência por geração.** Com mais que isso, o Nano Pro começa a pôr gente aleatória.
4. **O rosto não é descrito em texto.** O prompt manda copiar o rosto da referência. Descrever engorda o rosto e inventa cabelo.

---

## Aprovadas pelo Eduardo · 13/11 (Thiago)

| Pose | Imagem | Modelo | Semelhança | Observação |
|---|---|---|---|---|
| 01 · braços cruzados | `5jV6C3rKxe` | Seedream 4.5 | 0,85 | manga arregaçada, antebraço à mostra |
| 01 · braços cruzados | `s7oz52Zl8e` | Seedream 4.5 | 0,84 | manga até o punho |

- **Ainda não decidido:** manga arregaçada ou até o punho nas próximas poses. O prompt do Space está com "até o punho".
- Upscale só depois da escolha final do VMF.

## Resultado do piloto · 13/11 (Thiago, pose 01 braços cruzados, polo ML navy)
Referências: Thiago real 02 (`XmyX0ClBfo`) + manequim `5jVNaD9Kxe` + polo ML navy (`ov4Vw3l829`). Fundo de estúdio azul-marinho, 4:5.
Régua deste lote: 7 fotos reais da sessão de 09/11, entre 0,68 e 0,93 contra a média.

| Modelo | Créditos (4 imagens) | Semelhança | Problemas |
|---|---|---|---|
| Nano Banana Pro | 300 | 0,64 a 0,71 (média 0,68) | rosto mais fino e mais jovem; pose um pouco mais de frente que o manequim; roupa certa nas 4 |
| **Seedream 4.5** | **200** | **0,84 a 0,85** | 1 de 4 com **mãos brancas de manequim** (`ov9xV5a829`); 1 de 4 com manga arregaçada (`5jV6C3rKxe`, que acabou aprovada) |

- **Conclusão:** para um personagem sozinho, o Seedream ganha no rosto e ainda sai mais barato. É a maior semelhança do Thiago já medida, acima do 0,83 do retrato sozinho. O teste de dupla de 12/11 (em que o Seedream fundiu rostos) continua valendo só para duplas.
- **Correção no prompt depois do piloto:** mãos de pele humana, nunca de manequim; mangas até o punho.
- **Fundo:** o Seedream põe um brilho mais claro embaixo do azul-marinho. Foi aprovado assim nas duas imagens.

---

## Visão geral

| Etapa | O que sai | Quando |
|---|---|---|
| 0. Kit do personagem | fotos de identidade + ficha + régua de semelhança | uma vez por personagem |
| 1. Guarda-roupa | uma imagem por peça e por cor | uma vez por peça |
| 2. Poses | um manequim por pose | uma vez por pose |
| 3. Matriz | lista de combinações poses × roupas | a cada pedido |
| 4. Piloto | 1 combinação testada e medida | a cada pedido |
| 5. Produção | todas as combinações | depois do piloto aprovado |
| 6. QA e aprovação | imagens aprovadas, upscale, registro | no fim |

As etapas 0 a 2 formam um **acervo**: depois de prontas, qualquer pedido novo começa na etapa 3.

---

## Etapa 0 · Kit do personagem (uma vez)

**Fotos de identidade (para foto):**
- de 3 a 5 fotos reais individuais, só a pessoa, fundo limpo: frente, 3/4, perfil e corpo inteiro;
- **regra do VMF:** foto usa as **fotos individuais**; vídeo usa a **ficha (character sheet)**. Ficha em grade não serve de referência para foto;
- escolher uma **foto principal**, a que dá a maior semelhança nos testes. No Thiago é a real 02 (`XmyX0ClBfo`); no Cauã, a de frente com braços cruzados (`N2QNU0Y6D9`).
- **Falta no kit do Thiago:** uma foto de frente **séria** (todas as de frente sorriem) e fotos com outra roupa além da jaqueta verde.

**Ficha (para vídeo):** prancha em fundo branco, montada com fotos reais recortadas (método da prancha v9 do Thiago).

**Dados fixos, por escrito no doc do personagem:** altura, cabelo, barba, porte e o que nunca pode acontecer (ex.: cabelo do Cauã nunca raspado). Esses dados servem para conferir o resultado, **não para descrever o rosto no prompt**.

**Régua de semelhança:**
- medir as fotos reais entre si com o script `medir_rosto.py` (ArcFace, insightface buffalo_l). Uso: `python3 medir_rosto.py <pasta_fotos_reais> <pasta_geradas>`. O script mostra a régua e a nota de cada imagem gerada;
- a faixa das fotos reais contra a média é a régua. No Thiago ficou entre 0,64 e 0,93;
- **meta para aprovar:** 0,70 ou mais.

## Etapa 1 · Guarda-roupa (uma vez por peça)
- Cada peça vira uma imagem de **só a roupa, manequim invisível, estúdio branco**, sempre com o mesmo enquadramento.
- Uma imagem por cor (ex.: navy e cinza mescla).
- Conferir: cor, tecido, gola, manga, posição e tamanho da logo.
- Subir no Magnific e anotar o id na tabela do guarda-roupa do personagem.
- Nome do arquivo: `<personagem>_roupa_<peca>_<cor>.png`.

## Etapa 2 · Poses (uma vez por pose)
- Cada pose é um **manequim branco sem rosto** em fundo branco. O enquadramento do manequim vira o enquadramento da foto: corpo inteiro ou da cintura para cima.
- Ponto de partida: a **Biblioteca de poses 40** ([[gox-biblioteca-de-poses]]) e os recortes CR01–CR28.
- O manequim define pose, posição das mãos, ângulo da cabeça e enquadramento. A roupa vem da etapa 1.
- **Dupla:** o manequim tem os dois corpos, com o lado de cada um fixo (Cauã à esquerda, Thiago à direita) e a diferença de altura já certa.
- Nome do arquivo: `manequim_<enquadramento>_<roupa>_<nn>_<pose>.jpg`.

**Manequins de uma pessoa no Magnific (13/11, cintura para cima, polo ML navy):**

| Pose | Id |
|---|---|
| 01 · braços cruzados, virado para a esquerda | `5jVNaD9Kxe` |
| 02 · braços cruzados, virado para a direita | `lJ8zbtjgv9` |
| 03 · mãos no bolso | `ksDiCd216B` |

## Etapa 3 · Matriz do pedido
- Montar a tabela poses × roupas × cores, com o id de cada referência.
- Exemplo: 3 poses × 3 roupas × 2 cores = **18 imagens**.
- **Prioridade:** começar pelas combinações que vão ser publicadas primeiro.
- **Custo:** Seedream 4.5 = 200 créditos por rodada de 4 imagens (50 por imagem); Nano Pro = 300 (75 por imagem). Contar 1,5 rodada por combinação por causa das refações. Para 18 combinações no Seedream, isso dá cerca de 5.400 créditos.
- Rodar `simulate_spaces` e mostrar o custo ao Eduardo antes de gerar. Esperar o sim.

## Etapa 4 · Piloto (1 combinação)
- Gerar **uma** combinação, com 4 imagens, antes de produzir o resto.
- Medir com a régua e passar pelo checklist da etapa 6.
- Se passar, o prompt e as referências ficam travados para a produção.
- Se não passar, mudar **uma coisa por vez** (a foto principal, o modelo ou uma frase do prompt) e anotar o resultado.

## Etapa 5 · Produção

### Entradas (ordem fixa, porque a ordem das portas é posicional)
No Space, a ordem em que as imagens são **ligadas** ao gerador define qual é a Image 1, a 2 e a 3. Ligar sempre nesta sequência.

**Um personagem:**

| Porta | O que entra |
|---|---|
| Image 1 | foto principal do personagem (identidade) |
| Image 2 | manequim da pose |
| Image 3 | roupa |

**Dupla:**

| Porta | O que entra |
|---|---|
| Image 1 | foto principal do personagem da esquerda |
| Image 2 | foto principal do personagem da direita |
| Image 3 | manequim mestre (pose + roupa juntos) |

### Configuração
- **Modelo, um personagem:** Seedream 4.5. Alternativa: Nano Banana Pro.
- **Modelo, dupla:** Nano Banana Pro (no teste de dupla de 12/11, o Seedream fundiu rostos).
- **Formato:** 4:5, 2K, 4 imagens por rodada.
- **Prompt curto:** até cerca de 3.000 caracteres. Prompt longo aumenta a chance de gente aleatória. O limite do Magnific é 10.000.

### Prompt modelo (um personagem, versão do Space em 13/11)
Trocar só o que está entre colchetes.

```
Photorealistic photograph of ONE man, 4:5.

Image 1 = identity reference. This is the real person. Copy his face, hair, skin tone, age and body build exactly as in Image 1. Do not change, beautify or reinterpret his face.

Image 2 = pose and framing reference only. It is a faceless white mannequin. Copy exactly the body pose, arm and hand positions, torso angle, head angle and camera framing (waist-up, same crop as Image 2). Ignore the mannequin's head, skin and material: his hands are real human hands with natural skin, never white mannequin hands.

Image 3 = wardrobe reference only. He wears exactly this garment: same navy color, pique fabric, collar, buttons, long sleeves down to the wrists with ribbed cuffs (sleeves never rolled up), white X GOX logo with the same position and size. Ignore any clothing from Image 1.
Other clothing: [black tailored trousers].

Background: [seamless deep navy-blue studio backdrop with a soft gradient].
Soft, even light on the face, natural skin texture.

Only one person in the image. No studio equipment, no lamps, no stands, no props. No text other than the logo on the garment.
```

- **Para a manga arregaçada** (como em `5jV6C3rKxe`): trocar o trecho das mangas por "long sleeves pushed up to mid-forearm, forearms visible".
- Para manequim de corpo inteiro: trocar "(waist-up, same crop as Image 2)" por "(full body, same crop as Image 2)" e incluir os sapatos em "Other clothing".
- A frase "Ignore any clothing from Image 1" existe porque, em todas as fotos do Thiago, ele usa a mesma jaqueta verde.
- Para outra peça, ajustar a descrição de Image 3: cor, gola e manga.

**Cuidado com as palavras de luz:** "softbox", "ring light" e parecidas viram objeto na imagem. Descrever o efeito da luz, nunca o equipamento.

### Prompt modelo (dupla)
Mesma estrutura, com estas trocas:
- "two men" em vez de "ONE man";
- Image 1 = o homem da esquerda; Image 2 = o homem da direita; Image 3 = pose e roupa dos dois;
- "Exactly two people. The man from Image 1 stands on the left, the man from Image 2 on the right. Both heads are almost the same size; the man on the right is only slightly taller."

## Etapa 6 · QA e aprovação

**Medida:** semelhança de cada rosto com a régua da etapa 0. **Meta: 0,70 ou mais.**

**Checklist (vale para cada imagem):**
- [ ] O rosto é o da pessoa, conferido de olho e pela medida.
- [ ] O cabelo, a barba e o corpo seguem os dados fixos.
- [ ] A pose é a do manequim, inclusive mãos e cabeça.
- [ ] **As mãos são de pele, não de manequim** (o Seedream errou 1 de 4 no piloto).
- [ ] A roupa é a da referência: cor, gola, manga e logo.
- [ ] As mãos têm 5 dedos e não há deformações.
- [ ] Não há pessoa a mais nem equipamento no quadro.
- [ ] Na dupla: cada um no lado certo e com a altura certa.

**Reprovou:** gerar de novo. **Nunca** editar ou colar o rosto.

**Aprovou:**
1. Mostrar ao VMF.
2. Upscale só da imagem aprovada.
3. Nome: `<personagem>_<pose>_<roupa>_<cor>_v<n>.png`.
4. Anotar no doc do personagem: id no Magnific, modelo, prompt usado, semelhança medida e créditos gastos.

---

## Space no Magnific (montado em 13/11)
[Personagem · roupas e poses (Thiago)](https://www.magnific.com/app/spaces/a3379c6a-a7c7-4352-9f45-5572462663f0), na pasta da GoX.

- **Entradas:** identidade (Thiago real 02), 3 manequins (poses 01, 02 e 03), roupa (polo ML navy) e prompt.
- **Geradores:**
  - Pose 01: um Nano Pro e um Seedream, os dois já rodados no piloto;
  - Poses 02 e 03: Seedream, prontos para rodar (200 créditos cada).
- **Para um pedido novo:** trocar a imagem de identidade, o manequim, a roupa e os colchetes do prompt. Se trocar algum nó de imagem, refazer as ligações na ordem identidade → pose → roupa.
- Rodar sempre com `simulate_spaces` antes.

## Custo
- Piloto de 13/11: 500 créditos (Nano 300 + Seedream 200).
