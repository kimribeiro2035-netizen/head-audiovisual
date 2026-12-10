---
tags: [cliente/gox, ferramenta, proposta, franquias, codigo]
criado: 2026-10-02
atualizado: 2026-10-02
fonte: pacote propostas-gox.zip e os dois arquivos de layout enviados pelo Eduardo em 02/10/2026
---

# Propostas GOX — ferramenta de geração e apresentação de proposta

Ferramenta que gera a apresentação de proposta de um franqueado da GOX e é, ao mesmo tempo, a apresentação que ele recebe. É uma página só, sem banco de dados e sem servidor: nada do que o executivo digita sai do navegador.

- **Página no Claude:** https://claude.ai/artifact/UKEDYsWpgM9nn5MZ4eQxvk (publicada em 02/10/2026)
- **No Obsidian (cofre PRIVATE), gravado em 02/10/2026:** `01-CLIENTES/GoX/06 · Ferramentas/` — ficha `gox-propostas-ferramenta`, pasta `gox-propostas-codigo/` com a nota `gox-propostas-codigo`, o pacote `propostas-gox.zip` e o pacote aberto em `fontes/`. Memória: `99-MEMORIA-CLAUDE/gox_propostas_como_retomar`.

## O que faz
- **Painel do executivo** (à esquerda, só na ferramenta): franqueado, aporte, retorno líquido por mês, taxa ao mês, vigência, validade, consultor, WhatsApp, opção de o franqueado simular aportes maiores e o teto do simulador. Três vereditos (taxa ao mês, taxa de administração, reinvestimento) e o botão **Exportar apresentação**.
- **Apresentação** (à direita, e no arquivo exportado): duas páginas, *Abertura* e *Proposta*, com simulador de aporte, gráfico de 60 meses, três indicadores, o painel "Mais detalhes" (abas "Cada real" e "Mês a mês") e o botão de luz (clara por padrão, grafite ao apagar).
- O arquivo exportado sai como `Proposta_GOX_<nome>_R$<aporte>.html`, sem o painel.

## Layout
Os dois arquivos que o Eduardo mandou como "o layout" em 02/10/2026:
- `Gerador_de_Propostas_GOX.html`: a ferramenta, igual byte a byte à página no ar (no pacote: `index.html`, com o esqueleto para abrir fora do Claude).
- `Proposta_GOX_Luciano_Amorim_v1.html`: a apresentação que o franqueado recebe, igual byte a byte a `exemplo/Proposta_GOX_Luciano_Amorim.html` do pacote.

Abertura: título com nome, aporte e retorno, uma frase, três fatos, dois botões e a foto do embaixador à direita (no celular, a foto ocupa a tela). Proposta: aporte com régua e atalhos e o "como funciona" em três passos à esquerda; gráfico do acumulado em 60 meses e três indicadores com comparação, régua e selo à direita. Preto e cinza, cobre só no que é dinheiro. Fontes Geist e Geist Mono. Conferido em 1440 px e 400 px.

## Estrutura do pacote
```
index.html                         ferramenta completa (gerada pelo build)
exemplo/                           apresentação exportada do Luciano Amorim
artefato/                          a mesma ferramenta no formato publicado no Claude
src/view.css, src/view.js          a apresentação: layout, temas, regras de cálculo, animações
src/tool.html, tool.css, tool.js   o painel do executivo e o botão Exportar
assets/embaixador.webp             foto do embaixador (vertical, 1200 x 2150)
assets/gox_simbolo.svg             símbolo da GOX
build.py                           monta index.html e artefato/ a partir de src/ e assets/
check.py                           verificação automática em 1440 px e 400 px
verificacao/                       capturas da última verificação
Dockerfile, nginx.conf, robots.txt opcional: container, sem indexação
```

## Regras de cálculo (objeto `R`, no topo de `src/view.js`)
Lidas das propostas Scale em PDF (30 mil, 100 mil e 2 milhões), não de um documento oficial.

| Regra | Valor |
|---|---|
| Veículo de referência | R$ 430.000 |
| Fração por real aportado | 43.000 ÷ 30.000 (R$ 30 mil compram 10% do veículo) |
| Assinatura do veículo | R$ 15.910 por mês |
| IPVA · seguro | 4% e 5% ao ano |
| Imposto sobre o aluguel · royalties | 5,1% e 8% |
| Licenciamento | R$ 10 por mês |
| Taxa de marketing | 0,4% do aporte, mínimo de R$ 150 |
| Reinvestimento | a cada R$ 30.000 acumulados |
| Projeção | 60 meses |
| Réguas | faixa GOX de 2,2% a 3,7% ao mês; CDI de 12% a 15% ao ano |

A taxa de administração é a linha que fecha a conta. Se fica negativa, a ferramenta diz "a DRE não fecha" e bloqueia a exportação.

Proposta padrão (objeto `DEF`): Luciano Amorim, R$ 30.000, R$ 707,85 por mês (2,36%), vigência de 16 meses, válida até 08/10/2026, modelo Scale, simulador até R$ 300 mil. Conta conferida em 02/10/2026: assinatura R$ 1.591,00; IPVA 143,33; seguro 179,17; imposto 81,14; licenciamento 10,00; royalties 127,28; administração 192,23; marketing 150,00; líquido R$ 707,85. Primeiro reinvestimento no mês 43; o retorno passa a R$ 1.415,70.

## Montar, testar, publicar
- Montar: `python3 build.py` (só Python 3). Conferido em 02/10/2026: remontando, `index.html` e `artefato/` saem iguais aos do pacote, e o `artefato/` é igual ao código no ar.
- Testar: `pip install playwright && playwright install chromium && python3 check.py`. Em 02/10/2026 passou sem erro de página e sem rolagem lateral, na ferramenta e na apresentação exportada, em 1440 px e 400 px.
- Publicar no Claude: `artefato/Propostas_GOX.artifact.html`, no mesmo link, depois de ler a página por ele. A página usa a capacidade `downloads`.
- Em servidor: site estático (`index.html` e `robots.txt`) ou o container do `Dockerfile`.

## Onde mexer
| Para mudar | Onde |
|---|---|
| Regras da operação | objeto `R` em `src/view.js` |
| Proposta que abre preenchida | objeto `DEF` em `src/view.js` |
| Textos | funções `tela1`, `tela2` e `passos` em `src/view.js` |
| Destino de "Agendar conversa" | função `contato` em `src/view.js` |
| Cores dos dois temas | `:root` e `:root[data-luz="apagada"]` em `src/view.css` |
| Foto do embaixador | `assets/embaixador.webp` |
| Campos do painel | `src/tool.html` e `src/tool.js` |

## Limites
- O `.html` exportado abre completo no computador. Pelo WhatsApp, no celular, pode abrir numa prévia sem a parte interativa. A versão por link ainda não existe.
- As fontes vêm do Google Fonts; sem internet, usa a fonte do aparelho.

## Pendente de validação da GOX
- [ ] Regras de cálculo: vieram das propostas em PDF, não de um documento oficial.
- [ ] Simulador: aplica a taxa da proposta a qualquer aporte, com teto de R$ 300 mil.
- [ ] Réguas dos indicadores (2,2% a 3,7% ao mês; CDI de 12% a 15% ao ano): vieram do site.
- [ ] Uso de imagem do embaixador nas propostas (ver o contrato de imagem em [[acelerai-caua-negociacao-e-organizacao]]).

## Páginas com nome parecido (conferidas em 02/10/2026)
- **Proposta Luciano Amorim** — https://claude.ai/artifact/KeukD9ktj8xQh2id2iATbC — versão anterior da apresentação: rolagem com 10 seções, números escritos à mão, sem painel, sem simulador, tema único claro. Mesmas contas.
- **Gerador de Propostas** — https://claude.ai/artifact/FVEaVEicGvq12rjuSAoa2T — outra ferramenta: PDF A4 de proposta de investimento (capital vezes taxa), sem a conta da fração do carro. Compartilhada por link público.
- A **GOX Loja 3D** usa as mesmas regras em "Montar a proposta" (chat "Projeto 3D loja Gox", 02/10/2026). Mudou aqui, muda lá: [[gox-loja-modelo-3d]].

## Relacionadas
- [[gox-memoria]]
- [[gox-franquias-perfil-e-ciclo-28-09]]
- [[organizacao-cerebral]]
