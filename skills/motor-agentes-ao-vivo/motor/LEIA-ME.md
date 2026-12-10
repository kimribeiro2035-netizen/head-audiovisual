# Agentes ao Vivo · Future Club (grátis)

Cursores de agentes com nome constroem o seu site real no navegador, e você recebe o vídeo em 16:9 e 9:16.

## O que vem
- `agentes.js`: os agentes. Funciona em qualquer página: basta pôr `<script src="agentes.js" data-accent="#7C5CFF"></script>` no fim do body.
- `capturar.mjs`: congela o seu site (endereço ou pasta) num index.html com os agentes.
- `gravar.mjs`: grava quadro a quadro em MP4 (`--vertical` para 9:16, `--conferir` para os quadros de teste, `--rapido` para ir mais rápido).
- `PROMPT.md`: o pedido pronto para colar no Claude Code, que faz tudo sozinho.

## Precisa de
Node 18 ou mais novo, ffmpeg (ou o pacote ffmpeg-static) e o Playwright com o Chromium.

## Ao vivo
Abra o index.html no navegador. F tela cheia, R recomeça, Espaço pausa.
Opcional no script: `data-duracao="40"` para fixar a duração em segundos.

## Licença
Uso livre nos seus projetos e nos dos seus clientes, inclusive pagos.
Os vídeos que você grava são seus. Não pode revender nem redistribuir os arquivos como pack.

Future Club · Videomaker do Futuro
