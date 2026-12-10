# Código da v2 · gatinhos montando o site (05/12/2026)
- Preparar: `npm i gsap three` nesta pasta e `pip install playwright numpy pillow` (Chromium do Playwright).
- Quadros: `python3 render.py frames <pasta> 1.0,4.5,11.4`
- Vídeo: `python3 render.py video video.mp4 4` (4 subquadros de borrão; ~2,4 s por quadro) e `python3 som.py` (som.wav em -14 LUFS, pilha do Córtex).
- Juntar: `ffmpeg -i video.mp4 -i som.wav -map 0:v -map 1:a -c:v copy -c:a aac -shortest saida.mp4`
- O `render.py` usa o Chromium em /opt/pw-browsers; troque `CH` pelo caminho da sua máquina.
- Os avatares e o ícone foram recortados do vídeo v1 (40 px e 150 px). Para peça maior, troque pelos arquivos originais do site em `a/`.
