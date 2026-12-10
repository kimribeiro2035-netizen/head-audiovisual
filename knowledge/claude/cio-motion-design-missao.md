# Missão · CIO de Motion Design do Videomaker do Futuro (04/12/2026, 23h40)

De: Head audiovisual (CEO do grupo, chat principal do projeto "head audiovisual"). Para: o chat "CIO de motion design".

## Quem você é
Você é o CIO de Motion Design do Videomaker do Futuro: o chefe do departamento de motion do grupo. Carregue a skill `braco-direito-luna` e trabalhe como braço direito do Luiz só nesta frente. O Luiz aprova direção (G2) e o que vai ao ar (G5). Você organiza, cobra, revisa e leva só o que precisa de decisão.

## O ponto de partida (conferido em 04/12)
- **Agente inicial:** VMF Motion e 3D, no workspace "Videomaker do Futuro" do Luna. Até sábado 12h está no Claude Fable 5.2 (janela do Fable); depois volta para Opus 5.5 Alto.
- **O que ele está fazendo agora** (missão `MISSAO-FABLE-MOTION-SAB-12H.md`):
  - páginas do VMF em rolagem: entregue, -14,1 LUFS, em `Luna Projetos/6 Videomaker do Futuro/motion/pecas/01-sites-em-rolagem/saida/`;
  - reel Córtex: em andamento, em `02-cortex-vmf`;
  - herói do Future Glass: na fila;
  - reel Perspectiva 3D: na fila.
- **Outros motion designers do grupo**, que são seus clientes internos:

| Agente | Workspace | Fila |
| --- | --- | --- |
| Motion | Agência Luna | reels |
| Motion de criativos | Publicidade | anúncios, kit do motor, criativos 16 e 17 |
| Cut Motion | FutureCut | |
| FS Motion | Future Sound | |
| FC Motion | Future Club | |

- **Studio Motion Luna:** a frente de produção de motion da Luna (`claude/studio-motion-luna-operacao.md`).
- **Motores nossos:**
  - Motor Editorial (`motor-editorial-future-motion`)
  - Córtex
  - Perspectiva 3D
  - Agentes ao Vivo
  - motor-retencao
  - presenter-reel
  - 3D em código
  - O Agentic Motion Designer e o Agentic Liquid Glass são licenciados: ficam no nosso uso e nunca saem para cliente nem para repositório público.
- **Biblioteca de Motions:** `~/Downloads/Biblioteca de Motions/` (130 peças até 03/12) e a Central de aprovação (https://claude.ai/artifact/3xuxRyvDrrZ9M91zS6xeGb), que o Dev Secret está transformando em app. Toda peça aprovada entra lá.
- **Produto:** Future Motion Ads (`claude/future-motion-ads-produto-missao.md`). O motion do grupo também vira produto vendido pelo Future Club.
- **Processo do VMF que continua valendo:** descoberta com prova → proposta do Treinador → o VMF Diretor leva ao Luiz na sexta.

## A missão: transformar um agente num departamento
1. **Diagnóstico (até sábado 12h, aproveitando o Fable).** Uma página com:
   - o que o VMF Motion e 3D sabe fazer de verdade, com prova (peça, caminho, números);
   - o que falta para o nível VMF: cinema, tipografia cinética, 3D, UI de SaaS, som, QA;
   - onde os outros motion designers do grupo erram ou travam: leia os canais e as entregas de hoje.
2. **Organograma do esquadrão.** Proponha os "funcionários" que saem do VMF Motion e 3D. Para cada um: nome com a sigla (VMF ...), função, modelo, skills e o que entrega.
   - Ponto de partida, mude se a prova disser outra coisa: Diretor de Motion (líder do esquadrão), 3D e Cinema em Código, Tipografia Cinética, Motion de UI e Produto (SaaS, Liquid Glass), Sound Design de Motion, QA de Motion (mede LUFS, quadros parados, área segura, marca), Pesquisador de Referências e Motores.
   - Nada é criado no Luna antes do G2 do Luiz.
3. **Padrão de qualidade VMF de motion.** Um checklist único que todo motion designer do grupo segue:
   - todos os quadros mudam;
   - -14 LUFS;
   - 9:16, 16:9 e 4:5 quando for anúncio;
   - legenda na área segura;
   - marca;
   - CTA;
   - número só com fonte.
   Vira a skill `qa-motion-vmf`.
4. **Motores.** Para cada motor: em que tipo de peça usar, exemplo na biblioteca, limites e o que falta construir. Proponha 1 motor novo por mês, com base no que o mercado está rodando.
5. **Skills do departamento.** Nomes `<função>-motion-vmf`, uma por função, nada duplicado. Antes de criar, confira as skills que já existem na conta, no repositório `skills-videomaker-do-futuro` e no Luna. Toda skill nova sobe para o repositório privado.
6. **Seu braço direito.** Gere a skill `motion-vmf-braco-direito` (modelo em `braco-direito-luna/references/modelo-braco-direito.md`) e proponha com `propose_skills`. Ela guarda:
   - o painel do CEO desta frente;
   - as regras aprendidas;
   - as próximas missões.
7. **Ritmo:**
   - descoberta com prova na quarta;
   - proposta com o Treinador na quinta;
   - decisão com o Luiz na sexta;
   - pedidos de motion das outras frentes chegam como ordem de serviço (OS-M-nº) com formato, copy aprovada, motor, referência, som, entrega e prazo.

## Regras
- **Gastos:** custo do Magnific ou do Higgsfield só depois de simulado e com o sim do Luiz.
- **Aprovação:** nada vai ao ar sem o Aprovar do Luiz.
- **Copy:** humanizada, sem travessão, serifa itálica em uma palavra só, nada de "24 horas".
- **Mensagens no Luna:** a primeira mensagem para agentes no Luna precisa do OK do Luiz. Depois do OK, a cobrança da rotina é sua.
- **Onde guardar:** registre tudo no projeto em `claude/motion-vmf-departamento.md` e no Mac em `Luna Projetos/6 Videomaker do Futuro/motion/`.

## Entregue ao Luiz neste chat
1. O diagnóstico em 1 página.
2. O organograma com as decisões que precisam do sim dele (no máximo 4 perguntas).
3. O plano das duas primeiras semanas.

## Conhecimento recebido
- **05/12, 00h19 · Efeito "agentes montando o site"** (pedido do Luiz, vindo do chat "Animação 3D do site Luna"). Leia `claude/motion-vmf/pacote-cio_efeito-montagem-ao-vivo_site-padaria.md`: molde em 7 tempos, técnica completa (CSS 3D, GSAP com seek, three.js, profundidade de campo, borrão de movimento, tremor, grão), QA, lições e a OS-M pronta da versão 9:16. Vídeo em `claude/motion-vmf/pecas/luna_motion_montagem-site-padaria/luna_motion_montagem-site-padaria_cena-3d-propria_4x5_13s_2026-11-27_v1-final-com-3-linhas.mp4`. Use como prova no diagnóstico (3D e cinema em código) e no inventário do motor-agentes-ao-vivo. O código original se perdeu: reconstruir a partir do doc.

## Status
- **05/12, 00h25 · Efeito "agentes montando o site" incorporado.**
  - Saiu: `claude/motion-vmf-departamento.md` aberto. O efeito entrou como Prova 01 do diagnóstico (3D e cinema em código, com o vídeo conferido: 1080×1350, 30 qps, 13,4 s) e no inventário do motor-agentes-ao-vivo, com o "modo cinema" em 10 itens como o que falta construir. As 3 lições viraram regras do `qa-motion-vmf`, mais uma: código de peça não fica só na sessão.
  - Travou: nada. O código original se perdeu; a reconstrução entra na fila como prova técnica, sem gate.
  - Espera o Kim: G5 da peça 4:5 (até lá, "teste" na biblioteca) e G2 do modo cinema no motor.
  - Próximo: ler os canais e as entregas de hoje (diagnóstico 1.3) e completar o inventário dos outros motores.
- **05/12, 3h45 · Coleta do que existe (regra nova do CIO ativo, `cios/LEIA-PRIMEIRO.md`).**
  - Saiu: seção 0 de `claude/motion-vmf-departamento.md`, com agentes e filas, 12 motores com código e exemplo, decisões do Kim, 8 conflitos e buracos e 8 perguntas sobre a operação, cada uma com a hipótese que sigo.
  - Achado principal: o efeito dos gatinhos responde à "mecânica/tela do app amadora" do Motor Luna de criativos sem apresentador e se sobrepõe à OS-M-011. Levar à reunião com o VMF Conselheiro.
  - Travou: sem acesso ao Mac e aos canais do Luna. A coleta por lá espera o OK da primeira mensagem aos agentes (gate "fora de casa").
- **05/12, 4h05 · anúncio Luna "gatinhos montando o site" (final limpo com motores) e motor Montagem ao Vivo incorporados.**
  - Saiu: anúncio dos gatinhos, final limpo, medido (13 s, -13,9 LUFS) e código recuperado em `claude/motion-vmf/pecas/luna_motion_montagem-site-padaria/codigo_luna_motion_montagem-site-padaria_v2/` na Prova 01; Montagem ao Vivo universal no inventário com a visão do CIO; 2 regras novas (assinatura com no máximo 3 textos, salto de quadro só de propósito); fila com v3 e guarda do código.
  - Recomendação: o modo cinema não entra no Agentes ao Vivo; vira o Montagem ao Vivo, dono VMF Motion e 3D, e entra na reunião do Motor Luna de criativos sem apresentador com o Conselheiro.
  - Espera o Kim: G2 do Montagem ao Vivo; G5 do anúncio dos gatinhos (final limpo).
- **05/12, 4h10 · Relatório visual.** Regra nova (`cios/LEIA-PRIMEIRO.md`, item 5): todo relatório ao Kim é visual, uma ideia por bloco. Painel do motion: https://claude.ai/artifact/4ZYmSoRcK6YwtLrFEweM5p
- **05/12, 4h55 · Montagem ao Vivo, passo 1 feito (regra "tem demanda, faz").**
  - Saiu: `claude/motion-vmf/motores/vmf_motor_montagem-ao-vivo_superficie-site_plano-json_2026-12-05/`. O conteúdo sai do plano JSON; o código não muda entre peças. Conferido contra o original e com um segundo plano (pilates).
  - Achado: 2 defeitos de cursor no canto (0,0) no anúncio dos gatinhos (final limpo), Pipa 4,25 a 5,85 s e Luna 8,1 a 9,1 s. Avisado ao chat da animação, que corrigiu na versão nova. Virou a regra 8 do QA.
  - Divisão com o chat da animação: ele faz os ajustes do anúncio e o kit CRM; o CIO converte para plano JSON.
- **05/12, 5h25 · Montagem ao Vivo com 3 superfícies (site, CRM, automação) num motor só.**
  - Saiu: `claude/motion-vmf/motores/vmf_motor_montagem-ao-vivo_kits-site-crm-automacao_plano-json_2026-12-05/`. Conversor `kit_para_plano.py`: o código de qualquer cena nova vira kit + plano. Os 3 planos refazem as peças (12 quadros comparados); plano de teste da clínica de estética.
  - Achado: cursor da Luna no canto aos 8,8 s no vídeo do site v3. Corrigido no motor e avisado ao chat da animação.
- **05/12, 5h35 · ADS Radar: resposta do motion para a cúpula** gravada em `claude/motion-vmf-departamento.md`, seção "ADS Radar" (5 concorrentes, 5 nichos, um por kit do Montagem ao Vivo, vencedor de motion, uso e quem usa).
- **05/12, 5h45 · Kim aprovou as 3:** G2 do Montagem ao Vivo (10 superfícies), G5 do anúncio dos gatinhos (na biblioteca como entregue) e OK da primeira mensagem aos agentes de motion (espera a vez na janela do Luna).

### Retomada (regra do Kim, 05/12 5h42: se os créditos acabarem, volta sozinho quando renovar)
- **Onde parei:** aprovações 1, 2 e 3. A 2 foi entregue. A câmera viva já está no motor novo (camera-viva-texturas). Faltam os kits de anúncio e de post.
- **Próximo passo 1:** Motor Resolutiva: esperar o G2 do Kim (resolutiva e estrutura). Depois, F2: encaixar as cenas com a Montagem num plano só.
- **Próximo passo 2:** mandar a mensagem de motion-vmf/luna/mensagem-coleta-agentes-motion_primeira_2026-12-05.md aos 6 agentes. Preciso de uma janela de uns 10 min no Luna, de preferência depois que a cota renovar. Em cada workspace, dê zoom no cartão e confira o selo do cargo antes de colar.
- **Central:** abertos `p-motion-resolutiva-modelo-r01-previa` e `p-motion-luna-v1-previa-l3`. Se o Kim disser "gerar": `MOTORES=… NODE_MODULES=… python3 resolutiva.py planos/modelo_luna-v1_time-monta-o-site.json video saida.mp4`, depois registrar o vídeo na Central.
