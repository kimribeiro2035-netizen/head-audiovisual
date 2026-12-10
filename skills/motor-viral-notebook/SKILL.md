---
name: "motor-viral-notebook"
description: "Reproduzir o formato viral \"filme 3D no notebook\" (engenharia reversa medida dos reels do @holcdenis): roteiro com pedido de comentário, palavra que vira objeto, moldura de notebook com tremida real, marca d'água que pula e end card de 4 s com impacto."
---

# Motor viral "filme no notebook"

Formato: um filme 3D de 12 a 22 s feito em código toca na tela de um notebook filmado à mão. Cada palavra falada vira um objeto dentro do filme. O último quadro monta "COMENTA PALAVRA", e um end card de 4 s com o @ fecha. O estudo completo, com todas as medições, está no doc do projeto `claude/motor-viral-filme-no-notebook.md`. Leia-o antes da primeira peça.

## Ferramentas

Ficam no Drive do Eduardo: **motor-viral-vmf.zip** (file ID `1gAEDUw_Vo96MVUNBq9faYyOubn2d543b`). Baixe com o conector do Google Drive e descompacte numa pasta própria. Conteúdo:
- `moldura.py config.json`: filme 16:9 → reel 1080x1920 com tudo (tela em perspectiva, tremida, ícones, legenda, marca d'água, end card, áudio em −14 LUFS + impacto).
- `cues.py voz.mp3 saida/`: tempos de cada palavra (`tl.js` no formato das receitas do 3d-animator, `cues.json` com janela de câmera por frase) e a checagem do roteiro contra os originais.
- `README.md` (= o doc do projeto), `config_exemplo.json`, `assets/emoji_exhale.png`.
- Precisa de python3, numpy, opencv-python, pillow, ffmpeg e faster-whisper. O filme em si sai da skill `3d-animator`.

## Passo a passo

1. **Roteiro** (antes de gastar qualquer coisa, mostrar ao Eduardo). Use um dos seis moldes: jogo, liga/desliga, "você acha que é X? Não", história de origem, manifesto + antes/depois, tutorial. Estrutura: provocação (0–3 s) → prova (a mecânica acontece na tela) → virada (a ferramenta nova entra com nome) → "Comenta PALAVRA" + promessa ("te mando a skill"). Números: 29 a 43 palavras, frases de 2 a 4 palavras (nunca mais de 8), um trio de benefícios ou verbos, palavra do comentário curta e ligada ao mundo do filme. Aplicar a skill `copy-humanizada`.
2. **Voz:** um take inteiro, velocidade natural, sem cortar nem acelerar (clone da VMF ou ElevenLabs; pedir OK de crédito).
3. **Tempos:** `python3 cues.py voz.mp3 saida/` (para pt-BR: `WHISPER_MODEL=small LANG_VOZ=pt`). Tudo precisa sair OK. Se alguma linha der FORA, ajuste o roteiro ou regrave antes de animar.
4. **Filme 16:9** com a skill `3d-animator` e uma receita parecida (vault, flight-deck, departure-board):
   - cada palavra é um objeto físico que aparece 2 quadros antes do som;
   - a câmera se move nos respiros e pousa na palavra;
   - imagem já em movimento no quadro 0;
   - o final arruma o pedido num quadro-placa dentro do mundo e segura 0,8 a 1 s;
   - um "clack" 0,06 s antes de cada palavra, ar em cada movimento, master −14 LUFS.
5. **Placa (foto do notebook):** gerar uma vez para a série com o prompt do README (pedir OK de crédito) e medir os 4 cantos da tela.
6. **Tremida:** gravar 30 s com o celular apontado para um notebook e rodar `phone_motion.py` (kit/present do 3d-animator). Sem gravação, foto parada. Nunca tremida inventada.
7. **Moldura:** preencher o `config.json` (filme, placa, cantos da tela, motion, ícones, legenda, @) e rodar `python3 moldura.py config.json`.
8. **Conferir:**
   - quadros em 0,5 s, 3 s, 10 s e no end card;
   - `ebur128` do trecho do filme = −14 LUFS;
   - duração = filme + 4,0 s;
   - ver no celular com som.
   Na legenda do post, a palavra do comentário vai na 1ª linha.

## Regras

- Não copiar o que é do autor original: o @, a legenda idêntica, a gravação de tremida dele.
- Ícones de marca de terceiros só em post da própria VMF falando da ferramenta. Em cliente, use o ícone do cliente.
- O funil é: comentário com a palavra → link fixado ou DM automática → material de valor de verdade. Combinar com o Eduardo o que será entregue antes de prometer no vídeo.
- Série reconhecível: a mesma placa, a mesma legenda e o mesmo end card em todos os posts. Só o filme muda.