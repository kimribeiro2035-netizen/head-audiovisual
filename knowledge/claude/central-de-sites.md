# Central de Sites (VMF) · controle de clientes e sites vendidos

Criado em 10/11/2026 a pedido do Eduardo. A planilha foi recusada ("a gente é do futuro"). A primeira versão, em vidro escuro com limão, foi trocada no mesmo dia pelo **padrão do Genius** (painel da Private), porque a ideia é **implementar isso dentro do Genius depois**. Em 11/11 a interface ganhou quadro, histórico e cadastro mais rápido.

- **Página:** https://claude.ai/artifact/UAqL7jTTWHznLMVhCJHMsP (privada do Eduardo até ele compartilhar)
- **Visual:** cópia fiel da casca do Genius: sidebar de 248 px com a marca Genius, busca no topo (atalho /), cartões #fbfbfb sobre #f1f1f2, tudo em pílula, Geist / Geist Mono / Inter Tight, tema claro e escuro, menu recolhível. Mesmos nomes de classe do Genius (`.card`, `.stats`, `.hero`, `.pills`, `.chip`, `.row`, `.kanban`/`.col`/`.kcard`, `.tl`, `.drawer`, `.toast`, `title(nome, sub, desc, direita)`), para colar como módulo.
- **Dados:** banco do próprio artifact, coleção `sites` (um documento por site vendido) e `config/geral` (`metaMensal`). Quem tiver acesso de edição (Contribuidor ou mais) cadastra e altera.

## Telas (grupo "Vendas de sites" no menu)
- **Painel:** período (este mês, 3 meses, ano, tudo); valor vendido no centro com contagem animada e comparação ao período anterior; faixa recebido / a receber / atrasado do período; meta do mês com quanto falta, dias restantes e marcador de ritmo; números gerais (a receber, recebido com barra, sites no ar, ticket médio com comparação); vendas por mês com dica ao passar o mouse; "Precisam de você"; vendedores com posição; hospedagens; andamento por status (abre o quadro).
- **Sites e clientes:** modo **Lista** (tabela com filtros, ordenação e total; no celular vira lista de linhas) ou **Quadro** (colunas por status; arrastar o cartão muda o status, com Desfazer).
- **Ficha (gaveta):** status em um toque; caixa de pagamento com barra, registrar valor ou "recebi tudo"; **histórico** (venda, pagamentos registrados, site no ar, vencimento); copiar link, WhatsApp, e-mail e documento; "Cobrar no WhatsApp" com mensagem pronta; excluir com **Desfazer**.
- **Cadastro:** forma de pagamento, status e tipo em pílulas; WhatsApp com máscara; valores formatados ao sair do campo; atalho N abre um novo cadastro.
- **Cobranças:** quem deve, do atrasado para o que vence depois, com % pago. O menu mostra um número vermelho com os atrasados.
- **Vendedores:** tabela por vendedor com barra de participação; clicar filtra os sites dele.

## Campos de cada site
cliente, empresa, whatsapp, email, documento, cidade · valor, recebido, vencimento, forma, vendedor, dataVenda · tipo, status (producao, aguardando, no_ar, pausado, cancelado), hospedagem, link, dominio, dataPublicacao · obs · pagamentos (lista de {v, em}, gravada pelo botão Registrar) · criadoEm, atualizadoEm.

## Regras de cálculo
- Pagamento é calculado, não escolhido: pago (recebido ≥ valor), atrasado (saldo e vencimento passado), parcial, pendente.
- Site cancelado sai do faturamento e do "a receber".
- Marcar "No ar" sem data põe a data de hoje. Domínio sai sozinho do link.
- "Parado": em produção ou aguardando cliente há mais de 20 dias desde a venda.

## Pendente
- 4 cadastros de exemplo (`sites/exemplo-1` a `-4`, `exemplo: true`) até o Eduardo apertar "Apagar exemplos".
- A planilha anterior ("Controle de Clientes e Sites", tipo Sheets) continua existindo; apagar só com o OK dele.
- Para levar ao Genius: entrar como grupo "Vendas de sites" no `ROUTES` do Genius, com as views `painel`, `sites`, `cobrancas`, `vendedores`.
