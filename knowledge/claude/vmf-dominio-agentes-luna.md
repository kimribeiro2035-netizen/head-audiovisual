# Videomaker do Futuro · Agentes (domínio VMF no Luna)

Pedido do Luiz em 03/12/2026: o VMF não é um agente, é um conjunto de especialidades. Dividir em agentes de domínio que estudam, testam e melhoram as skills de todos os agentes da Luna.

**Até agora só a doutrina tinha sido extraída** do GPT Videomaker do Futuro (skill `doutrina-vmf`, ver `claude/luna-modelos-e-doutrina-vmf.md`). Este domínio adiciona as especialidades.

## Onde está
- Pasta: `~/Downloads/Luna Projetos/6 Videomaker do Futuro/`
  - `00-MISSAO-VMF-AGENTES.md`: missão, time, fluxo de melhoria, rotinas, canais, regras, primeira semana.
  - `01-CARGOS.md`: cargo do time e de cada agente.
  - `pacote-dominio-vmf/`: uma pasta por agente com as skills. `00-comum` tem a doutrina-vmf para todos.
  - `descobertas/`, `propostas/`, `aprendizados.md`, `extracao-bruta/` (conversas com o GPT).
  - `claude/`: cópia das notas do Núcleo Imobiliário (desde 03/12). `conselho/` e `conselho/nichos/`: respostas do Conselheiro.

## Workspace montado (03/12/2026, 05h40)
- **"Videomaker do Futuro"** importado por Importar workspace… a partir de `~/Downloads/_fs_transferencia/luna-import/vmf-workspace.zip` (gerador `~/vmfgen/gera_vmf.py` no shell do Mac, sessão). Ícone `vmf-icone.png`.
- **10 agentes** (9 do import + o Conselheiro de 03/12, 20h30) com o cargo do time + o cargo próprio (11 cargos), modelo, esforço e skills ligadas (51 skills na biblioteca do workspace). Líder: VMF Diretor. Radar em Sonnet 5.5; os outros em Opus 5.5 Alto.
- **8 canais:** #geral, #conversa-com-o-vmf, #descobertas, #propostas-de-skill, #ferramentas-av, #radar-github, #mercado, #propaganda-e-copy.
- **Canvas:** notas "VMF · Agentes" e "Conversa com o GPT VMF"; tarefas "Extração do GPT VMF até 11/12" (cronograma de 03 a 11/12) e "Primeira semana".
- **Navegador "GPT VMF (até 11/12)":** veio do workspace antigo por Copiar de outro workspace, está logado no ChatGPT do Luiz e aberto no GPT VMF (chatgpt.com > Meus GPTs > VMF). Ligado aos 10 agentes (Conexões).
- **Regra no cargo do time:** até 11/12 cada agente conversa com o GPT VMF na sua especialidade, um por vez (combina no #conversa-com-o-vmf), salva em `extracao-bruta/AAAA-MM-DD-<agente>.md` e separa método de hipótese. O Diretor define a pergunta do dia pelo cronograma.
- O GPT VMF já foi migrado para plugin; como GPT funciona até 11/12.
- O workspace antigo "Videomaker do Futuro · Agentes" foi apagado pelo Luiz (03/12).
- **Arranque enviado ao VMF Diretor em 03/12, 06h30, com o ok do Luiz:** ler missão, cargos, extração e nota; dia 03 (inventário) com pergunta do dia e um agente por vez no navegador; fila da primeira semana; rotinas da missão; decisões numa lista única. O Diretor começou na hora.

## Time (10 agentes)
| Agente | Skills principais | Melhora |
|---|---|---|
| VMF Diretor (líder) | doutrina-vmf, gerente-de-producao, gestor-luna | gestores |
| VMF Conselheiro (Videomaker do Futuro) | as 44 skills de todas as especialidades (lista abaixo) | conselho a qualquer projeto do Luna |
| VMF Edição e Pós | presenter-reel, motor-retencao, auditar-corte, formula-de-episodio, direcao-de-voz, buscador-de-broll, roteirista | INSTA Motion, Produção |
| VMF Motion e 3D | biblioteca-motion, motionmaxxing, bang-motion, lottiefiles, 3d-animator, threejs, filme-produto-saas, motor-viral-notebook | Motion, Arte, Motion de criativos |
| VMF Cinema IA | diretor-de-cinema, seedance-prompting, linguagem-de-camera, da-ideia-ao-plano, decupar-referencia, vfx-vmf, videomaker-takes, lipsync, clone-de-voz, magnific-space-takes, absolute-cinema | Produção, Publicidade |
| VMF Dev de Ferramentas AV | layout-de-ferramentas + 11 skills de dev | devs |
| VMF Radar de Repositórios | doutrina (critério de ferramenta nova) | devs, Treinador |
| VMF Mercado e Referências | customer-research, design-por-nicho | Estrategistas, Referências |
| VMF Propaganda e Copy | ganchos-luna, direct-response-copy, ad-creative, angle-finder, headline-formulas, marketing-psychology, copychief, copy-humanizada | Copys |
| VMF Treinador de Agentes | skill-creator | todos |

## VMF Conselheiro (Videomaker do Futuro), criado em 03/12, 20h30
Pedido do Luiz: "O projeto VMF não tem o conselheiro videomaker do futuro completo".
- **O que é:** o VMF inteiro num agente só. Os outros aprofundam cada área; o Luiz e os líderes consultam o Conselheiro quando a pergunta atravessa várias áreas.
- **Cargos:** "Time Videomaker do Futuro" + "Conselheiro Videomaker do Futuro" (verde). Entrega: conselho com prova para qualquer projeto do Luna (briefing VMF de 12 pontos, formato, câmera, edição, motion, copy, o que medir) e as agências de nicho do VMF (Imobiliária primeiro, depois Automotiva). Salva em `conselho/` e `conselho/nichos/<nicho>.md`. Passa para o Diretor, o Treinador e o líder que perguntou. Nunca decide no lugar do Luiz, inventa número, gasta crédito sem simular ou manda mensagem para fora.
- **Skills ligadas (44):**
  - 3d-animator, absolute-cinema-pessoas, ad-creative, angle-finder, animation-performance, auditar-corte-e-geracao, bang-motion, biblioteca-motion, buscador-de-broll-cinematografico, clone-de-voz;
  - copy-humanizada, copychief, customer-research, da-ideia-ao-plano, decupar-referencia-para-prompt, design-por-nicho, direcao-de-voz-e-narracao, direct-response-copy, diretor-de-cinema, doutrina-vmf;
  - emil-design-eng, filme-produto-saas, fix-layout-shift, formula-de-episodio, frontend-design, ganchos-luna, gerente-de-producao, headline-formulas, layout-de-ferramentas, linguagem-de-camera-seedance;
  - lipsync-realista, magnific-space-takes, marketing-psychology, motion-design-lottiefiles, motionmaxxing, motor-retencao, motor-viral-notebook, presenter-reel, roteirista, seedance-prompting;
  - threejs, ui-ux-pro-max, vfx-vmf, videomaker-takes.
- **Ficaram de fora:**
  - gestor-luna, que virou braco-direito-luna;
  - skill-creator, do Treinador;
  - as skills só de código: supabase, vercel ×2, web-design-guidelines e webapp-testing;
  - as skills de outros workspaces.
- **Canais:** #geral e #conversa-com-o-vmf.
- **Fechado em 03/12, 20h50 (ok do Luiz):**
  - Navegador "GPT VMF (até 11/12)" ligado ao Conselheiro (agora são 10 conectados).
  - Modelo conferido no card: Opus 5.5 Alto.
  - Pedido mandado ao VMF Diretor no #conversa-com-o-vmf. O Diretor encaixou o Conselheiro em **10/12**, depois do Treinador e antes da consolidação. Criou uma rotina nova para 10/12 com os três passos e pausou (não apagou) a antiga do mesmo dia. Atualizou `04-FILA-E-CRONOGRAMA.md`. O Conselheiro salva em `extracao-bruta/2026-12-10-conselheiro.md`.
  - O Diretor avisou que `claude/nucleo-imobiliario.md` e a referência FPV não estavam na pasta. Copiei para `6 Videomaker do Futuro/claude/` quatro notas: nucleo-imobiliario, imobiliario-metodo-video-ia, imobiliario-ref-fpv-canteiro-ao-predio e vmf-imobiliario-formulario. Criei `conselho/` e `conselho/nichos/` com um LEIA-ME.
  - As outras notas citadas no núcleo (fichas da GoX, referências de filme premium, prompts da loja) continuam só no projeto do Claude e no Obsidian.

## Fluxo de melhoria
Descoberta (com prova) → Treinador escreve proposta com antes e depois → Diretor leva ao Luiz na sexta → aprovado, Treinador atualiza a skill ou o cargo → 4 semanas depois mede.

## Frente Edição Automática (canal #edicao-automatica, missão de 03/12, 20h30)
- **Missão:** `claude/vmf-edicao-automatica-missao.md`. Cargos em `claude/vmf-edicao-automatica/01-CARGOS.md`, arranque em `claude/vmf-edicao-automatica/02-PEDIDO-DE-ARRANQUE.md`.
- **Kit para o Mac:** `edicao-automatica-kit.zip` (26 MB, enviado no chat "head audiovisual"). Descompactar em `6 Videomaker do Futuro/edicao-automatica/`. Tem o código dos dois motores (motor-retencao e presenter-reel), a referência do Luiz, as entregas padrão, `fila.json` com EA-001 a EA-011 e `regras-aprendidas.md`.
- **Canal:** VMF Diretor (chefe), VMF Edição e Pós (líder da frente), VMF Motion e 3D, VMF Dev de Ferramentas AV, VMF Treinador de Agentes e 2 agentes novos.
- **Agentes novos (o Diretor cria):** VMF QA de Edição (Sonnet 5.5 Alto, mede todo render, nunca corrige) e VMF Som e Mix (Opus 5.5 Médio, som dos dois motores).
- **Marco:** sexta 11/12, primeiro reel com bruto real aprovado. Sexta 18/12, comando único rodando com o Luiz.
- **Status:** missão escrita; arranque ainda não colado no Diretor.

## Pendente
- Rotinas (seg 9h, qua 9h, sex 15h, dia 1): o Diretor cria.
- Ficaram fora do pacote as skills da GoX (cliente) e as de documento.
- Frente Edição Automática: kit na pasta do Mac e arranque no VMF Diretor.
- Conselheiro: dia 10/12 no navegador GPT VMF; conferir a resposta em `extracao-bruta/2026-12-10-conselheiro.md`.
