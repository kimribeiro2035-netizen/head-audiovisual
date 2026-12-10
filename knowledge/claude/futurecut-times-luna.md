# FutureCut · o time no app Luna (03/12/2026)

Pedido do Luiz (03/12, 02h20): o FutureCut vira o app do próprio streamer, que corta as próprias lives por comando de voz, roteiro da live e assunto. Às 05h11 ele aprovou a missão e mandou montar no Luna pelo Mac.

- **Missão:** `claude/futurecut-missao-time-completo.md`. No Mac: `~/Downloads/FutureCut Projetos/00-MISSAO.md`.
- **Formulário:** `claude/futurecut-formulario.md`.

## Videomaker do Futuro completo no FutureCut (03/12, 20h)
O Luiz pediu: "o projeto future cut precisa do agente videomaker do futuro completo lá".
- **Nome:** o agente Cut Consultor VMF passou a se chamar **Cut Videomaker do Futuro**.
- **Cargo:** o cargo "Consultor audiovisual" virou **"Videomaker do Futuro"**. O texto está em `FutureCut Projetos/skills/vmf-completo/CARGO-VMF-COMPLETO.md`.
- **Skills:** são as 37 do pacote de domínio do VMF:
  - doutrina;
  - edição e pós (7);
  - motion e 3D (8);
  - cinema com IA (11);
  - mercado (2);
  - propaganda e copy (8).
  Foram copiadas para `FutureCut Projetos/skills/vmf-completo/` e ligadas uma a uma no agente pela opção Skills > Pasta ou .zip. As que já estavam na biblioteca do workspace só foram ligadas: biblioteca-motion, copy-humanizada, motor-retencao, design-por-nicho e doutrina-vmf. Também foram ligadas a marca-futurecut e a produto-futurecut.
- **Ficaram fora:** as skills de dev (já estão com os devs), as de gestão (gerente-de-producao e gestor-luna) e a skill-creator.
- **Lição do app:**
  - o seletor de skill não aceita escolher várias pastas de uma vez;
  - "Ir para a pasta" com o caminho da skill, seguido de Adicionar, adiciona a pasta aberta;
  - lotes de 3 skills por chamada não estouram o tempo; de 5 estouram;
  - a lista de skills mostra as das outras workspaces ("de AGÊNCIA LUNA"…) desligadas, em ordem alfabética.

## O que foi montado (05h20)
- **Workspace:** "FutureCut", importado às 05h20 por Importar workspace… a partir de `~/Downloads/_fs_transferencia/futurecut/futurecut-workspace.zip`.
  - Pasta raiz: `~/Downloads/FutureCut Projetos/`.
  - Não existia projeto do FutureCut no Luna. A coluna foi conferida antes.
- **Ícone:** preto e redondo, com a tesoura menta preenchendo o círculo. O arquivo é `2 Marca e design/icone-workspace-futurecut.png` e o desenho segue o traço do Lucide (licença ISC).
- **Time:** 22 agentes e 23 cargos: o "Time FutureCut" e um cargo por função, com os textos em `02-CARGOS.md`.
  - O líder é o Cut Braço Direito.
  - Os modelos e o esforço seguem a tabela da missão.
- **Agentes por frente:**
  - **Gestão:** Cut Braço Direito, Cut Videomaker do Futuro (antigo Cut Consultor VMF), Cut Produto e Licenças, Cut Financeiro e Métricas, Cut Suporte e Comunidade.
  - **Beta:** Cut Beta e Parcerias.
  - **Dev (`1 App`):** Cut Tech Lead, Cut Dev Motor de IA, Cut Dev Vídeo, Cut Dev App e Plataforma, Cut QA.
  - **Marca e site:** Cut Designer de Marca e Site.
  - **Conteúdo:** Cut Gestor de Conteúdo, Cut Estrategista, Cut Copy, Cut Arte, Cut Motion, Cut Revisão, Cut Agendamento.
  - **Publicidade:** Cut Gestor de Publicidade, Cut Copy de criativos, Cut Motion de criativos.
- **Canais (14, com o Braço Direito em todos):** #geral, #painel-do-ceo, #reuniao, #produto-e-licencas, #dev-e-automacao, #releases, #beta-e-parcerias, #suporte, #marca-e-site, #copy, #arte-e-motion, #agendamento, #publicidade, #lancamento-e-venda.
- **Skills (12 no início):**
  - novas: marca-futurecut, copy-futurecut, produto-futurecut e dev-futurecut;
  - da casa: doutrina-vmf, copy-humanizada, design-por-nicho, layout-de-ferramentas, frontend-design, auditar-corte-e-geracao, motor-retencao e biblioteca-motion.
  - Conferido: o Braço Direito tem doutrina-vmf, marca-futurecut e produto-futurecut ligadas.
- **Canvas:** um bloco por frente, com a nota da frente e os agentes ao lado. Ficam no canvas:
  - as notas "FutureCut", "Fases" e "Fluxo entre frentes";
  - as tarefas "Só o Luiz", "Arranque (semana 1)" e "Dev · fase 1";
  - os canais, à direita.
- **Arquivos na pasta:**
  - na raiz: `00-MISSAO.md`, `00-DIAGNOSTICO.md`, `00-PAINEL-DO-CEO.md`, `02-CARGOS.md`, `decisoes.md`, `regras-aprendidas.md`, `licencas.md` e `LEIA-ME.md`;
  - filas: `1 App/correcoes.json` (CUT-01 a CUT-14), `6 Beta e comunidade/beta.json`, `4 Instagram e conteúdo/Agendamento/fila.json` (12 ideias) e `5 Publicidade/criativos/quadro.md` (9 criativos);
  - também `1 App/00-LEIA-ME-dev.md`, `6 Beta e comunidade/perfil-do-parceiro.md` e `skills/`.

## Arranque (03/12)
- Os pedidos foram enviados aos 6 líderes entre 05h22 e 05h25: Braço Direito, Tech Lead, Produto e Licenças, Beta e Parcerias, Gestor de Conteúdo e Gestor de Publicidade.
- **Braço Direito, às 05h24:**
  - criou as 2 rotinas da gestão: fechamento do dia e painel do CEO (dias úteis, 20:30) e estudo da semana (sexta, 19:00);
  - escreveu o primeiro `00-PAINEL-DO-CEO.md`, com 3 itens para o Luiz aprovar: a missão e a spec v0 (G2), o público e o nome, e o "modo VMF" separado da versão distribuída. Os 7 itens que só o Luiz resolve estão no mesmo painel.
- **Os outros líderes** começaram na hora: o Tech Lead pelo CUT-01, o Produto pela spec v1 e o `licencas.md`, o Beta pelo perfil e os candidatos, o Conteúdo pelas rotinas e o plano, a Publicidade pelo quadro.

## Relógio do Mac
- O `date` no Mac mostrou -03 (Brasília) em 03/12. **A regra antiga "Mac = Brasília menos 2 h" não vale mais.**
- O Braço Direito tinha criado as rotinas com o desconto de 2 h. Ele corrigiu e gravou a regra em `regras-aprendidas.md`: conferir a hora e o fuso com `date` antes de criar qualquer rotina.
- **Atenção:** as rotinas do Future Sound e do Future Club foram criadas com o desconto de 2 h. Se o Mac continuar em Brasília, elas rodam 2 h antes do previsto. Ainda não foram conferidas.

## Como foi gerado
- **Gerador:** `gera_fcut.py` e `fecha_zip.py` (no modelo do `gera_ws.py` do GitHub `videomaker-do-futuro`).
  - O kit foi escrito e testado na nuvem.
  - No Mac, o `fecha_zip.py` completou o zip com o `manifest.json` e o accountID do `future-club-workspace.zip`, mais a pasta da skill doutrina-vmf.
- **symbol:** ficou "waveform", que é o valor já aceito. O nome "scissors" não foi testado, e o logo cobre o ícone.
- **Lição do zip:** no Python 3.13, `ZipFile.write` de uma pasta não marca UTF-8 no nome. A pasta com acento ("conteúdo") sai duplicada e quebrada no `unzip`. Crie as entradas de pasta com `ZipInfo` e `flag_bits |= 0x800`.
- **Lição da tela:** o Luna estava em tela cheia noutro Space e os cliques em segundo plano não chegaram. Foi preciso o controle da tela.

## Pendente
1. O Luiz aprovar os 3 itens do painel do CEO.
2. A skill `futurecut-braco-direito` foi proposta. O Luiz decide se salva.
3. Subir as 4 skills novas para o `skills-videomaker-do-futuro`, quando o Luiz pedir.
4. Conferir o horário das rotinas do Future Sound e do Future Club.
5. Avisar o Cut Braço Direito que o Consultor virou o Cut Videomaker do Futuro, ou deixar o Luiz avisar no #geral.
