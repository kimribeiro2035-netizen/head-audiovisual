# MISSÃO · Clone digital do Thiago (GOX), em 5 fases

> Criada em 2026-11-02 · Dono: VMF · Executor: chat próprio "Clone Thiago", separado da edição.
> Autorização: o Thiago autorizou o uso da voz e da imagem dele (confirmado pelo VMF em 2026-11-02). Na fase 2, guardar essa autorização por escrito.

## Objetivo

Ter um "Thiago digital" consistente. Ele deve falar com a voz dele, ter o rosto e o corpo dele, as roupas e os lugares da GOX, a luz e o estilo dos nossos criativos, e dizer só copies já validadas.

O resultado esperado é que a VMF consiga gerar um vídeo dele por IA que passe no teste: **"quem conhece o Thiago acha que é ele"**.

## Como trabalhar (vale para todas as fases)

1. **Uma fase de cada vez.** A fase só fecha com o **OK do VMF**, por escrito no chat. Antes da aprovação, é proibido usar o clone em peça publicada.
2. **Crédito:** antes de gerar, dizer a ferramenta, o modelo, a quantidade e o custo (no Magnific, o valor sai do `simulate_cost`). Testes começam em rascunho barato, e alta resolução só para o que foi aprovado.
3. **Originais:** nunca alterar os brutos. Trabalhar em cópias, na pasta `~/Movies/Edicao/CLONE THIAGO/` (com uma subpasta por fase).
4. **Diagnosticar antes de refazer.** Quando o VMF reprovar, descobrir a causa antes de gerar de novo (lição da voz v1).
5. **Comparar sempre com o real.** Todo teste vai lado a lado com um trecho real do Thiago fazendo ou falando a mesma coisa.
6. **Registrar.** Ao fechar cada fase, gravar um doc no projeto `claude/gox-clone-thiago-fase-N.md` com o que foi aprovado, os ajustes, os IDs (voz, personagem), o custo e o que ficou pendente.
7. **Limites de conteúdo:**
   - Nunca colocar na boca dele número, preço, rendimento ou promessa que não esteja na lista de copies validadas.
   - Peça realista feita com IA leva o selo de IA da plataforma (Meta/TikTok).

---

## FASE 1 · Voz (já em andamento)

**O que já existe** (ver `claude/gox-voz-thiago-clone.md`):

- Duas vozes no Magnific, ambas clones rápidos da ElevenLabs:
  - "Thiago GOX (clone teste)";
  - "Thiago GOX v2", feita com uma base de 2min51 tirada de 7 gravações.
- **Motor aprovado:** Eleven Turbo 2.5, com estabilidade 0,5, similaridade 1,0 e velocidade 1,05. O VMF chegou a confundir o clone com o Thiago real.
- **Pronúncia:** é **"Gô-éks"**, com o X falado como em X-Men, nunca "Gócs". Na v2, a grafia "Goéx" voltou a sair errada. Em 2026-11-02 foram geradas 3 grafias para testar ("Gô-éks", "Goéks" e "Gô ÉKS"), mas a comparação ainda não foi ouvida.
- **Material disponível:** cerca de 63 min de fala no microfone. Desse total, cerca de 16 min são fala espontânea (dashboard C2192 e C2194) e cerca de 10 min são takes únicos aprovados dos conteúdos C2166–C2186.

**Etapas restantes:**

1. Fechar a grafia de GOX e montar um **dicionário de pronúncia**: GOX, Goéx Invest, Goéx Assinaturas, Cauã Reymond, nomes de carros (Boxster, Cayenne, Macan), "compliance" e valores em reais.
2. Escrever o **guia do jeito de falar** dele a partir das transcrições:
   - vícios de linguagem ("então, vamos lá", "né?", "tá?", "pronto", "ó", "aqui", "lá pela…");
   - repetição do sujeito ("o cliente, ele…");
   - ritmo das enumerações e onde ele faz as pausas.
3. **Clone profissional** (Professional Voice Clone da ElevenLabs), para pegar tiques, pausas, ressonância e sotaque:
   - O VMF manda de 1 a 2 h de fala espontânea: lives, podcasts, reuniões. Só ele falando, sem música.
   - Abrir uma conta paga na ElevenLabs (plano Creator ou superior).
   - O próprio Thiago grava a frase de verificação.
   - Limpar e cortar o material (tirar outras vozes, ruído e música) e subir.
4. Fazer o **teste cego**: 5 frases reais e 5 frases do clone, embaralhadas. O VMF e mais uma pessoa que conhece o Thiago tentam acertar qual é qual.

**Gate da fase 1:** no teste cego, acertam no máximo 6 de 10 (praticamente no chute), e a pronúncia de GOX sai certa em 100% das frases.

**Tempo estimado:**

- Fechar o clone rápido (pronúncia e guia de fala): **1 dia**.
- Clone profissional:
  - juntar o material (depende do VMF): **1 a 3 dias**;
  - limpeza: **1 dia**;
  - treino na ElevenLabs: **algumas horas**;
  - testes e uma rodada de ajuste: **1 dia**.
- **Total: 3 a 6 dias corridos.**

---

## FASE 2 · Rosto e corpo (character sheet)

**Objetivo:** um personagem com a identidade do Thiago travada, que saia igual em qualquer ângulo, expressão e plano.

**Etapas:**

1. **Fotos de referência.** É o insumo mais importante da fase. Opções:
   - Ideal: uma sessão de 30 min com o Thiago com luz uniforme, nas posições frente, 3/4 dos dois lados, perfil, de cima e de baixo, sério, sorrindo, falando, de corpo inteiro e de meio corpo. São de 40 a 60 fotos, mais 2 min de vídeo girando a cabeça e falando.
   - Alternativa: tirar quadros 4K dos brutos já gravados (C2166–C2194), que mostram vários ângulos e expressões.
2. Escrever o **prompt-base de identidade** (`[CHARACTER BASE — THIAGO]`), no mesmo molde do Cauã (`claude/gox-personagem-base-cauan.md`):
   - identidade, pele, olhos, nariz, boca, cabelo, barba, orelhas, corpo e expressão;
   - prioridades e o que nunca pode acontecer.
3. **Character sheet**, com o método conferido no dia:
   - Higgsfield: workflow `character-sheet` e/ou personagem/Soul;
   - Magnific: imagem com as referências.
   - Gerar uma prancha com frente, 3/4, perfil, corpo inteiro e 4 expressões.
4. **Teste de consistência:** 12 imagens em situações diferentes (plano fechado, médio e aberto; sentado, em pé e andando), comparadas com fotos reais.
5. **Rosto em movimento:** 3 clipes curtos de rascunho (falando, sorrindo e virando a cabeça) para ver se a identidade se mantém no vídeo.

**Gate da fase 2:** o VMF aprova a prancha e pelo menos 10 das 12 imagens sem desvio de identidade. Os pontos checados são o formato do rosto, a barba ou cabelo, o sorriso, a idade e o porte físico.

**Tempo estimado:**

- Fotos: **1 dia** para a sessão ou para tirar os quadros.
- Prompt-base e prancha: **1 dia**.
- Consistência e movimento: **1 a 2 dias**.
- Ajustes: **1 rodada**.
- **Total: 3 a 5 dias.**

---

## FASE 3 · Roupa, cenário e iluminação

**Objetivo:** o "mundo" do Thiago, para que ele apareça nos lugares e com as roupas que já são dele e da GOX, com a mesma luz dos nossos takes reais.

**Etapas:**

1. **Guarda-roupa:**
   - levantar nos brutos e nas fotos o que ele usa (polo GOX, camisa, blazer, relógio, acessórios);
   - definir de 4 a 6 looks fixos, com uma foto de referência de cada;
   - registrar o que ele nunca usa.
2. **Cenários:**
   - lugares reais: a loja, o escritório, a sala do dashboard, a frente da loja com carros e o carro (interior e exterior);
   - usar `claude/gox-biblioteca-de-takes-loja.md`, `claude/gox-loja-3d-kit-de-cena.md` e `claude/gox-loja-3d-layout-domus.md`;
   - criar uma placa de referência por cenário.
3. **Iluminação:**
   - medir a luz dos takes reais aprovados (direção, dureza, temperatura e contraste);
   - criar de 2 a 3 receitas fixas, por exemplo "estúdio azul-marinho", "loja de dia" e "escritório quente".
4. **Teste combinado:** o personagem da fase 2 em 3 looks × 3 cenários × a luz certa, comparado com quadros reais.
5. **Identidade visual:** cores, X vazado e logo seguem a skill `gox-identidade-visual`. O X vazado nunca é gerado por IA e entra na pós.

**Gate da fase 3:** o VMF aprova o kit (looks, cenários e receitas de luz), e 9 das 9 imagens do teste combinado passam como "parece gravado por nós".

**Tempo estimado:**

- Levantamento: **1 dia**.
- Placas e receitas: **1 a 2 dias**.
- Teste e ajuste: **1 dia**.
- **Total: 3 a 4 dias.**

---

## FASE 4 · Estilo visual e estilo de criativo (juntando voz e imagem)

**Objetivo:** o clone fala, gesticula e é filmado e editado do jeito dos criativos da GOX que funcionaram.

**Etapas:**

1. **Linguagem corporal:**
   - estudar nos brutos como ele gesticula, onde olha, como sorri, a postura e o ritmo de cabeça;
   - escrever o guia "Thiago em cena".
2. **Linguagem de câmera:**
   - planos, movimentos e lentes dos criativos aprovados (formatos 9:16, 1:1 e 16:9);
   - usar as skills `linguagem-de-camera-seedance` e `seedance-prompting`;
   - seguir a regra obrigatória de vídeo IA: storyboard → animático → aprovação → mapas → geração.
3. **Estilo de criativo:**
   - fórmulas que já rodaram: hook com valor (30/70/150 mil), dashboard, lições, CTA "comente"/"saiba mais";
   - ritmo de corte, legenda (VMF Legendas), motion e trilha;
   - registrar como um molde por formato.
4. **Voz e imagem juntas:**
   - testar o lip-sync (falar em vídeo) com a voz da fase 1 em 3 falas: curta (5 s), média (15 s) e longa (30 s);
   - medir a sincronia, a naturalidade da boca e dos dentes, e o piscar.
5. Fazer o **teste cego em vídeo:** 3 clipes reais e 3 clipes do clone com o mesmo enquadramento.

**Gate da fase 4:** o lip-sync é aprovado nas 3 falas. No teste cego em vídeo, o VMF não identifica com certeza pelo menos 2 dos 3 clones. O molde de cada formato também precisa estar aprovado.

**Tempo estimado:**

- Guias de corpo e câmera: **1 a 2 dias**.
- Moldes: **1 dia**.
- Lip-sync e testes: **2 a 3 dias**, com **2 rodadas** de ajuste.
- **Total: 4 a 6 dias.** É a fase mais incerta e a mais cara em créditos.

---

## FASE 5 · Copy validada e piloto

**Objetivo:** o clone só diz o que é aprovado, e entregamos os primeiros criativos completos.

**Etapas:**

1. **Biblioteca de copies validadas:**
   - juntar os roteiros, as falas e os números que o Thiago e a GOX já aprovaram: `ROTEIRO_conteudos_Thiago_GO-X`, hooks do investidor, dashboard e `claude/gox-numeros-do-site-21-10.md`;
   - marcar cada fala como **liberada**, **só no criativo** (ex.: o rendimento de 2,7% não pode ir para o Instagram) ou **proibida**.
2. **Regras de copy do clone:**
   - tom e jeito dele (guia da fase 1);
   - estrutura: hook → prova → CTA;
   - skills `gox-copy-e-estrategia` e `copy-humanizada`;
   - nunca inventar número ou promessa.
3. **Piloto:** 3 criativos completos do início ao fim, com voz, imagem, cenário, edição, legenda e trilha:
   - 1 hook de investidor;
   - 1 conteúdo de lição;
   - 1 CTA.
4. **Validação final:**
   - o VMF aprova os 3;
   - o **próprio Thiago** assiste e dá o OK (se reconhece, autoriza o uso).
5. **Manual de uso do clone:** quem pode gerar, onde ficam os IDs, como pedir, o custo médio por criativo e o que nunca fazer. O manual vai para o projeto e para o Obsidian.

**Gate da fase 5:** os 3 pilotos são aprovados pelo VMF e pelo Thiago, e o manual está publicado.

**Tempo estimado:**

- Biblioteca e regras: **1 a 2 dias**.
- Pilotos: **2 a 3 dias**.
- Validação: **1 a 2 dias**, conforme a agenda do Thiago.
- **Total: 4 a 6 dias.**

---

## Cronograma resumido

| Fase | O quê | Tempo (dias corridos) | Depende de |
|---|---|---|---|
| 1 | Voz | 3–6 | Material de fala espontânea + verificação do Thiago |
| 2 | Rosto e corpo | 3–5 | Fotos ou sessão do Thiago |
| 3 | Roupa, cenário e luz | 3–4 | Fase 2 aprovada |
| 4 | Estilo visual e de criativo + voz com imagem | 4–6 | Fases 1, 2 e 3 aprovadas |
| 5 | Copy validada + piloto | 4–6 | Fase 4 + aprovação do Thiago |
| **Total** | | **cerca de 17 a 27 dias corridos (3 a 5 semanas)** | |

As fases 1 e 2 podem rodar **em paralelo**, porque a voz não depende do rosto. Isso derruba o total para cerca de **2,5 a 4 semanas**.

O que mais atrasa é esperar o material, o OK do VMF e a agenda do Thiago. O trabalho técnico em si é a parte menor.

## Abrir o outro chat assim

> Leia `claude/gox-clone-thiago-missao.md` e `claude/gox-voz-thiago-clone.md`. Vamos executar a missão do clone do Thiago fase por fase. Comece pela fase 1 (fechar a pronúncia e o guia de fala) e, em paralelo, me diga do que você precisa para a fase 2.
