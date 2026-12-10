# Studio Motion Luna · operação (aberto em 03/12/2026, 19h)

O Luiz abriu o chat **Studio Motion** como o chat do CEO do estúdio de motion da Luna. O Claude, nesse chat, é o CEO do estúdio. A skill `studio-motion-luna-braco-direito` faz o papel de braço direito: transforma demanda em ordem de serviço, passa aos motion designers no Luna, cobra e leva ao Luiz só o que precisa de aprovação.

## Quem é quem
| Papel | Quem | Faz |
| --- | --- | --- |
| Dono | Luiz | aprova direção (G2) e publicação (G5) |
| CEO do estúdio | chat Studio Motion no Claude | prioridade, motor, direção, revisão antes do Luiz |
| Braço direito | skill `studio-motion-luna-braco-direito` (e o agente SML Braço Direito, se for criado) | ordens de serviço, cobrança, painel |
| Motion designer | **Motion**, Agência Luna (#motion-reels) | reels e motion dos posts |
| Motion designer | **Motion de criativos**, Publicidade (#criativos) | anúncios da fase 1 e da fase 2 |

## A decidir pelo Luiz
- **Onde o estúdio fica no Luna.** Hoje os dois motion designers estão em workspaces diferentes. Opções:
  1. canal **#studio-motion** na Publicidade, com o Motion de criativos e o Motion da Agência como convidado (sem workspace novo, respeita "um projeto por caixa");
  2. workspace **Studio Motion Luna**, ícone verde e redondo, com o SML Braço Direito e os dois designers.
- **Pasta do bruto** da gravação de 03/12.
- **Reels 8 (barbearia):** a Luna atende por WhatsApp? Até confirmar, fica [a validar].

## Fila inicial (`2 Publicidade/motion/fila-motion.md`)
Tirada da missão `MISSAO-MOTION-CRIATIVOS-E-POSTS.md` (squad conteúdos, 03/12) e do projeto de publicidade. Status a conferir no Mac.

| OS | Peça | Para | Motor | Depende de | Prazo |
| --- | --- | --- | --- | --- | --- |
| OS-M-001 | Kit do motor: `MD setup`, cartela do CTA aberto com a Luna 3D, legenda padrão, cartela de fonte (CAGED) | Motion de criativos | Agentic Motion Designer | nada | 04/12 |
| OS-M-002 | Reels 3 "Agora tem." (12 s) | Motion | Agentic Motion Designer | nada | [pendência] |
| OS-M-003 | Reels 5 "Você pede. Ela divide." | Motion | Agentic Motion Designer (phone-flow) | nada | [pendência] |
| OS-M-004 | Criativos do cenário branco: 10, 03, 05B (começa pelo 10) | Motion de criativos | Agentic Motion Designer | bruto | [pendência] |
| OS-M-005 | Criativos do natalino: 08, 01, 02 | Motion de criativos | Agentic Motion Designer | bruto | no ar antes de 20/12 |
| OS-M-006 | Criativos do amadeirado: 06, 05, 07 | Motion de criativos | Agentic Motion Designer | bruto | [pendência] |
| OS-M-007 | Criativos do escritório: 04, 09, 11 (09 e 11 com número e fonte) | Motion de criativos | Agentic Motion Designer (stat) | bruto; valor do time no 11 | [pendência] |
| OS-M-008 | Reels de 16/12 | Motion | [pendência] | qual reels é | 16/12 |
| OS-M-009 | Motion dos agentes (25 s) e diagrama "Como funciona" | Motion de criativos | Motion SaaS ou motor-retencao | aprovação da copy | [pendência] |
| OS-M-010 | Fase 2: 6 nichos × 1 criativo × 3 ganchos = 18 versões, 9:16 e 4:5 | Motion de criativos | escolhido por nicho | G2 do Luiz, depois de 14/12 | [pendência] |
| OS-M-011 | Site da Luna montado ao vivo pelos agentes (20 a 30 s, 16:9 e 9:16, acento #C8E06A, com som por evento e a cartela do CTA) | Motion | motor-agentes-ao-vivo | qual site entra: lunaagentes.com ou a versão na identidade nova | [pendência] |

Toda peça sai com os dois CTAs e todos os ganchos gravados, e passa pela Sala antes de ir ao ar.

## Mensagem de arranque (colar no canal do designer)
Para o **Motion de criativos** (#criativos) e o **Motion** (#motion-reels):

> A partir de hoje o Studio Motion da Luna tem um CEO, o chat Studio Motion no Claude, e um braço direito que manda as demandas para vocês. Toda demanda chega como ordem de serviço (OS-M-nº) com formato, copy aprovada, motor, referência, som, entrega e prazo. Campo que vier como [pendência] não se inventa: perguntem aqui.
> 1. Criem `2 Publicidade/motion/fila-motion.md` com as OS-M-001 a OS-M-010 de `claude/studio-motion-luna-operacao.md` (ou da missão `MISSAO-MOTION-CRIATIVOS-E-POSTS.md`) e mantenham o status de cada uma.
> 2. Comecem pelo que não depende do bruto: OS-M-001 (kit do motor), depois OS-M-002 e OS-M-003.
> 3. Antes de devolver qualquer peça, rodem o QA (duração, LUFS -14, quadros pretos, legenda na área segura, marca, CTA, fonte em todo número) e mandem os números junto.
> 4. Devolvam no canal marcando o braço direito. Nada vai para a Sala sem a revisão do CEO, e nada é publicado sem o Aprovar do Luiz.
> 5. Toda sexta, um resumo: o que saiu, o que travou e que motor rendeu mais.

## Rotinas propostas (criar quando o Luiz liberar)
- 9h, dias úteis: o líder do estúdio atualiza a fila e posta o que vence no dia.
- 18h, dias úteis: resumo do dia no canal do estúdio, com as peças prontas para revisão.
- Sexta 17h: estudo da semana.

## Motor novo: Agentes ao Vivo (03/12, 20h47)
- **Skill:** `motor-agentes-ao-vivo`, com o motor dentro (`motor/`). Cursores de agentes com nome montam um site real ao vivo, e saem os MP4 em 16:9 e 9:16, sem som.
- **No Mac:** em `2 Publicidade/motion/skills/motor-agentes-ao-vivo/` e em `1 Conteúdo Instagram/skills/motor-agentes-ao-vivo/`, ao lado da `motion-designer-luna`. O pacote está em `2 Publicidade/motion/motor-agentes-ao-vivo.skill`.
- **Original:** `Future Club Projetos/3 Site e venda/gratis/agentes-ao-vivo/` (motor nosso, grátis no Future Club).
- **Falta:**
  - ligar a skill nos agentes Motion e Motion de criativos no Luna (⋯ do agente > Skills > Pasta);
  - decidir se o motor ganha a opção `data-nomes` para os gatos da Luna aparecerem como agentes.

