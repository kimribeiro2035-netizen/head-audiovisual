---
name: "design-por-nicho"
description: "Usar sempre que criar ou revisar landing page, site, design system, apresentação, material impresso ou interface. Garante que o design parta do nicho do negócio e do público, e não só das cores e do logo da marca."
---

# Design por nicho

A marca assina o design. O nicho é o que dá forma a ele.

Puxar as cores e o logo da GO-X (ou de qualquer marca) não é fazer design. Antes de escolher qualquer cor, o trabalho começa entendendo o nicho, quem compra e em que momento essa pessoa decide.

## 1. Antes de desenhar: ler o nicho

Responder isto antes de abrir qualquer arquivo. Se faltar informação, perguntar ou deixar a suposição escrita no topo da entrega.

- **Nicho e produto:** o que está sendo vendido de verdade (ex.: franquia como investimento, locação de carro premium, aço industrial, ferramenta interna de CRM).
- **Público:** quem lê, o nível de conhecimento técnico, idade, se usa mais o celular ou o computador.
- **Ticket e momento de decisão:** compra por impulso, compra considerada ou investimento alto. Quanto maior o ticket, mais prova, mais calma e mais espaço vazio.
- **Objetivo da peça:** qualificar o lead, apresentar a empresa, levar ao WhatsApp, orientar a equipe, ser impressa.
- **Principais objeções do público:** o que faz ele não clicar (preço, confiança, prazo, risco).

## 2. Vocabulário visual do nicho

Montar uma lista curta do que o nicho usa e do que o público espera ver. Esse vocabulário tem prioridade sobre a paleta.

- **Imagem:** que fotografia esse público confia (frota real, obra entregue, unidade funcionando, pessoas reais da operação). Nunca banco de imagem genérico de aperto de mão.
- **Texturas e materiais:** couro e metal no automotivo premium, chapa e corte no industrial, papel e dados no financeiro.
- **Tipo de prova:** números de rentabilidade e lastro (investimento), frota e depoimentos (locação), normas e toneladas (indústria), passo a passo (ferramenta interna).
- **Componentes típicos:** comparativo, simulador, galeria, processo em etapas, FAQ de objeções, checklist.
- **Palavras do nicho:** o vocabulário que o público usa e o que deve ser evitado (ex.: em franquia de investimento, usar "ativo", "operação" e "rendimento" e evitar "renda fácil" e "fortuna").

Quando houver site ou Behance de referência, usar a referência para a estética e o ritmo, o nicho para o conteúdo e os componentes, e a marca para as cores e a assinatura.

## 3. Aplicar a marca por cima

- A marca define a paleta, o logo e a tipografia, se houver.
- O nicho define as imagens, os componentes, a prova, o ritmo das seções e o texto.
- Se as cores da marca brigarem com o nicho, ajustar a proporção e o papel de cada cor, sem abandonar a marca. Ex.: o amarelo vira só a cor de ação e o fundo segue o tom que o nicho pede.
- Uma cor fica reservada para a ação principal e aparece pouco. Se aparece em tudo, perde a função.
- Para o botão flutuante de WhatsApp, avaliar o verde oficial (reconhecimento imediato) contra a cor de ação da marca e explicar a escolha.

## 4. Padrões fixos de conversão (landing pages)

- Primeira dobra com promessa, uma linha de credibilidade e o botão, visíveis sem rolar em 390px.
- Um CTA principal por seção. WhatsApp no hero, no meio (depois da prova social), no fim e no botão flutuante que aparece após o hero.
- Links `wa.me/55DDDNUMERO?text=` com mensagem pré-preenchida diferente por seção, para saber de onde o lead veio.
- Quando o objetivo é qualificar: formulário curto de 3 a 4 perguntas fechadas em cards clicáveis, barra de progresso, e a última etapa monta a mensagem do WhatsApp com as respostas.
- FAQ com as objeções reais do nicho, terminando com link para o WhatsApp.
- Texto do botão orientado a ação e de baixo compromisso ("Chamar no WhatsApp", nunca "Enviar").
- Tom consultivo e direto. Prova antes da promessa. Frases curtas.

## 5. Estética e técnica padrão

- Muito espaço vazio, hierarquia forte, títulos grandes. Resistir a preencher tudo.
- Grid de 1200px, espaçamento em múltiplos de 8, radius discreto e consistente.
- Uma única animação de entrada (fade-up de 16px, 400ms, ease-out, uma vez só) e respeito a `prefers-reduced-motion`.
- Mobile primeiro, alvos de toque de 48px ou mais, fonte de input com 16px ou mais.
- Imagens em WebP/AVIF, `font-display: swap`, LCP abaixo de 2,5s.
- Contraste validado. Texto pequeno em dourado ou amarelo sobre fundo claro é proibido.
- Evento de clique no WhatsApp com a seção de origem (GA4 / Meta Pixel).

## 6. Por tipo de peça

- **Apresentação para leigos:** zero jargão técnico, analogias do dia a dia, números grandes, uma ideia por slide, veredictos visuais (contratar, testar, descartar).
- **Material impresso ou de campo (checklist, ficha):** legibilidade acima de estética, negrito, alto contraste, espaço para escrever à mão.
- **Ferramenta interna ou painel:** seguir também a skill `layout-de-ferramentas`. Função primeiro e cor com significado (status, prioridade, papel).

## 7. Entrega

- Design system organizado em: cores (com tokens CSS e o papel de cada cor), tipografia, componentes e estética, mais layout, performance e checklist de conversão.
- No início da entrega, uma linha dizendo qual leitura de nicho foi feita e como ela guiou as escolhas.
- Explicar as 2 ou 3 decisões que o usuário pode querer discutir.

## Checklist final

- [ ] Se eu trocar o logo e as cores, ainda dá para saber de que nicho é a página? Se não dá, o design está só pintado com a marca.
- [ ] As imagens e a prova são as que esse público confia?
- [ ] As objeções reais do nicho foram respondidas?
- [ ] A cor de ação aparece pouco e só onde há ação?
- [ ] Funciona em 390px, com WhatsApp visível sem rolar?