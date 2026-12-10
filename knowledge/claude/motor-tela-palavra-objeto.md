# Motor palavra-objeto (o filme dentro da tela), 27/11/2026

Pedido do Eduardo (27/11, 05:17): o motor do filme que passa DENTRO da tela do notebook nos reels "No Blender. Just Claude", não só a moldura. Os vídeos originais foram perdidos; a engenharia reversa saiu das gravações de tela dos 6 reels. Em 27/11, 06:17, ele pediu para ver **só o vídeo de motion** (sem a moldura do notebook).

- **Código:** Drive `motor-tela-vmf.zip`, file ID `1B8P-hRRVj2zi51XyjiZYfxFeajGQdh0M` (versão de 06:26 com as correções; a anterior foi para a lixeira).
- **Complementa:** `motor-viral-vmf.zip` (moldura + cues.py), doc `claude/motor-viral-filme-no-notebook.md` e a skill `motor-viral-notebook`.
- **Testes de 27/11 (enviados no chat):**
  - `comparacao_painel.mp4`: original Flight Deck em cima, motor embaixo, mesmo roteiro e tempos;
  - stills dos outros 5 mundos;
  - `motion_cofre_pt.mp4` (06:26): filme inteiro em português no mundo cofre, 14,9 s, com efeitos e trilha provisória, ainda sem voz. Roteiro: `exemplos/roteiro_exemplo_pt.json`, molde liga/desliga, tempos estimados.
- **Corrigido em 06:15:**
  - frase longa: a câmera fica perto e desliza por ela (janela de ~7 letras);
  - placa final enquadrada pela palavra grande;
  - fundo do painel mais escuro;
  - luz do cofre sem estouro.
- **Pendente:**
  - voz real em português (clone VMF; precisa de OK de crédito);
  - filmes completos dos outros 5 mundos;
  - ainda há um brilho forte no alto da parede do cofre em alguns quadros.

## Do roteiro ao filme

```
1. voz.mp3                       um take inteiro (clone VMF ou ElevenLabs), 29 a 43 palavras, frases de 2 a 4
   (sem voz ainda: python3 fazer_roteiro.py --texto "..." --tema painel > roteiro.json  -> prévia para aprovar antes do crédito)
2. python3 cues.py voz.mp3 v/    (motor-viral) tempos de cada palavra + checagem do roteiro
3. python3 fazer_roteiro.py v/cues.json --tema cofre --palavra VOA > roteiro.json
4. node render.mjs --r=roteiro.json --stills=1,5,9,13 --n=8                 olhar
   node render.mjs --r=roteiro.json --video --n=4 --out=out/previa.mp4 --eventos=out/eventos.json     tempo
   node render.mjs --r=roteiro.json --video --n=24 --out=out/filme.mp4 --eventos=out/eventos.json     final
5. python3 som.py out/eventos.json --tema cofre --voz voz.mp3 [--trilha trilha.mp3] --filme out/filme.mp4 --saida out/mix.wav
6. (opcional) moldura.py (motor-viral) com film = out/filme_com_som.mp4  -> reel 1080x1920 no notebook
```

Instalar uma vez: `npm install` (three.js + puppeteer); com Chrome já instalado, `PUPPETEER_SKIP_DOWNLOAD=1 npm install` e `CHROME_PATH`. Python: numpy e ffmpeg.

Tempo de render: na nuvem sem GPU, 1,2 s por quadro em `--n=2` (15 s de filme ≈ 9 min). Num Mac com GPU é bem mais rápido.

## Os seis mundos (`--tema`)

| Tema | Referência | Como a palavra aparece | Câmera |
|---|---|---|---|
| `painel` | Flight Deck | placa de aço com letra retroiluminada; OFF com lâmpada vermelha, ON com verde | chicote com giro forte |
| `tvs` | TVs retrô | TV de tubo que liga (abre uma linha) com letra neon colorida; parede de TVs atrás | dolly suave |
| `arcade` | Arcade | letreiro de fliperama com filetes neon; máquinas em arco; chão com grade | grua baixa, lenta |
| `cofre` | Vault | placa de latão com letra marfim e lâmpada âmbar; parede de cofres; placa final em caixa dourada | estalos rápidos |
| `mesa` | CRT Desk | letras 3D deitadas na mesa que brotam com overshoot, com as listras do sol pela persiana | macro de cima |
| `maquina` | Typewriter | datilografada no papel, 2 quadros por letra, tinta irregular | de cima, deslizando pela folha |

## Regras que o motor já cumpre (medidas nos originais)

- A palavra acende 2 quadros antes do som e sobe em ~3 quadros, com uma tremidinha ao ligar.
- Frases curtas vizinhas (até 3 palavras somadas, respiro < 0,55 s) dividem a mesma estação: "Blender? Off." vira uma placa com a lâmpada ao lado.
- Um movimento de câmera por respiro, de 0,16 a 0,8 s conforme o tema, em curva. Durante a frase a câmera desliza da primeira à última palavra e empurra 5 a 8 %. Frase longa: a câmera fica perto e percorre a frase.
- A imagem já se move no quadro 0.
- Placa final: a câmera começa perto da chamada, recua até mostrar a placa quando a palavra grande acende e empurra devagar até o fim.
- Som: um efeito por palavra 0,06 s antes, timbre por mundo (clique, trava, TV ligando, blip, madeira, tecla por letra); ar no meio de cada movimento; impacto na palavra do comentário; trilha −6 dB sob a voz; master −14 LUFS.
- Cada quadro é função pura do tempo: dá para renderizar um trecho sozinho (`--from --to`) e emendar.

## Estrutura

- `motor.js`: roteiro → estações, câmera, acendimento, render com sub-quadros, bloom e gradação (pipeline do kit do 3d-animator).
- `temas.js`: os seis mundos. Para um sétimo, copiar um tema e trocar `palavra()`, `ambiente()` e `estacao()`.
- `render.mjs` (do kit, com `--r`, `--tema`, `--eventos`), `fazer_roteiro.py`, `som.py`, `fonts/` (Anton, Archivo Black, Anonymous Pro, OFL), `tools/ttf2json.mjs`.
- `exemplos/roteiro_exemplo_pt.json`: roteiro em português (molde liga/desliga).
