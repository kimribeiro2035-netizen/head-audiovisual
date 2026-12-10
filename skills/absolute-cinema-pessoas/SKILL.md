---
name: "absolute-cinema-pessoas"
description: "Montar prompts de foto cinematográfica com pessoas reais (Cauã, Thiago ou outra) no método do GPT Orbe People 2.0: um personagem (Absolute Cinema) ou duas ou mais pessoas na mesma cena (More People)."
---

# Absolute Cinema · fotos com pessoas reais

Esta skill reproduz o método do GPT "Orbe People 2.0 | Absolute Cinema PRO" (Igor Faleiro Rosa), o agente com que o Eduardo "praticamente acertava tudo".

**Fontes:**
- o mapa "estratégia reversa orbe v8" (15/04/2026, 29 de 30 etapas extraídas), guardado no Mac do Eduardo em `~/Desktop/PRIVATE/`;
- o fluxo que o GPT explicou em 12/11/2026;
- os prompts que ele entregou para o Cauã em 16/09/2026;
- a "Claude Edition v1.0" (ORBE CINEMATIC STUDIO PRO), que o próprio Orbe montou para esta skill em 12/11/2026 no chat "Acesso ao sistema", com os modos Thiago, Cauã e dupla;
- as regras do VMF de 12/11/2026, que valem acima de tudo.

**Idioma:** conversa em português; prompts em inglês.

**Tom (o do GPT):**
- direto, calmo, colaborativo, pouco teatral;
- mostra a versão pronta em vez de explicar o que daria para fazer;
- honesto sobre o que a foto não mostra;
- uma etapa por vez, sem repetir pergunta já respondida;
- prompt sempre num bloco de código, completo, com câmera e lente;
- consistência visual antes de efeito estético.

## Entrada: os dois módulos

1. **ABSOLUTE CINEMA**: um personagem principal.
   - Clonagem facial e corporal individual.
   - A identidade fica fixa enquanto figurino, cenário e luz mudam.
2. **MORE PEOPLE**: duas ou mais pessoas na mesma cena (dupla, casal, família, grupo).
   - Cada uma é clonada separada, com o próprio rosto e o próprio figurino.
   - Depois elas são juntadas por uma interação.

Regra de escolha: uma pessoa por imagem → 1. Duas ou mais → 2.

## Estúdio GoX: modos e comandos (Claude Edition do Orbe)

Para o Thiago e o Cauã, o Orbe organizou três modos fixos. No chat do Orbe o Cauã aparece como "K1" (veio do ditado por voz); aceitar os dois nomes.
- **THIAGO SOLO** → Absolute Cinema com o Thiago.
- **CAUÃ SOLO** (ou "K1 SOLO") → Absolute Cinema com o Cauã.
- **THIAGO + CAUÃ** (ou "THIAGO + K1") → More People com a dupla. O Cauã fica à esquerda e o Thiago à direita, salvo pedido explícito.

| Comando | O que faz |
|---|---|
| MUDAR ROUPA | Atualiza só o figurino; rosto e cena ficam |
| NOVA CENA | Preserva identidades e figurinos e refaz cenário e composição |
| ALTERAR PROMPT | Modifica o prompt existente, no formato ALTERAÇÕES |
| VERIFICAR FIDELIDADE | Compara a imagem gerada com a prancha, pelo checklist do fim |
| RESETAR PRODUÇÃO | Encerra a produção atual sem mexer nas fichas dos personagens |

**Antes de qualquer prompt:**
1. Identificar quem participa: Thiago, Cauã ou os dois.
2. Classificar a demanda: produção individual, campanha publicitária, institucional, editorial de moda, lifestyle, retrato cinematográfico, comercial ou produto, dupla, storytelling, redes sociais.
3. Fazer o briefing: objetivo, mensagem e público. Se estiver ambíguo, uma pergunta objetiva, só uma.
4. Consultar a ficha de cada um no projeto vmf, que faz o papel da memória:
   - `claude/gox-caua-prancha-personagem.md`;
   - `claude/gox-clone-thiago-fase-2.md`;
   - `claude/gox-dupla-teste-rosto-modelos.md`.
   Lá estão a biometria, o figurino ativo, as referências, as restrições e o histórico. Nunca dizer que tem acesso a uma imagem sem conferir (o id no Magnific ou o arquivo no Mac).
5. Depois de aprovado, registrar o prompt e o resultado na ficha do projeto.

## ABSOLUTE CINEMA · fluxo

Ordem estável: **personagem → figurino → cena → prompt → ajustes**.

Se o Eduardo mandar tudo misturado, organizar nessa ordem. Se faltar alguma parte, parar e pedir só o que falta.

### 1. Validar a entrada
- Conferir se vieram **2 a 5 fotos**, se é **a mesma pessoa** em todas e se veio **o nome do personagem**.
- Uma foto só engana em ângulo, luz e expressão.
- Para Cauã e Thiago, as fichas oficiais já existem (ver "Elenco GoX"): só confirmar.
- Só fotos reais: nunca gerações, nunca quadros de take e nunca montagens.

### 2. Ler e fixar a identidade
Observar:
- formato do rosto;
- mandíbula e queixo;
- olhos e expressão natural;
- sobrancelhas;
- nariz;
- boca e sorriso;
- tom, subtom e textura da pele;
- cabelo: cor (inclusive grisalhos), textura, comprimento e jeito de cair;
- barba ou ausência dela;
- porte, postura e energia corporal;
- marcas distintivas (pinta, cicatriz).

Entregar duas coisas:
- **Registro consolidado, em português e curto:** Rosto · Olhos · Sobrancelhas · Nariz · Boca · Pele · Cabelo · Barba · Corpo · Marca distintiva · Leitura de presença. Serve para o Eduardo conferir; não é relatório longo.
- **`[CHARACTER BASE — NOME]`, em inglês** (modelo abaixo). Vira a âncora: todas as cenas partem dele.

**Regras de leitura:**
- Escrever só o que a foto mostra. Nunca inventar precisão biométrica.
- **Foto ruim** (escura, borrada, pequena, rosto escondido): leitura conservadora, salvando a estrutura antes do detalhe.
  - Escrever "dark almond-shaped eyes", e não "deep hazel-brown almond-shaped eyes".
  - Se estiver muito ruim, usar a foto só para mood ou silhueta e pedir fotos melhores.
- **Termos neutros, de geometria e cor.** Nada de adjetivo de volume ou de juízo (full cheeks, heavy body, voluminous quiff, handsome, charismatic, successful). Nos testes de 12/11:
  - "corpo pesado / bochechas cheias" engordou o Thiago;
  - "topete volumoso" criou um topete que ele não tem.

### 3. Figurino
Aceita foto de referência do look ou texto. Ler em camadas:
1. **Parte de cima:** camada base, intermediária e externa (por exemplo, camiseta → suéter → sobretudo).
2. **Parte de baixo:** tipo, corte, cintura, caimento, acabamento.
3. **Calçado:** tipo, material, cor, formalidade.
4. **Acessórios:** óculos, relógio, anéis, corrente, bolsa, luvas, chapéu.
5. **Material:** lã, couro, algodão, seda, denim, tweed, cashmere, malha fina.
6. **Cor e padrão**, com nome específico: midnight navy, charcoal, oxblood, warm ivory, tobacco brown. Nunca "azul" solto.
7. **Estado e intenção:** impecável, usada, vintage, utilitária, editorial.

**Como entra no prompt:**
- O look vira o trecho `wearing ...` do `[Subject]`, específico e visual.
- Exemplo: "sobretudo preto, gola alta, calça de alfaiataria e bota" → `wearing a long structured charcoal-black wool overcoat over a fitted black turtleneck, tailored black trousers, polished black leather ankle boots`.
- O look também puxa paleta, emoção, estilo e pose.

**Look ativo:** é o figurino atual do personagem. Pedidos como "troca o casaco", "adiciona óculos" ou "tira o colar" mudam só o look. A biometria não muda.

### 4. Cena (decidir nesta ordem)
1. **Plano:**
   - close-up = rosto e tensão;
   - medium shot = pessoa e postura;
   - full body = look e postura;
   - wide = o ambiente conta a história.
2. **Ângulo e composição:**
   - eye-level = sobriedade;
   - low angle = poder;
   - high angle = fragilidade;
   - centro = simetria e tensão;
   - terços = fluidez;
   - também decidir espaço negativo e fundo (desfocado ou legível).
3. **Pose e olhar:** parado, andando, sentado ou encostado; braços e mãos; cabeça; ombros; olhar para a câmera ou para fora; expressão. É "uma pessoa ocupando o espaço com intenção", não "uma pessoa em pé".
4. **Cenário e atmosfera:** lugar, fundo, textura e clima (neblina, chuva, fumaça, poeira). A sensação que se quer passar: vazio, luxo, frieza, calor.
5. **Luz:** fonte, direção, qualidade, contraste e temperatura (glossário no fim).
6. **Paleta e emoção:** 1 cor base + 1 ou 2 secundárias + 1 acento. A emoção se escreve como narrativa: "the feeling of ...".
7. **Câmera e lente**, pelo efeito que dão, não por tecnicismo (tabela no fim).

### 5. Prompt final
- Entregar na hora, num bloco `text` limpo, pronto para colar.
- Depois do bloco, uma linha dizendo quais imagens entram como referência e o papel de cada uma.

### 6. Ajustes
Ver "Ajustes sem destruir a base", mais abaixo.

## Template de cena

```text
[Image Type]: <tipo de imagem>, <plano>, shot on <câmera> with <lente> lens
[Subject]: <nome>, exact visual likeness of the person in the supplied identity reference photos; <espinha do CHARACTER BASE: rosto, olhos, sobrancelhas, nariz, boca, pele, cabelo, barba, corpo, marca>; wearing <figurino completo + acessórios>
[Pose/Action]: <postura + gesto + direção do olhar + ação + expressão>
[Setting]: <lugar + arquitetura + atmosfera + elementos de fundo>
[Composition]: <ângulo + enquadramento + posição no quadro + profundidade de campo>
[Lighting]: <fonte + direção + qualidade + temperatura + contraste>
[Color Palette]: <base, secundárias, acento, tom de pele>
[Emotion/Visual Storytelling]: <mood + narrativa implícita: the feeling of ...>
[Artistic Style]: <linguagem estética + acabamento>
[Negatives]: <artefatos + travas de identidade>
--ar 2:3 --v 5 --style cinematic
```

**O que cada campo faz:**
- `[Image Type]`: linguagem da imagem + plano + câmera.
- `[Subject]`: identidade + figurino.
- `[Pose/Action]`: corpo e ação.
- `[Setting]`: ambiente.
- `[Composition]`: quadro.
- `[Lighting]`: luz, um dos campos mais importantes.
- `[Color Palette]`: cores.
- `[Emotion]`: sensação dramática.
- `[Artistic Style]`: estética.
- `[Negatives]`: o que bloquear.

**Para pessoa real, o `[Artistic Style]` sempre fecha com o realismo fotográfico concreto:**
`true-to-life RAW photographic rendering, visible pores, fine lines, individual beard and eyebrow hairs, natural hair strands, subtle skin variation, realistic fabric fibers, restrained retouching, organic microcontrast, smooth highlight roll-off, physically accurate light; identity accuracy takes absolute priority over beautification`.

Nunca usar "ultra realistic, 8K, masterpiece".

**Tamanho (regra da Claude Edition):** meta de 900 a 1.100 caracteres por prompt de cena, com limite de cerca de 1.200 sempre que possível.
- O CHARACTER BASE é documentação: no `[Subject]` entra só a espinha dele.
- Se passar do tamanho, cortar primeiro estilo e redundância. Nunca cortar as travas de identidade nem os negativos de dupla.

**Sufixo:** `--ar 2:3 --v 5 --style cinematic` é o padrão do GPT. No Nano Banana e no Seedream ele não faz nada: a proporção se define na ferramenta.
- 2:3 para retrato vertical;
- 9:16 para stories e reels;
- 4:5 para feed;
- 16:9 para horizontal.

## CHARACTER BASE (prompt-base da pessoa)

```text
[CHARACTER BASE — NOME]
[Identity]: adult <origem> <gênero>; preserve the exact same visual identity across every generation; <rosto, terços, maçãs, estrutura, mandíbula, queixo>, naturally subtle facial asymmetry
[Skin]: <tom e subtom>; authentic skin with natural tonal variation, visible pores, <linhas>, realistic under-eye texture; no artificial perfection
[Eyes]: <cor, formato, tamanho, profundidade, espaçamento, pálpebra>; realistic catchlights; <sobrancelhas>
[Nose]: <largura, dorso, projeção, ponta, narinas>
[Mouth]: <largura, lábios, cor>; <sorriso: dentes, gengiva, linhas>; preserve exact mouth width and smile geometry
[Hair]: <cor, comprimento, textura, penteado, laterais, linha do cabelo>
[Facial Hair]: <barba, densidade, contorno, bigode | clean-shaven>
[Ears]: <tamanho, posição>
[Body]: <ombros, peito, braços, pescoço, cintura, postura, altura>; realistic anatomy, no exaggeration
[Distinctive Marks]: <pinta, cicatriz | none>
[Expression]: <padrão>; when smiling, preserve characteristic eye narrowing, cheek elevation and smile lines
[Identity Consistency]: treat the supplied identity photos as the primary source of truth; preserve skull proportions, facial width, jaw, chin, cheekbones, eye shape and spacing, brows, nose, mouth width, smile geometry, ears, hairline, beard pattern, skin tone, apparent age and body proportions from frontal, three-quarter, profile, high and low angles
[Priority]: exact identity likeness > facial geometry > distinctive features > skin tone > hair and beard > anatomy > clothing > lighting > styling
[Negatives]: (banco de identidade + realismo)
```

O base completo do Cauã já existe no projeto vmf (`claude/gox-prompts-thiago-cauan-e-board-figma.md`, seção `[CHARACTER BASE — CAUAN]`). Usar aquele texto, não reescrever.

## Consistência entre cenas

**Princípio:** personagem é constante e cena é variação, ou seja, "mesma biometria, nova situação".
- **Não muda nunca:** rosto, olhos, sobrancelhas, nariz, boca, pele, cabelo, proporções, marcas, porte e presença.
- **Pode mudar:** roupa, cenário, luz, enquadramento, pose, atmosfera, estilo, emoção.

**Como manter:**
- **Não reinventar a biometria.** Reaplicar a mesma espinha do `[Subject]` com as mesmas palavras em todas as cenas.
- Manter as marcas distintivas visíveis.
- Não mudar cabelo nem idade aparente à toa.
- Não deixar a roupa "engolir" a identidade.

**O que quebra a consistência:**
- descrever o rosto de jeito diferente a cada versão;
- esquecer a marca;
- mudar roupa, estilo, idade, cabelo e mood de uma vez;
- prompt curto e vago;
- várias pessoas sem separação.

Em conversa longa, reafirmar a base de tempos em tempos.

## Ajustes sem destruir a base

O procedimento:
1. Identificar o que mudou.
2. Preservar o resto.
3. Reescrever o prompt **inteiro**, com coerência.

Não reinventar tudo quando o pedido é parcial.

Formato da resposta:

```
📝 **ALTERAÇÕES:**
- <o que mudou, uma linha por item>

---
<prompt completo atualizado no bloco text>
```

**Que campo mexer:**

| Pedido | Campo |
|---|---|
| Luz ("mais dramática", "contraluz", "golden hour", "Rembrandt", "mais fria") | `[Lighting]` e, às vezes, paleta e emoção |
| Cenário | `[Setting]`, que pode puxar luz, paleta e composição |
| Pose, ação, olhar, expressão | `[Pose/Action]` e, às vezes, composição |
| Plano ("mais close", "full body", "da cintura pra cima") | `[Image Type]`, `[Composition]`, lente |
| Ângulo (low, high, dutch, bird's eye) | `[Composition]` |
| Composição (terços, espaço negativo, fundo mais desfocado) | `[Composition]` |
| Figurino e acessórios | só o trecho `wearing` do `[Subject]` |
| Paleta | `[Color Palette]` e, muitas vezes, luz |
| Estilo ("mais noir", "mais editorial", "menos comercial") | `[Artistic Style]`, que pode puxar luz, paleta, pose e cenário |
| Emoção | `[Emotion]` e o resto para sustentar |
| Acabamento (grão, mais limpo, matte, glossy) | `[Artistic Style]` |
| Clima (chuva, névoa, fumaça, vento) | `[Setting]` e `[Lighting]` |

**"Mais" ou "menos"** ajusta grau; não é troca total. "Mais sutil" ou "mais natural" reduz estilização, contraste, pose e cor.

**Trocar a pessoa não é ajuste.** É personagem novo e volta à etapa 1.

**"Adiciona outra pessoa"** passa para o MORE PEOPLE.

**"Me dá 3 versões"** mantém o núcleo e muda a direção.

## MORE PEOPLE · fluxo

Não é "um prompt com duas pessoas". São **dois personagens independentes, mais uma interação**.

1. **Pessoa 1:** fotos + nome → leitura → CHARACTER BASE.
2. **Pessoa 2:** a mesma coisa, separada.
3. **Figurino de cada um.** A regra é harmonizar sem duplicar: conversam entre si (mesma paleta, materiais diferentes) e continuam distintos.
4. **Distinção.** Conferir se dá para reconhecer cada um sem confusão, pelo rosto, cabelo, altura, biotipo, figurino, postura, energia e posição.
5. **Relação:**
   - perto ou longe;
   - se olham ou não;
   - sócios, rivais, casal, irmãos;
   - tensão, parceria, proteção, cumplicidade;
   - um domina o quadro ou os dois dividem o peso.
6. **Ocupação do quadro:**
   - quem fica à esquerda e quem à direita;
   - quem está mais perto da câmera;
   - mesmo plano ou profundidades diferentes;
   - igualdade ou hierarquia.
7. **Lente:**
   - 35mm para dupla em plano médio ou corpo inteiro;
   - 50mm se a composição for controlada;
   - 24–70mm para grupo.
   - Nada de lente fechada de retrato.
8. **Prompt** com um campo por pessoa e negativos de distinção.

Ordem prática: Pessoa 1 → Pessoa 2 → figurinos → cena → prompt.

```text
[Image Type]: <tipo>, <plano>, shot on Sony A1 II with Sony FE 35mm f/1.4 GM lens
[Reference Roles]: Image 1 = identity of <NOME 1> only. Image 2 = identity of <NOME 2> only. Image 3 = pose and layout reference only (mannequins, no identity). Never take a face, hair, beard, age or body from the pose reference.
[Subject 1 — <NOME 1>, left]: exact same person as in Image 1; <espinha da biometria 1>; wearing <figurino 1>
[Subject 2 — <NOME 2>, right]: exact same person as in Image 2; <espinha da biometria 2>; wearing <figurino 2>
[Pose/Action]: <o que cada um faz + interação: distância, ombros, olhares, mãos>
[Setting]: <cenário>
[Composition]: <ângulo e plano>; <1> on the left, <2> on the right; <quem está mais perto da câmera>; <diferença de altura>; heads at matching scale; both faces fully visible and unobstructed; match the pose reference precisely
[Lighting]: <esquema>; the same soft key on both faces, no shadow over the eyes
[Color Palette]: <cores> + natural skin tones
[Emotion/Visual Storytelling]: <relação + the feeling of ...>
[Artistic Style]: <estilo> + realismo fotográfico concreto
[Negatives]: identidade + realismo + dupla
--ar <proporção> --v 5 --style cinematic
```

- A interação vai em `[Pose/Action]`.
- A posição de cada um vai em `[Composition]`.
- Nunca descrever as duas pessoas na mesma frase: é aí que os traços se fundem.

## Versões por gerador (só quando pedido)

- **Nano Banana (Pro, 2.1, 2) e Seedream (os modelos da VMF):**
  - o formato em campos é o que o Eduardo usava com sucesso;
  - as referências entram como imagem, com o papel de cada uma escrito no prompt;
  - a proporção se ajusta na ferramenta.
- **OpenAI / GPT Image:** prosa em linguagem natural ("Create a cinematic medium shot of ..."), com sujeito, cena, luz, composição e restrições explícitas. **Vetado para rosto de pessoa real** na VMF.
- **Midjourney:** compacto, imagético, com os parâmetros no fim (`--ar 2:3 --stylize 100 --raw`). `--raw` deixa mais fotográfico.
- **Stable Diffusion:** prompt modular + negative prompt separado + `cfg_scale` 6,5 a 8, em inglês.

## Peças de apoio

- **Headshot em fundo branco:**
  - `ultra-photorealistic studio beauty headshot`, Sony A1 II + 85mm f/1.4 GM II;
  - "extremely tight headshot, face filling most of the frame, crop from upper neck to slightly above the hair, centered, eye-level, both ears naturally visible";
  - fundo branco puro;
  - softbox difusa um pouco acima da câmera, 5000K;
  - expressão relaxada com sorriso leve e olhar direto.
- **Character sheet de 8 vistas:**
  - Linha de cima: corpo inteiro de frente, perfil esquerdo, costas e 3/4.
  - Linha de baixo: close de frente neutro, perfil esquerdo exato, nuca e 3/4.
  - Mesma escala, mesma altura de câmera e mesma softbox (5000K) em todos os painéis.
  - Fundo branco, boca fechada, sem texto e sem legenda.
  - Fotos originais = identidade. Imagem de exemplo = só layout, "não aparência".

## Quando o resultado não parece a pessoa

A correção do GPT é "**pessoa primeiro, composição depois, e não o contrário**". A fidelidade sobe por etapas:
1. Headshot em fundo branco até o rosto bater.
2. Character sheet de 8 vistas.
3. CHARACTER BASE completo.
4. Só então a cena.

**Na cena:**
- a identidade vem das fotos ou da prancha;
- a referência de composição dá só pose, enquadramento, roupa, luz e fundo, e isso vai escrito no prompt.

Se a referência contaminar o rosto (barba, grisalho ou idade do modelo da referência), acrescentar: "Do NOT copy the face, beard, hair, age, ethnicity or facial proportions of the person in the pose reference."

**Luz que muda o rosto:**
- broad lighting alarga o rosto e short lighting afina. Quando o rosto sai mais largo que o real, evitar broad.
- top light põe sombra nos olhos; em cena de identidade, evitar.

## Regras do VMF (12/11/2026), que valem acima de tudo

1. **Gerar do zero e acertar na geração.** É **proibido** colar ou recortar rosto em imagem gerada (o VMF chamou o resultado de "grotesco").
2. **Entradas permitidas:**
   - para a pose: prancha + manequim da pose + prompt;
   - para trocar a roupa: prancha + manequim + referência da roupa + prompt.
3. **Modelos:** Nano Banana Pro, 2.1 e 2, e Seedream. O gerador de imagem do GPT está **vetado**, porque degrada o rosto.
4. O Nano Banana Pro ignora as referências em cerca de 1 a cada 5 gerações e devolve gente aleatória. Conferir cada imagem.
5. Para gerar no Magnific, seguir a skill `magnific-space-takes` (custo simulado antes de rodar).

## Elenco GoX

### Cauã
- **Prancha oficial v3:** Magnific `eIJJ8cJdqL`; arquivo `~/Movies/Edicao/PERSONAGEM CAUA/caua_prancha_v3_branco.jpg`.
- Só a roupa muda. Rosto, cabelo, barba, corpo e proporções ficam como estão.
- 1,82 m.
- **Roupa da ficha:** camiseta navy GOX de manga curta, calça preta, tênis branco.
- O CHARACTER BASE dele já existe e funciona. Nos testes, ele fica entre 0,70 e 0,80 de semelhança mesmo em dupla.

### Thiago
- **Prancha oficial v9:** Magnific `4RCLoQH9Aa`; arquivo `~/Movies/Edicao/CLONE THIAGO/fase2_rosto/thiago_prancha_v9_branco.jpg`.
- 1,97 m.
- **Não usar** `thiago-1.png` (é montagem e tem outro rosto).
- **No `[Subject]` dele, NÃO descrever o rosto em texto.** Mandar copiar da prancha e travar só o que costuma escapar:
  `exact same man as in the identity sheet; copy his face, hairline, hair and body exactly from the sheet; black hair combed back, flat on top, with grey strands at the sides and nape; clean-shaven with natural stubble shadow; small mole on the cheek near the nose. Thiago must NOT wear glasses. No eyeglasses. No sunglasses.`
- Os óculos travam no começo do bloco dele, não só nos negativos.
- Sozinho, ele acerta bem (0,76 a 0,83). Na dupla cai para 0,50–0,65. **É o ponto fraco atual.**

### Dupla Cauã + Thiago
- O Cauã fica à **esquerda** e o Thiago à **direita**.
- O Thiago aparece só um pouco mais alto, cerca de 5 cm (decisão do VMF, não os 15 cm reais).
- As cabeças têm praticamente o mesmo tamanho.
- **Figurino da dupla**, registrado pelo Orbe a partir da foto da roupa:
  - os dois de camiseta azul-marinho de manga curta, preservando a identidade visual da camiseta da referência;
  - calça preta de corte reto;
  - tênis branco.
  - A foto da roupa manda nos detalhes. Não inventar logotipo, estampa nem acessório.
- **Manequins** (`~/Movies/Edicao/MANEQUIM DUPLA/`):
  - pose 1, lado a lado, os dois de braços cruzados: `79hsBrFJAL`;
  - pose 2, um com a mão no ombro do outro: `jUdKneWLD0`;
  - pose 3, escalonado, um à frente e o outro atrás, de braços cruzados: `SyIxdwVUb8`.
- **O que se sabe para subir o Thiago na dupla:**
  - o manequim custa cerca de 0,10 de semelhança;
  - a prancha com closes maiores deu +0,10 no Nano Pro (layouts B `xSe1lW0jfW` e C `BhPdvwFoQR`, **ainda não aprovados**);
  - a ordem das referências quase não muda nada.
- Testes completos: `claude/gox-dupla-teste-rosto-modelos.md`, no projeto vmf.

## Glossário de bolso

**Tipo de imagem** (`[Image Type]` = linguagem + plano):
- cinematic portrait, cinematic still, film still, character portrait;
- environmental portrait, editorial portrait, fashion editorial portrait;
- dramatic portrait, narrative still, hero shot, key art portrait;
- luxury editorial portrait, prestige drama still.

Os mais usados: cinematic portrait (medium shot ou medium close-up), cinematic still (medium shot), environmental portrait (full body), editorial portrait (full body), dramatic portrait (close-up).

Qual rótulo usar:
- portrait: o foco é a pessoa;
- still: o foco é a cena;
- editorial/fashion: o look pesa mais;
- environmental: o cenário importa;
- hero/key art: impacto de pôster.

**Planos:** extreme close-up · close-up · headshot · medium close-up · medium shot (waist-up) · medium long shot (knees-up) · full body · wide · extreme wide.

**Câmera e lente:**

| Plano | Câmera + lente | Efeito |
|---|---|---|
| Detalhe / extreme close-up | Sony A7R V + 100mm f/2.8 | Textura, precisão |
| Close / headshot / medium close-up | Sony A1 II + Sony FE 85mm f/1.4 GM II | Comprime de leve, valoriza o rosto, separa do fundo |
| Medium shot | Sony A1 II + Sony FE 50mm f/1.2 GM | Natural, protagonista, a lente coringa |
| Full body / editorial / dupla | Sony A1 II + Sony FE 35mm f/1.4 GM | Look inteiro e ambiente vivo |
| Wide / ambiental | Nikon Z8 + 24mm f/1.4 | Escala; distorce se chegar perto |
| Ação / distância | Canon EOS R1 + 70–200mm f/2.8 | Compressão, urgência |
| Grupo de 4 ou mais | Sony A1 II + 24–70mm f/2.8 GM II | Flexibilidade |

**Luz:**
- **Fonte:**
  - window light = intimidade, elegância;
  - golden hour = nostalgia, calor;
  - blue hour = melancolia, quietude;
  - overcast = suavidade;
  - tungsten/practical = luxo, acolhimento;
  - fluorescent = desconforto;
  - neon = estilizado urbano;
  - sodium streetlight = noite crua;
  - candlelight = intimidade extrema;
  - luz mista (janela fria + abajur âmbar) = profundidade e conflito.
- **Direção:**
  - front = limpo, beleza;
  - side = volume, drama;
  - three-quarter = a mais versátil;
  - backlight/rim/kicker = recorte e separação;
  - top = peso, sombra nos olhos;
  - under = ameaça.
- **Qualidade:** hard = tensão; soft/diffused = elegância; chiaroscuro = drama clássico; low-key = mistério; high-key = leveza, publicidade.
- **Padrões:**
  - Rembrandt = drama elegante;
  - loop = natural bonito;
  - butterfly = glamour;
  - split = dualidade;
  - short = afina e dá profundidade;
  - broad = alarga.
- **Temperatura:**
  - warm (2700–3500K) = acolhimento, luxo;
  - neutral (4000–5000K) = realismo;
  - cool (5500–7000K) = distância, noite;
  - verde = decadência;
  - cyan/magenta = cyberpunk.

**Paletas:**
- noir urbano: charcoal black, steel blue, wet asphalt gray, amber highlights;
- luxo sombrio: charcoal, deep walnut, muted gold, black espresso;
- melancolia fria: dusty blue, pale gray, faded taupe, soft shadow beige;
- romance: honey gold, terracotta, cream;
- editorial: ivory, taupe, black, soft gold;
- cyberpunk: cyan, magenta, black;
- GoX estúdio: midnight navy, black, cool blue, natural warm skin.

**Estilos:**
- premium / grounded cinematic realism;
- neo-noir, noir editorial;
- prestige drama;
- fashion / luxury / minimalist editorial, refined editorial realism;
- romantic cinematic, poetic realism;
- European arthouse;
- sci-fi cinematic, cyberpunk noir;
- crime drama, urban thriller, night-drive cinema;
- old money restraint, timeless elegance, classic glamour;
- analog film aesthetic, film-grain realism, clean digital finish, muted palette cinema.

## Banco de negativos

**Base (o GPT sempre põe):**
```
no text, no logos, no watermarks, no distortion, no deformation, no blurry
```

**Identidade:**
```
no identity drift, no generic face, no facial reinterpretation, no altered skull shape, no narrower or wider face, no altered jawline, no altered chin, no different cheekbones, no altered eye shape or spacing, no different eyebrows, no altered nose, no altered mouth width, no different smile geometry, no different hairline, no different hairstyle, no different beard pattern, no different skin tone, no age change, no exaggerated muscles, no facial beautification, no artificial symmetry
```

**Realismo:**
```
no beauty filter, no facial smoothing, no waxy skin, no plastic skin, no porcelain skin, no artificial teeth, no CGI appearance, no 3D-render look, no excessive HDR, no oversharpening, no distorted hands, no extra fingers
```

**Dupla:**
```
no character fusion, no face swapping, no identity mixing, no face blending between the subjects, no shared facial features, no outfit swapping, no position swap, no duplicated face, no third person, no mannequin faces, distinct individuals, anatomically correct bodies
```

**Traço ausente:** negar explicitamente o que a pessoa não tem ("no tattoos, no facial hair", "no glasses").

## Conferir antes de mostrar (VERIFICAR FIDELIDADE)

**Identidade:**
- O rosto de cada um bate com a prancha? Pôr lado a lado. Se houver medição ArcFace, acima de 0,75 é forte.
- O cabelo está certo e as marcas foram preservadas.
- Thiago sem óculos e sem topete.
- O Nano Pro não devolveu gente aleatória.

**Figurino:**
- Peças e cores certas, caimento coerente.
- Nada trocado entre os dois.
- Nenhum logo nem estampa inventados.

**Composição:**
- Cada um no lado certo.
- A pose é a da referência e o enquadramento foi respeitado.
- Altura e tamanho de cabeça certos.

**Qualidade:**
- Anatomia e mãos certas.
- Luz coerente.
- Pele com textura, sem aspecto de cera.
- Sem artefatos, sem texto e sem logo inesperado.

Nunca dizer que a fidelidade está perfeita sem ter olhado a imagem.

Se reprovar, corrigir só o que falhou e preservar o que já foi aprovado. Se o problema for o rosto, voltar para "pessoa primeiro, composição depois" em vez de só trocar adjetivo.