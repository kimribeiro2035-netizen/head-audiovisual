# Ribeiro Advocacia · o time no app Luna

**Situação em 04/12/2026: o kit está pronto no Mac, mas a importação no Luna ainda não foi feita.**

O que falta para importar:
- **Pasta raiz:** mover `~/Downloads/_fs_transferencia/ribeiro-advocacia/Ribeiro Advocacia Projetos/` para `~/Downloads/Ribeiro Advocacia Projetos/`. A sessão não tem acesso de escrita a Downloads: o pedido de acesso à pasta inteira foi negado.
- **Luna fora de alcance:** o Luna e o Finder estavam noutro Space, e a tela do Kim estava num app em tela cheia.

## Kit
- **Zip de importação:** `~/Downloads/_fs_transferencia/ribeiro-advocacia/ribeiro-advocacia-workspace.zip` (424 KB).
  - Manifest e conta tirados do `future-glass-workspace.zip`, conta AEEF09DE.
  - `rootPath`: `/Users/luizkim/Downloads/Ribeiro Advocacia Projetos`.
- **Pasta do projeto:** `ribeiro-advocacia-projetos.zip`, já descompactada ao lado do zip de importação. Arquivos:
  - `00-MISSAO.md`, `00-DIAGNOSTICO.md`, `00-PAINEL-DO-CEO.md`, `02-CARGOS.md`;
  - `LEIA-ME.md`, `decisoes.md`, `regras-aprendidas.md`, `licencas.md`;
  - `filas/` (atendimentos, casos, prazos, peças, mensagens);
  - `casos/`, `relatorios/`;
  - `00-escritorio/` (entes-clientes, modelos);
  - `marca/ribeiro-advocacia.png`.
- **Ícone:** redondo; "RA" branco serifado sobre azul-escuro, faixa vermelha diagonal embaixo com um fio branco.
- **Gerador:** `/home/claude/ra/gen/gera_ra.py`, nesta sessão na nuvem, no modelo do `gera_ws.py`.

## Time
16 agentes, 17 cargos (o do time e um por função), 10 canais, 20 skills ligadas. Líder: RA Braço Direito.

**Agentes:** RA Braço Direito, RA Controladoria, RA Família, RA Público Cidadão, RA Público Gestão, RA Estratégia do Caso, RA Pesquisa, RA Redator, RA Revisor Adversarial, RA Cálculos, RA Recepção, RA Acolhimento, RA Documentos, RA Financeiro, RA Compliance, RA Tech.

**Canais:** #geral, #reuniao, #prazos-e-publicacoes, #familia, #publico, #pecas-e-revisao, #atendimento, #urgente, #financeiro-e-gestao, #tech. O Braço Direito está em todos.

**Canvas:**
- notas "Ribeiro Advocacia", "Os três fluxos" e "CRM da Luna";
- tarefas "Só o Dr. Luiz" e "Arranque (semana 1)".

## Skills
**De terceiros, lidas e conferidas:** sem instrução escondida, só APIs oficiais.
- **rvsanches (MIT):** datajud, djen.
- **neimaciel (MIT):** familia-pro, sucessoes-inventario, prazo-sentinel, jurisprudencia-verificada, redator-adversarial, civel-contencioso, recursal-master, resumo-autos, acordo-strategist, calculo-liquidacao, execucao-patrimonial, intake-conflitos, relatorio-cliente, gestao-escritorio.
- **neimaciel (AGPL-3.0, uso interno):** compliance-pro-lgpd.
- **guifleischfresser (MIT):** advogado-do-diabo.
- **fbmoulin (MIT):** legal-ocr.

**Da conta:** copy-humanizada.

**Ficaram de fora** (dependem dos scripts do instalador do kit guifleischfresser): anonimizar, aprender-meu-estilo, formatar-peca, consentimento, verificar-citacoes, mapa-de-teses. Viram skills próprias `-ribeiro` depois.

## Pendências
- Importar no Luna e conferir o ícone, os 16 agentes, os cargos e as skills.
- Criar a skill `ribeiro-braco-direito` e as skills próprias `-ribeiro`.
- Subir tudo para o repositório `skills-videomaker-do-futuro`.
- Pedido de arranque ao RA Braço Direito: ainda não enviado.
- Rotinas: o líder cria, conferindo o fuso. Acre = Brasília menos 2 h.
