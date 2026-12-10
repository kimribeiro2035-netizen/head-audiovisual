---
tags: [cliente/gox, ferramenta, franquias, comercial, frota]
criado: 2026-10-06
atualizado: 2026-10-06
---

# GOX · Biblioteca da Frota (apresentação do comercial)

Página para o comercial apresentar a frota a possíveis franqueados: quais carros estão assinados e disponíveis, o giro, a receita em assinaturas e quanto cada aporte rende e compra, de R$ 30 mil a R$ 1 milhão. Pedida pelo Eduardo em 06/10/2026, no layout da proposta ([[gox-propostas-ferramenta]]).

- **Página no Claude:** https://claude.ai/artifact/6B3nHwWYkVKPzPPZT95g3Z (título "Biblioteca da Frota GOX", publicada em 06/10/2026). Para alterar de outra conversa, ler a página pelo link e publicar no mesmo link.
- O código-fonte completo é a própria página publicada (um HTML só: estilo em `#gx-css`, script em `#gx-js`, logo em `#assets`).

## Decisões do Eduardo (06/10)
- Os dados dos carros são cadastrados pela equipe na própria página. Nada de carro fictício.
- Assinado e locado são a mesma coisa. Estados: Assinado (com cliente), Disponível e "Status a confirmar" (carro ainda sem status).
- Retorno do franqueado: taxa única ao mês sobre o aporte. O carro entra como ilustração do que o valor compra.

## O que a página tem
- **Abertura:** título, contagem da frota e o "quadro de chaves" (chave cheia = com cliente; vazada = disponível; tracejada = a confirmar), com a ocupação de agora.
- **Frota:** três indicadores (ocupação agora, giro em 12 meses, receita em assinaturas), filtro por status e um cartão por carro: foto, marca, modelo, ano, cor, valor do carro, assinatura por mês, giro (meses com cliente nos últimos 12) e dias disponível até assinar.
- **Simulação:** aporte de R$ 30 mil a R$ 1 milhão (régua e atalhos de 30, 70, 120, 300, 500 mil e 1 milhão, as faixas dos criativos CRT), retorno por mês e em 12 meses, valor em carro, lista dos carros da frota que o aporte compra (inteiros primeiro) e a tabela com o mesmo cálculo em cada faixa.
- **Modo de edição (botão Editar, só para quem pode alterar):** cadastrar, editar e excluir carro, enviar foto (reduzida para 960 px), trocar as regras da simulação e **Exportar apresentação** (gera `Frota_GOX_<data>.html` com os dados do momento, para abrir sem conta no Claude).
- Luz acesa e apagada, 1440 px e 400 px.

## Regras da simulação (editáveis na página, em `config/geral`)
| Regra | Padrão | Origem |
|---|---|---|
| Taxa ao mês | 2,3595% (R$ 707,85 sobre R$ 30 mil) | proposta Scale de R$ 30 mil |
| R$ 30 mil compram em carro | R$ 43.000 | proposta Scale (10% de um carro de R$ 430 mil) |
| Carro de referência | R$ 430.000 | propostas Scale |
| Faixa GOX na régua | 2,2% a 3,7% ao mês | site (fixa no código) |

Conta: retorno por mês = aporte × taxa; em carro = aporte × 43.000 ÷ 30.000. Conferido: R$ 30 mil → R$ 707,85 e R$ 43.000; R$ 300 mil → R$ 7.078,50 e R$ 430.000; R$ 500 mil → R$ 11.797,50 e R$ 716.666,67; R$ 1 milhão → R$ 23.595,00 e R$ 1.433.333,33.

## Dados (banco da página)
- `carros/<id>`: marca, modelo, ano, cor, status (`assinado`, `disponivel` ou vazio), valor, assinatura, meses12, dias, obs, atualizado.
- `fotos/<id>`: `src` (JPEG em data URL, até cerca de 170 KB). `config/geral`: taxa, por30, ref.
- Quem altera: dono e quem tem acesso de Contribuidor ou Editor. Quem só visualiza lê e não escreve. Sem conta no Claude a frota não abre; para esses casos existe o arquivo exportado.
- Capacidades da página: `db`, `user`, `downloads`.

## Carros cadastrados em 06/10 (só o que os nomes dos vídeos da pasta CARROS do Drive dizem)
Porsche Cayenne prata (status a confirmar) · Porsche Cayenne (disponível) · Range Rover 2020 (disponível) · Range Rover Sport 2022 (disponível) · Jeep Commander (a confirmar) · Chevrolet Corvette (a confirmar). Todos sem valor, assinatura e giro. O "disponível" vem do nome dos vídeos de 11 a 14/09.

## Pendências
- [ ] Equipe: preencher valor, assinatura, giro e foto de cada carro e confirmar o status (os dois Cayenne podem ser o mesmo carro).
- [ ] Cadastrar o restante da frota real (o site fala em 116 assinaturas ativas).
- [ ] GOX validar a taxa de 2,36% ao mês para todas as faixas, a regra de R$ 30 mil = R$ 43 mil em carro e a faixa de 2,2% a 3,7%.
- [ ] Compartilhar a página com o comercial como Contribuidor (menu Compartilhar).
- A foto do embaixador da proposta não foi usada aqui: cada peça com a imagem dele depende de aprovação ([[acelerai-caua-negociacao-e-organizacao]]).

## Relacionadas
- [[gox-memoria]] · [[gox-propostas-ferramenta]] · [[gox-loja-modelo-3d]]
