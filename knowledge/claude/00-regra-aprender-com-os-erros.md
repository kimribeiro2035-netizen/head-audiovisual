# Regra: aprender com os erros (Kim, 05/12/2026)
Todo erro vira uma linha aqui, com a regra que impede repetir. Leia antes de começar qualquer demanda.

| 🔴 Erro que aconteceu | 🟢 Regra para não repetir |
|---|---|
| Entreguei uma página "estática", difícil de entender | Entrega visual e interativa desde a 1ª versão: desenho antes de blocos de texto |
| Dashboard em blocos; o Kim queria ilustração | Para o Kim, primeiro ilustração (bolha, semáforo, caminho), tabela só escondida |
| Fiquei parado esperando depois de entregar | Entregou? Cartão de aprovação na hora, dizendo o que o Kim aprova |
| Pedido ao Kim escondido no meio da mensagem | Começar com "🔴 Preciso de você" + lista numerada com recomendação |
| Disse "4 cartões" e listei 5 | Contar os itens antes de enviar |
| Tentei editar skill que o Kim ainda não tinha salvo | Só propor edição de skill já salva; antes disso, pedir para salvar |
| Tentei enviar no Luna um recado pedido por outra conversa (bloqueado) | Mensagem para agente em nome de outra conversa só com pedido do Kim nesta conversa; pedir com cartão antes de digitar |
| Deixei texto digitado e não enviado no campo de um agente | Não digitar antes de ter o OK para enviar |
| No Luna, clique em segundo plano não muda o foco entre campos | Instrução longa vai na 1ª mensagem ou num arquivo da pasta, não no campo de cargo; se for preciso, pedir controle da tela |
| Segurei a janela do Luna depois de terminar | Terminou no Luna? Chamar computer_app_release (sem argumentos) e computer_release_full_control, e avisar o coordenador na hora |
| Usei a janela do Luna sem confirmar se estava livre | Pedir a vez ao coordenador antes de mexer na janela 14880 |
| Créditos acabando sem plano | Antes de parar, anotar onde parou e o próximo passo num arquivo ESTADO; retomar quando a cota renovar |
| Conselheiro recebeu docs com valores velhos (R$ 4.180 × R$ 5.662,60) | Ao passar docs a um agente, avisar a data deles e o que pode estar desatualizado |
| Levei 42 entregas antigas do escritório para a Central como pedidos novos, mas a maioria o Kim já tinha visto e respondido nos chats | Antes de criar pedido para o Kim, conferir se ele já respondeu (Central, chats e docs). O que já foi visto não volta para a fila dele; vai para o arquivo |

## 🔴 08/12 · Escolha de motores sempre com o catálogo inteiro
- Erro: a página de escolha mostrou só 4 opções por cena e depois 72 motores. Faltavam os motores que só têm vídeo no Mac (A1–A26, L1/L2/L5/L8/L9, Córtex, Perspectiva 3D, Agentes ao Vivo, Future Glass, Biblioteca de Motions) e as referências de motion aprovadas pelo Kim.
- Regra: antes de pedir ao Kim para escolher motores, juntar TODOS os motores aprovados + as referências dele (inclusive as do Mac, pela conversa que acessa o Mac), cada um com prévia e botão de escolha. Só chamar o Kim com o catálogo completo e testado.

## 🔴 09/12 · Motion executa os motores aprovados, com direção de cena antes do render
- Erro: no Criativo 01, criei um estilo de motion do zero e usei os motores aprovados só como referência. Ficou estático, sem transições, com tipografia e animação de texto erradas e sem direção de cena. O Kim reprovou: "não está profissional".
- Regra 1: o motion **executa** os motores aprovados (o código e o arquivo de cada motor, com os movimentos, as transições, a tipografia e a animação de texto deles). Nunca recriar um motor do zero.
- Regra 2: antes do render, sempre há uma **direção de cena** feita pelo diretor de motion (hoje, o agente Future Motion no Luna). Ela traz o plano por cena, a câmera, as transições, a composição e o ritmo casado com a voz. O Kim vê essa direção antes do render.
- Regra 3: o padrão é de agência de publicidade. Antes de mostrar ao Kim, confira a folha de prova contra as prévias dos motores. Se não parecer o motor, não está pronto.

## 🔴 09/12 · Nunca marcar FINALIZADO sem ler a resposta do Kim na Central
- Erro: marquei o Criativo 01 como FINALIZADO e fechei a conversa porque o Kim tinha escrito "aprovado" no chat. Ele tinha mandado uma correção pela Central.
- Regra:
  1. Antes de marcar FINALIZADO, confira a resposta do Kim na Central para aquele pedido (Aprovar ou Ajustar com nota).
  2. Um "aprovado" no chat sobre a folha de prova não vale como aprovação do vídeo final com voz.
  3. Só feche a conversa quando a Central mostrar Aprovar no material final.
