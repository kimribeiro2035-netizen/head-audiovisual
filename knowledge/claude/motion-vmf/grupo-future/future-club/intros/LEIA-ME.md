# Future Club · Intros · tipografia pixelate

Modelo aprovado pelo Kim em 05/12/2026: "JA QUERO ESSE MODELO DE TIPOGRAFIA DENTRO DO GRUPO FUTURE - FUTURE CLUB - INTROS".

## O que é
- Motor: Agentic Motion Designer, estilo text-fx, preset pixelate em todas as linhas e na marca.
- Cada frase se escreve letra a letra com um mosaico de pixel na ponta, acende no lima e esfria para branco.
- No fim, a marca Future Club se escreve em pixel e "Grupo Future" entra embaixo.
- Cores: lima #C8E06A, fundo #080B05, texto branco. Tema acid.

## Arquivos
- future-club_intro_tipografia-pixelate_9x16.mp4 (1080x1920, 12 s)
- future-club_intro_tipografia-pixelate_16x9.mp4 (1920x1080, 12 s)
- *.ad.json: o modelo. Troque as frases em params.lines (até 34 caracteres cada) e renderize de novo.

## Como renderizar
    python3 md.py render future-club_intro_tipografia-pixelate_16x9.ad.json --fps 30

- 16:9: o estilo já aceita.
- 9:16: o text-fx vem só com "h". Para o 9:16, deixe formats ["h","v"] em looks/text-fx/style.json e em style.js. Use size 1.25 para a letra crescer na tela em pé.

## Regras
- Uma frase por vez, curta, de 3 a 5 palavras.
- Nada de travessão no texto.
- Uso interno do Grupo Future (motor licenciado).
