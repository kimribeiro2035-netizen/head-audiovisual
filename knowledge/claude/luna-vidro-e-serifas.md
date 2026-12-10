# Luna · decisões de vidro e de serifa (26/11/2026)

Pedidos do Luiz (15h50 a 16h28):
- "O serifado é o correto?"
- "Fazer combinações, com categorização de aplicação, usando a 3 e a 5."
- "Melhorar o glass, igual o da Apple; pesquisar no Pinterest e deixar decidido no design system."
- "Os cartões do design system estão 2D; pesquisar o glass da Apple e aplicar."

## Serifas
Saem a DM Serif Display e a Instrument Serif.
- **Destaque: Fraunces itálica 600, macia** (SOFT 100, WONK 1, opsz 144; 1,06em). Para palavras redondas e de tom leve: gato, agentes, outro, pronto, contratar.
- **Editorial: Newsreader itálica 600** (opsz 72; 1,10em). Para palavras com h, d, l, b, f ou k (hoje, dados, tela, madrugada, frequentes, lembram), porque nessas letras a Fraunces faz curvas que viram ruído. Também para tom sério.
- **Fina: Newsreader itálica 400** (opsz 36), ao lado de texto leve.
- Uma serifa só por peça. Na dúvida, comparar as duas na arte.
- **Pendente:** validar com o Eduardo, porque a DM Serif tinha sido escolha dele. Os decks de criativos e o institucional ainda usam a DM Serif.

## Vidro: padrão Apple (Human Interface Guidelines, Materials)
Também foram usadas as referências de liquid glass UI do Pinterest e do Dribbble.
- **Camada de controle: vidro líquido.** Vale para dock, ferramentas, seletor, pílula, botão de vidro e cartão flutuante. Usar pouco.
  - **Regular** (`vidro-liquido`): é o padrão, e o certo quando tem texto.
  - **Claro** (`vidro-claro`): só sobre fundo rico. Com fundo claro atrás, leva `escurecimento-vidro` de 35% atrás do texto.
- **Camada de conteúdo: materiais.**
  - **Ultrafino** (`material-ultrafino`, 8 px): só separa áreas.
  - **Fino** (`material-fino`, 16 px): é **o padrão dos cartões**.
  - **Regular** (`vidro-fosco`, 22 px): muito texto.
  - **Grosso** (`vidro-janela`, 30 px): a moldura das telas do app.
- **Todo vidro leva:**
  - fundo translúcido em degradê a 135°;
  - desfoque com saturação de 165% a 190%;
  - borda de luz (1 px de borda mais o brilho de 1,5 px em cima);
  - reflexo diagonal e a sombra do nível.
- **Texto sobre vidro:** `texto-vibrante`, `texto-vibrante-2` e `texto-vibrante-3`.
- **Regras:**
  - O vidro sempre fica sobre algo com luz.
  - Nada de vidro dentro de vidro.
  - Se a leitura cai, sobe um material.
  - O que é preenchido continua sólido.
  - O vidro entra modulando o desfoque.
  - Refração nas bordas só no Chrome e no Edge.

## Onde está
- **Design system "Luna":** https://claude.ai/artifact/VejMPSDrepyytvx6VQbuWQ. Tem a seção Vidro e os tokens de vidro e de material.
  - Componentes refeitos em vidro em 26/11: Vidro, Cartão de agente, Botão (com a variação de vidro) e a capa, com os blocos em vidro sobre luz verde e os olhos da gata.
- **Site:** https://luna-site-d7km.onrender.com (`luna-rebrand/liquido.css`, `marca.css`).
