---
name: layout-de-ferramentas
description: "Usar ao projetar ou revisar a interface de uma ferramenta, painel ou aplicativo — para que o layout fique minimalista, dinâmico e funcional, com verificação antes de entregar."
---

# Layout de ferramentas e aplicativos

Ferramenta não é documento. Documento informa; ferramenta **decide**. Todo julgamento de layout aqui sai dessa diferença.

## O teste de uma tela

Antes de desenhar qualquer coisa, responda: *a pessoa abre esta tela para descobrir o quê, e o que ela faz em seguida?* Se a resposta for "para ver os números", a tela ainda não está pronta. Uma tela pronta responde a uma pergunta e aponta uma ação.

Sintoma de tela imatura: todos os blocos com o mesmo peso visual. Quando tudo é cartão com a mesma borda, o mesmo raio e a mesma sombra, a hierarquia some e o leitor precisa procurar o que importa. Borda, preenchimento, raio e sombra são orçamento — gaste no bloco que carrega a decisão e deixe o resto leve.

## Todo número carrega o seu veredito

Número solto obriga quem lê a saber a régua de cabeça. Cada valor exibido precisa de três acompanhantes, e a falta de qualquer um deles é uma lacuna a resolver, não um detalhe:

- **comparação** — período anterior, média, meta
- **régua** — a faixa que separa bom de ruim
- **estado** — verde, amarelo, vermelho, ou *sem veredito*

**"Sem veredito" é um estado legítimo e obrigatório.** Quando não há volume, rastreamento ou histórico suficiente, a tela diz isso em vez de exibir um número que parece confiável. Inventar precisão é pior que admitir ignorância.

Quando não existe meta definida para uma métrica, mostre "sem meta definida" em cinza. Isso transforma a lacuna em tarefa visível em vez de escondê-la.

## Construa a partir de um objeto de dados

Nunca escreva números no meio do HTML. Defina um objeto com os dados brutos e derive tudo em funções de render. Isso dá três coisas de graça: a tela inteira atualiza trocando o objeto, os números derivados nunca divergem entre blocos, e fica óbvio o que é medido e o que é calculado.

Mantenha uma cópia embutida dos dados para a página renderizar sozinha, e só então ligue a fonte externa por cima. Tela que abre vazia esperando carregamento não mostra nada — e é o primeiro quadro que o usuário e qualquer prévia capturam.

## Componentes: as regras que evitam retrabalho

**Cartão de indicador.** Rótulo pequeno, valor grande em fonte monoespaçada com `font-variant-numeric: tabular-nums`, contexto em uma linha, selo de estado. Um componente só, usado em toda a ferramenta. Se existirem três variantes parecidas, elas vão divergir.

**Barra comparativa.** Rótulo, trilho, valor. Em tela estreita, rótulo e valor na mesma linha e a barra ocupando a largura inteira embaixo — nunca os três empilhados em três linhas, que é o arranjo que parece quebrado.

**Tabela.** É onde o trabalho acontece. Colunas ordenáveis, números alinhados à direita com tabular-nums, linha de total destacada, e semáforo na própria célula. Cartão serve para resumo; varredura pede tabela.

**Grade de itens visuais.** Quando o item tem imagem — anúncio, produto, peça —, a imagem é o item. Grade de cartões clicáveis abrindo um modal com os detalhes bate qualquer tabela de texto. Se o usuário pede para "ver" algo, ele quer olhar, não ler uma linha.

**Modal de detalhe.** Mídia de um lado, fatos do outro em faixa compacta, texto integral em bloco com rolagem própria, ações no rodapé. Fecha por Esc, por clique no fundo e por botão.

**Não transforme tudo em cartão.** Linhas de lista, faixas e blocos embutidos existem e pesam menos.

## Estados que ensinam

Tela vazia não fica em branco: ela explica o que falta e como preencher, em uma frase e um passo. O melhor estado vazio de um sistema costuma ser o da configuração inicial — garanta que ele seja o primeiro que alguém novo encontra.

Mostrar dado de exemplo sem marcação clara é o pior erro possível: a pessoa toma decisão em cima de ficção. Se houver modo de demonstração, todo bloco dele carrega selo de exemplo, e nenhum selo verde de sucesso pode aparecer sem conexão real.

## Armadilhas que realmente acontecem

Estas custam horas e passam despercebidas na leitura do código:

- **`<span>` com largura ou altura não renderiza.** Elemento de linha ignora `width` e `height`. Barra de progresso, preenchimento e medidor precisam de `display: block`. O sintoma é a barra sumir e sobrar só o trilho vazio.
- **Componente que copia as declarações de outro em vez de reusar a classe** dessincroniza em silêncio na primeira mudança.
- **Mais de dois raios de borda em superfícies do mesmo tipo** faz a interface parecer montada por pessoas diferentes.
- **Estilo embutido sem classe** não responde a tema claro e escuro.
- **Grade que empilha em coluna única** costuma quebrar o alinhamento entre rótulo e valor; trate a tela estreita explicitamente, não por acidente.
- **Medir elemento dentro de container oculto devolve zero.** Ao testar, torne a aba visível antes de medir.

## Verificação antes de entregar

Não entregue layout sem abrir. Carregue a página num navegador sem interface e confira, em duas larguras (uma larga e uma perto de 400 px):

1. Nenhum erro de página no console
2. Cada componente-chave existe e tem **largura e altura maiores que zero** — é isso que pega barra invisível e imagem quebrada
3. Imagens com `naturalWidth` maior que zero
4. Navegação: cada aba mostra a sua seção e esconde as outras
5. Modal abre, mostra o conteúdo certo e fecha por Esc
6. Nenhuma rolagem horizontal na página

Medir vale mais que olhar: uma barra com zero pixel parece um trilho vazio e passa batido numa leitura rápida.

## Escrita dentro da interface

Nomes pelo que a pessoa reconhece, não pelo que o sistema é. Botão diz exatamente o que acontece, e a confirmação repete o mesmo verbo. Um verbo por operação — "Atualizar", "Coletar" e "Sincronizar" convivendo para a mesma ação é dúvida garantida. Erro explica o que houve e o que fazer.