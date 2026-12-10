# Agentes ao Vivo · prompt para o Claude Code

Cole o texto abaixo no Claude Code, aberto nesta pasta, e troque a última linha pelo seu site.

---

Transforme o meu site num vídeo de agentes de IA construindo a página ao vivo no navegador.

Resultado: cursores de agentes com nome constroem a minha página real do zero, igual ao original. Eles desenham molduras com a medida, digitam o texto, trazem as imagens, aplicam a cor e conferem, enquanto uma pílula embaixo conta os agentes e as camadas. Quero (a) um index.html que toca isso no navegador e (b) os MP4 prontos em 16:9 e 9:16.

Faça tudo sozinho e só pare quando os dois MP4 existirem.

1. Preparar: se a variável PLAYWRIGHT_PATH não existir, rode `npm init -y && npm i playwright ffmpeg-static && npx playwright install chromium`. Não altere agentes.js, capturar.mjs nem gravar.mjs.
2. Capturar: `node capturar.mjs <URL ou pasta do projeto> --accent "#COR_DA_MARCA"`. Se o projeto precisa de servidor, suba o servidor antes e passe o endereço localhost. Nunca edite o index.html à mão.
3. Conferir: `node gravar.mjs --conferir`. Precisa sair com "erros": 0. Olhe os quadros em out/conferir/: nada cortado, nada fora do lugar.
4. Gravar 16:9: `node gravar.mjs` (sai em out/agentes-16x9.mp4).
5. Gravar 9:16: rode o passo 2 de novo com `--largura 1080` numa pasta separada e depois `node gravar.mjs --vertical` (sai em out/agentes-9x16.mp4). Se a gravação passar de 20 minutos, use `--rapido`.
6. Entregar: me passe os caminhos dos dois MP4 e me diga para abrir o index.html no navegador para ver ao vivo (F tela cheia, R recomeça, Espaço pausa).

Meu site:
