# Future Sound · texturas de água e anéis (27/11/2026)

Feitas em código (numpy), sem foto e sem IA, para a proposta da nova paleta (azul #4A12FF, magenta #FF2FD2, laranja #FF7A1A sobre preto #050507).

Canvas: https://claude.ai/artifact/AdAFd2dMwVmAWWFmH31QJT

## Scripts
Na sessão, em `fs-paleta/texturas/`, com cópia em outputs.

- **`aneis_cine.py`: anéis de água com glow de cinema.** O Eduardo pediu "mais textura realista cinematic" e depois "falta de glow nas ondas".
  - Água escura com as ondas da gota e reflexo de 3 painéis de luz (azul, magenta e laranja).
  - Exposição alta antes do glow, glow em 4 escalas, halação, risco anamórfico e curva ACES.
  - Variáveis:
    - `CENTRO`: altura dos anéis na tela;
    - `GOTA=0`: sem a gota, quando há uma pessoa na frente;
    - `LUZ=a,v,m,l`: cor por editor;
    - `GLOW` e `EXPO`.
  - Versões aplicadas na proposta (sistema, pôster, post da semana, playlists e app):
    - 4:5;
    - 16:9;
    - pôster;
    - cards laranja, magenta, violeta e azul.
- **`aneis_vidro.py`: anéis em Liquid Glass.**
  - Tubos de vidro em perspectiva e uma conta de vidro no lugar da gota.
  - Refração mais forte na borda, dispersão de cor, borda de luz e brilho.
  - `BARRAS=1` põe o vidro sobre barras de luz (é onde o vidro mais aparece). `BARRAS=0` deixa sobre luz lisa.
  - Tem o quadro "Anéis em Liquid Glass" e um post com cartão de vidro em CSS.
- **`agua_real.py`: água de mar de verdade.**
  - Referência: uma foto de mar calmo azul que o Eduardo mandou em 27/11, dizendo que é "boa referência de background e da textura das ondas". A foto fica só no quadro de comparação, não nas peças.
  - Como a água é feita:
    - espectro com pico (`PICO=0.45` m), ondas longas alinhadas e curtas espalhadas;
    - cristas agudas (`CRISTA`);
    - normal tirada da superfície;
    - filtro anti-moiré pela fase por pixel;
    - câmera a 2,6 m (`ALTURA`).
  - Opções:
    - `COR=azul`: perto da foto;
    - `COR=paleta`: noite com reflexo azul, magenta e laranja;
    - `GOTA=1`: os anéis abrindo no meio das ondas;
    - `SEMENTE` muda o mar.
- **`prev.py`: prévia dos quadros .dc.html.**
  - Expande `sc-for` e `{{}}` com os dados do renderVals (rodado no node).
  - Troca `/_blob/` por arquivos locais.
  - Fotografa no Chrome headless e lista erros e imagens quebradas.

## Lições
- Cor da marca é sRGB: linearizar (^2.2) antes de somar luz. Senão a imagem vira névoa roxa.
- Glow só aparece se a luz for HDR: subir a exposição antes do bloom e fechar com uma curva de filme.
- Água realista:
  - a escala importa: com a câmera baixa demais as ondinhas viram borrões;
  - campo de entortar feito em grade bilinear cria facetas, então usar soma de senos suaves;
  - entortar ondas curtas faz "veio de madeira", então entortar só as longas.
- Rodar no máximo 2 renders 1080 ao mesmo tempo (a máquina tem 7 GB; o terceiro foi morto).

## Pendente
- Qual família vira o fundo padrão: água de verdade, anéis de água ou anéis de vidro.
- Se a paleta nova substitui o limão em tudo ou só no Instagram e nas playlists.
