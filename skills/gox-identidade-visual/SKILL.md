---
name: "gox-identidade-visual"
description: "Padrão visual e de texto da Go-X Investimentos para carrosséis e anúncios de Instagram (feed e stories). Use sempre que criar ou editar conteúdo da Go-X."
---

# Go-X Investimentos: identidade visual e regras de conteúdo

A Go-X oferece uma debênture com rentabilidade pré-fixada de 2,8% ao mês, com lastro em carros de uma frota de assinatura, registrada no CPF do investidor. CEO e co-fundador: Thiago Henrique.

Existem DUAS identidades. Nunca misture.
- **Carrosséis** (posts educativos, várias telas): azul-marinho + cinza.
- **Anúncios** (criativos de tráfego pago, uma tela): preto + cinza + verde.

## Regras gerais (valem para tudo)

- Sempre entregar **feed 1080×1350 e stories 1080×1920**.
- Nome da marca: **GO-X** (com hífen) no logo e **Go-X** no texto. Nunca "GoX" ou "GOX", a menos que o usuário peça.
- Fonte: **Hanken Grotesk** (Google Fonts), pesos 300/400/500/600/700.
- Fundo da página: branco #FFFFFF.
- Logo (cabeçalho): SVG com dois polígonos + "GO-X" (26px, peso 300, letter-spacing 3px) + "INVESTIMENTOS" (18px, peso 500, letter-spacing 3px, #8A8A8A) + linha 2px #DADADA que vai até a borda direita.
  - SVG: `<svg width="40" height="24" viewBox="0 0 40 24"><polygon points="0,0 9,0 21,12 9,24 0,24 12,12" fill="#161616"/><polygon points="40,0 36,0 24,12 36,24 40,24 28,12" fill="#161616"/></svg>`
- Texto não pode parecer escrito por IA: frases curtas, diretas, linguagem de conversa.
- **Nunca usar travessão (—)** no texto.
- Antes de publicar, conferir que nada transborda do card (renderizar e checar).

## Compliance (obrigatório)

- Nunca dizer "legalizado pela CVM", "aprovado pela CVM", "garantido", "sem risco", "só cresce", "diminui riscos". Usar "emitida nas regras da CVM".
- A garantia da debênture é **o ativo (lastro em carros)**. Não colocar "sem garantia" na comparação; o aviso de que não tem FGC fica só no rodapé de risco.
- Rodapé de risco no último card (carrossel) e em todo anúncio: "Rentabilidade prevista, não garantida. Valores brutos, antes do IR. Debêntures não contam com a garantia do FGC e têm risco de crédito da emissora. Leia o material da oferta antes de investir."
- Comparações sempre bruto contra bruto, citando a base (CDI, Selic, data do Copom). Ao comparar com CDB/FII/Tesouro, mencionar a vantagem deles no rodapé (FGC, isenção de IR do FII, garantia do Tesouro).
- Dado sem fonte confirmada fica como [a validar]: emissora, CNPJ, registro da oferta, prazo, aporte mínimo, IR da debênture, data de pagamento.

## Números de referência (atualizar quando o usuário mudar)

- Taxa: 2,8% ao mês pré-fixada (carrosséis antigos usavam 2,7%; confirmar com o usuário).
- Base CDI 13,65% a.a. (≈1,07% a.m.), Selic 13,75% (Copom 16/09/2026), Tesouro Prefixado 2029 12,55% a.a., FII 1,02% a.m., CDB 110% do CDI.
- Por mês na Go-X: R$ 10 mil = R$ 280 · 30 mil = R$ 840 · 50 mil = R$ 1.400 · 70 mil = R$ 1.960 · 100 mil = R$ 2.800 · 150 mil = R$ 4.200 · 300 mil = R$ 8.400.
- Frota: 116 assinaturas ativas, 236 na fila de espera. Mercado de assinatura de carros: +125% em 5 anos (ABLA).

---

## 1. CARROSSEL (azul-marinho + cinza)

### Cores
- Azul-marinho do card: **#1C2333**. Cinza do card: **#F1F1F1** (lado cinza da capa dividida: #EDEDED).
- Título: primeira linha em cinza (**#9A9A9A** no card cinza, **#8E97AA** no azul), segunda linha em preto #161616 ou branco.
- Texto: **#4A4A4A** no cinza, **#C9CFDA** no azul.
- Caixas internas: branco #FFFFFF no card cinza; rgba(255,255,255,0.07) no azul. Destaque: azul no card cinza, branco no card azul.
- **Sem verde no carrossel.**

### Estrutura das telas
- Capa: logo completo + linha. Demais telas: **só a linha**, de ponta a ponta (left: 0; right: 0), sem repetir o logo.
- Card: `position: absolute; left: 76px; right: 0; top: 176px; height: 1000px; border-radius: 40px 0 0 40px` (encosta na borda direita).
- Rodapé: "01 / 06" à esquerda (24px, #8A8A8A) e seta → à direita. No último card, à direita: "acesse nosso site **www.goxinvestimentos.com.br**".
- Stories: logo/linha em top 250, card em top 360 com height 1220, rodapé em bottom 270.

### Tipografia (medidas exatas)
- Etiqueta (pill): 20px, peso 500, letter-spacing 3px, MAIÚSCULAS, padding 10px 22px, radius 22px; fundo rgba(0,0,0,0.06) e texto #6E6E6E no cinza; rgba(255,255,255,0.1) e #B5BCCB no azul. Ex.: "1 · O CONCEITO".
- Título interno: 80px, peso 600, line-height 1.02, letter-spacing -2.5px.
- Texto interno: 34px, peso 400, line-height 1.45.
- Padding do card interno: 80px 96px 56px 64px; gap 28px.
- Capa simples: padding 96px 96px 64px 64px, gap 40px, título 104px (line-height 1, letter-spacing -4px, margin-top 40px), texto 38px #4A4A4A, etiquetas embaixo (26px, borda 2px rgba(0,0,0,0.12), a última preenchida de azul).
- Capa dividida (modelo "Go-X vs CDI"): metade esquerda azul (502px) e direita #EDEDED, cada uma com círculo de 260px (borda 2px), texto 40px cinza + palavra forte 66px peso 600; círculo branco de 120px no meio ("vs" ou seta) e botão preto #161616 embaixo (30px, peso 500, radius 40px).

### Último card (CTA)
- Card dividido: faixa azul no topo (duas linhas de 44px: a primeira #8E97AA peso 400, a segunda branca peso 600) + parte cinza com título 76px, 3 itens com check em círculo azul, botão preto "comente “eu quero”" com seta, e "ou nos envie uma mensagem no direct." em 30px #4A4A4A, depois o rodapé de risco (18px, linha #DADADA em cima).
- **Nunca usar WhatsApp.** Nos stories não usar "salve este post".

---

## 2. ANÚNCIO (preto + cinza + verde)

- Mesmo cabeçalho com logo GO-X + linha e o mesmo card com cantos só à esquerda.
- Cards alternando **preto #111111** e **cinza #F1F1F1**.
- Verde **#7ED04F** para destaque (bloco do valor principal, etiquetas no card preto, barras da Go-X). Texto sobre o verde: #0E1A08; legenda sobre o verde: #2E4B1C.
- No card preto: título cinza #8A8A8A + branco; etiqueta verde (fundo rgba(126,208,79,0.16)).
- No card cinza: destaque em preto, valores em verde dentro do preto.
- Bloco do site dentro do card (para captação): "goxinvestimentos.com.br" grande (44px, peso 700) + círculo com seta.
- Faixa de chamada fina no rodapé, fora do card: amarelo **#FFD60A**, 76px de altura, radius 999px, ponto vermelho #E5202E à esquerda, texto em uma linha (25px; começo em negrito) e círculo vermelho de 54px com seta para baixo. Ex.: "**Clique no botão abaixo** e fale agora com o nosso analista financeiro" ou "**Clique em saiba mais** e faça a sua simulação agora".
- Modelo que mais funciona: "invista R$ X mil / e receba todo mês." + valor mensal grande no verde + três selos (2,8% ao mês pré-fixado · debênture no seu CPF · emitida nas regras da CVM).
- Stories: logo em top 250, card em top 360 (altura 1200), faixa em bottom 250.

---

## 3. Private (outra marca, não misturar)

Mentoria/consultoria Private: só preto #0A0A0A, cinza #EFEFEF e branco; fontes Inter Tight + Inter; linhas finas de 1px; muito cuidado para não parecer feito por IA. Site: mentoriaprivate.com.br.

## Como trabalhar

1. Confirmar se é carrossel ou anúncio e usar a identidade certa.
2. Escrever o texto seguindo as regras de texto e compliance.
3. Montar feed e stories com as medidas acima.
4. Renderizar e conferir que nada transborda; checar contas (multiplicar taxa × valor).
5. Na resposta, listar o que ficou [a validar].