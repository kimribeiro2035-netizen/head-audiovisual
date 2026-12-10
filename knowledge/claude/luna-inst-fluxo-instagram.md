# Luna · fluxo do Instagram no app Luna (atualizado 01/12/2026, 18h06)

## Modelo atual: ciclo mensal (pedido do Luiz, 17h42)
Ritmo: 3 posts/dia (Brasília): 12h estático, 15h carrossel, 18h estático + Reels do mês + stories.
1. PLANEJAR (dias 20–25 do mês anterior): Luna Gestora monta os 30 dias (tema, formato, título, grade do feed ímpar escuro/par claro).
2. PRODUZIR: Copy (textos e legendas), Arte (estáticos, carrosséis, capas de Reels), Motion (roteiro + capa de Reel).
3. REVISAR: Revisão confere marca e copy.
4. APROVAR (Luiz + Vídeo do Futuro): card "Sala de aprovação" (antes "Painel de posts"/"Painel do ciclo"), aprovar/reprovar por peça com motivo obrigatório.
5. CALENDÁRIO E PUBLICAÇÃO: só o aprovado, na ordem da grade; Agendamento publica 12h/15h/18h pelo navegador do workspace.
REELS: após aprovação, gravação do mês inteiro em lote (data combinada com o Luiz), edição no Motion, entra na data planejada.
AJUSTES E EXTRAS: o Luiz fala só com a Luna Gestora (texto ou áudio pelo microfone do chat dela); ela distribui, Revisão confere, volta à sala como versão nova e é reencaixado sem quebrar a grade. Cada reprovação vira regra em ciclos/aprendizados-arte.md e aprendizados-copy.md.

Dezembro = Ciclo 1 (em andamento). Pedido do Luiz: +4 posts no feed e troca de alguns já feitos; a Gestora vai listar no #geral o que está pronto/aprovado e sugerir 4 extras antes de mudar qualquer coisa.

## Sala de aprovação: regra de tamanho (pedido do Luiz, 18h02)
Cada aba tem que aparecer INTEIRA no card, sem rolagem e sem o Luiz aumentar nada. O card de navegador do canvas tem tamanho máximo (~1790 × 1300 unidades; já está no máximo). Por isso a página é que se ajusta: palco fixo (~1780 × 1220) escalado com transform: scale (contain), 100vh, overflow hidden, abas fixas no topo. Plano do mês = calendário 7 colunas com as 3 peças/dia; Grade do feed = mês inteiro (blocos semanais 3×7 lado a lado); Produção = colunas de status; Para aprovar = grade que cabe na tela, Aprovar/Reprovar sempre visíveis, clique abre a peça em tamanho real por cima. Texto mínimo 16px após a escala. Pedido enviado no #dev às 18h05 (Dev + Gestora).

## Time (workspace INST)
Luna Gestora (líder, única conversa do Luiz) · Copy · Arte · Motion · Revisão · Agendamento · **Dev** (novo, 01/12 17h55: cargo "Dev" + "Time Instagram Luna"; constrói a sala de aprovação, painéis e servidor local 127.0.0.1:8790; recebe pedidos só da Gestora).
Cargo Arte ganhou bloco "Aprendizados (obrigatório)": ler ciclos/aprendizados-arte.md antes de cada peça e registrar a regra tirada de cada reprovação.
Canais: #geral, #calendario, #copy, #arte-design, #motion-reels, #agendamento, #relatorios, **#dev** (Gestora + Dev).

## Pedidos feitos à Luna Gestora (17h46 e 17h57)
- Converter a fila de 14 dias em "Ciclo de dezembro"; pastas ciclos/2026-12 e ciclos/2027-01; status novos na fila (planejado, em produção, para revisar, para aprovar, ajuste pedido, aprovado, no calendário, publicado; Reels: capa pronta, aguardando gravação, gravado, editado).
- Painel com abas: Plano do mês, Grade do feed, Produção, Para aprovar, Reels, Ajustes e extras.
- Via Dev: Sala de aprovação (Aprovar / Reprovar com motivo obrigatório, comentário, áudio na página se o navegador permitir; grava em fila.json e ciclos/AAAA-MM/aprovacoes.log; filtros; histórico de versões). Às 18h01 a Gestora já tinha passado o pedido ao Dev e criado a rotina que confere o log.
- Trocar a rotina diária "Produção dos posts de amanhã" pela mensal "Planejamento do mês seguinte" (dia 20, 07:00 Mac); manter pausadas as 4 rotinas antigas dela.
- Criar aprendizados-arte.md e aprendizados-copy.md e pôr a leitura no cargo da Copy.

## Rotinas (relógio do Mac UTC-5 = Brasília −2h)
Planejamento do mês seguinte (dia 20, 07:00) · Checagem da fila 09:00 · Publicar 10:00 / 13:00 / 16:00 (= 12h/15h/18h Brasília) · Relatório semanal seg 08:00 · Conferência das aprovações de hora em hora.

## Canvas (arrumado 01/12, 17h50–18h05)
- Topo: notas de referência (Contexto, Tarefas, PDF, imagem, Público digital), nota grande "Fluxo do Instagram" reescrita com o ciclo mensal, nota "Calendário de dezembro" (antiga, a Gestora vai substituir).
- Títulos grandes de fase: 1 · PLANEJAR (Gestora) → 2 · PRODUZIR (Copy, Arte) → 3 · REVISAR (Revisão) → 4 · APROVAR (Luiz + VMF) (card "Sala de aprovação", tamanho máximo) → 5 · PUBLICAR (Agendamento → card Instagram @luna.agentes, à direita). Setas entre todos.
- REELS: texto explicativo + card Motion. SISTEMAS · Dev + #dev. AJUSTES E EXTRAS: título + explicação logo abaixo da sala.
- Esquerda: CANAIS DO TIME (coluna com os 7 canais) e um card Browser vazio (localhost:3000).
- Embaixo: REPOSITÓRIO DE MARCA E ARQUIVOS (card Repositório de marca grande + LEIA-ME + fila.json).
- Nota pequena duplicada "Fluxo do Instagram da Luna" continua solta à esquerda (pode apagar).

## Como mexer no canvas por computer use (o que funcionou)
- Precisa de controle de tela cheia; em segundo plano o arrasto não pega.
- Mover card: clicar no cabeçalho (fora dos selos) para selecionar e arrastar do mesmo ponto. Cabeçalhos colados no topo da janela (y < 65) não pegam: role o canvas antes.
- Redimensionar card de navegador: arrastar o canto inferior direito com o card selecionado. Há tamanho máximo (~1790 × 1300); passado isso o arrasto não faz nada.
- O ícone no canto superior direito do card de navegador abre o menu dele: Renomear, Conexões, Agrupar em abas com outros cards, Duplicar layout, Excluir.
- Cards de navegador são webviews: ficam por cima de menus e às vezes aparecem fora do lugar durante a rolagem. Rolar com o mouse em cima deles rola a página, não o canvas.
- Texto grande: ferramenta T + ARRASTAR uma caixa larga (clicar cria caixa estreita que quebra a linha) → digitar → Escape → A+ na barra (≈ caixa.x+295, caixa.y−29); 8 cliques = 86 pt, 6 = 62, 4 = 44.
- Dois espaços seguidos viram ". " (substituição do macOS): use um espaço só.
- Nota: selecionar → Editar nota (canto inferior esquerdo) → clicar no texto → cmd+a → colar → Ver nota.
- Seta/texto: clicar seleciona; a lixeira na barra apaga.
- Novo agente: botão de agente na barra de baixo; renomear pelo ⋯ do card; cargos pelo ⋯ > Cargos (o check atribui) ou Gerenciar cargos (chips "Quem tem" atribuem).
- Novo canal: modo Chat > Canais + > nome > desmarcar quem não entra > Criar.
