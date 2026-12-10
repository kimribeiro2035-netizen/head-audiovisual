# GOX · Institucional 16:9 · narração bloco a bloco (iniciado 27/10/2026)

Processo pedido pelo Eduardo: narração gerada e aprovada; depois roteiro/storyboard de animação contínua por bloco; depois motion. Tudo é perguntado antes de executar. A cópia enviada por ele em 27/10 (17:36) é a fonte (mais nova que a v3). Letreiros compondo a cena, nunca nas bordas. A pasta GoX-criativos-finais serve de base de câmera, cor e tipografia, não de posicionamento de texto.

## NARRAÇÃO OFICIAL: v8 · 27/10, 20:55 · 5:04
Arquivo: `Downloads/GoX-criativos-finais/institucional-16x9/narracao/GOX-institucional-narracao-v8-pausa-transicao.mp3` (blocos-fonte em `narracao/blocos/01..12`).
Igual à v7 por dentro dos blocos, com **1,0 s de silêncio entre todos os blocos**: é onde acontece a transição de um bloco para o outro. **Sem J-cut** (20:53: "não vai utilizar esse J-cut… a gente precisa dessa pausa de um bloco para o outro para acontecer a transição. Cada bloco vai ser contínuo").
Fechamento termina em "Seja um franqueado GOX!" (tomada B, 19:33).
Início de cada bloco: 01 0:00 · 02 0:25,7 · 03 0:51,8 · 04 1:04,7 · 05 1:17,5 · 06 1:55,8 · 07 2:19,0 · 08 2:47,1 · 09 3:06,9 · 10 3:19,8 · 11 4:04,5 · 12 4:36,6.

Hook, frase a frase (dentro do bloco): 0,0 pergunta · 5,56 "Liberdade." · 6,64 "De dirigir…" · 12,62 "Foi olhando…" · 16,88 "De um lado…" · 19,16 "Do outro…" · 22,96 "A GOX conecta os dois." · fim da voz 24,5 · transição 24,5–25,5.

Montagem (`monta.py <gap> <saida>`, gap 0,92 → 1,0 s efetivo): pausas de ênfase intactas (hook: antes de "Liberdade", "De dirigir", "Foi", "De um lado", "Do outro", "A GOX conecta"; 06 "O que sobra? / 81%"; 08 "Não falta cliente. / Falta capital."; 11 "A origem é mineira. / A visão é global."; 12 "Agora", "Qual", "Tem gente", "Você", "Nós", "Seja"); outras pausas de fim de frase até 0,32 s, vírgulas até 0,22 s. Sem aceleração (degrada a interpretação).

## Voz (regra)
- **Ines no modelo `elevenlabs_v4`** (Higgsfield, `voice_id 023ebf5e-1970-40d8-825c-a5ef6a1dd4ff`, preset), parâmetro `dialogue`, **`stability 0.3`, `similarity_boost 0.85`, sem tags**. É a voz dos criativos.
- Não usar `text2speech_v2` variant elevenlabs (lenta, "quase dormindo").
- Texto corrido, sem linhas em branco. Números por extenso.
- Marca: "Gou-écs" no meio da frase; **no início de frase "Gôu Éks"**.
- **Gerar todo bloco emendado no fim do bloco anterior e recortar.** Resolveu a entonação de continuidade (04) e o fechamento. Tags ([confident] etc.) mudam o personagem: evitar.
- "Seja um franqueado" sai muitas vezes como "sejam franqueados": conferir por transcrição.
- "desse" → escrever "Dêsse". Frase dos 81%: "O que sobra? Oitenta e um por cento do valor. É a margem bruta do carro."
- Correções na fala: "a caução"; "escolhe assinar". Mantido: "de 2,1 a 2,5% ao mês".

## A conferir
- Pronúncia de "Cauã Reymond" (02).
- Duração ~5 min: ele achou longo; pausas no limite. Encurtar mais exige cortar texto (proposta oferecida, não pedida).
- "Franqueado" no fim × "investidor" no resto do filme: perguntado, sem resposta; ele pediu "franqueado".
- PDF de apresentação: ainda não recebido.
- Roteiro por bloco: `claude/gox-institucional-16x9-roteiro-por-bloco.md`.
