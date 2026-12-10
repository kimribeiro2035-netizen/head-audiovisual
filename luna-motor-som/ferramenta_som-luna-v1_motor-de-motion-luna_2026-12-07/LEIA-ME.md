# 🔊 Som Luna v1 · som dentro do motor de motion da Luna · 07/12/2026

> 🟢 Todo motion do **motor-luna-v1** já sai com som: cama musical + um efeito em cada evento da tela. −14 LUFS (padrão Reels).

## 🔄 Fluxo

```
pecas.json (mesmas partes do motor.js)
      │
      ▼
som_luna.py  ──► calcula o tempo de cada evento com as MESMAS contas do motor.js
      │
      ├──► WAV 48 kHz · −14 LUFS · pico ≤ −2 dBTP
      └──► (com --video) junta no MP4 do motor → MP4 com som
```

## ▶️ Como usar

| Quero | Comando |
|---|---|
| 🎬 MP4 com som | `python3 som_luna.py L som.wav --video peca.mp4 --mp4 peca_com-som.mp4` |
| 🔊 Só o som | `python3 som_luna.py L som.wav` |
| 📋 Ver os eventos | `python3 som_luna.py L --cues` |
| 🎚️ Cama mais baixa | `--cama 0.6` (0 desliga) |
| 🎚️ Efeitos mais baixos | (no código) `gerar(..., efeitos=0.7)` |

Peças prontas em `pecas.json`: **L** (15 s, "Você pede. A Luna divide."), **1**, **2**, **3** (6 s cada).

## 🎵 Mapa evento → som

| Cena | Evento na tela | Som |
|---|---|---|
| 🔵 A14 v2 · pedido | letra digitada | ⌨️ tecla (uma por letra) |
| | cursor chega / clique no enviar | sopro curto · subida + clique + nota |
| | caixa sobe para a luz | sopro para cima |
| 🔴 corte de cena | troca de parte | sopro entrando + batida grave (cama abaixa) |
| 🟢 T2 · palavras | palavra pequena | tique macio |
| | caixa lima riscando | marca-texto + pop no tom |
| | brilho na caixa / grupo sai | cintilar baixo / sopro para cima |
| 🟡 L16 · blocos | bloco cai / pousa | sopro descendo / baque de vidro (nota sobe a cada bloco) |
| | cartão de vidro / destaque "Arte" | blip / sino |
| 🔴 CTA | Fale · com · um | tique |
| | "especialista" pousa | impacto leve |
| | "Link na bio" / fim | pop de vidro / acorde de resolução |

## 🎹 Cama musical
- Tom: **Ré dórico** (menor que não fica triste). Acordes trocam nos cortes; o CTA fecha num acorde claro.
- **Pulso 100 BPM** (bumbo macio + chimbal + arpejo) entra no 1º corte e sai no CTA.
- A cama abaixa sozinha nos impactos.

## ➕ Peça nova
1. Copie a peça de `PECAS` (motor.js) para `pecas.json`, com os mesmos números.
2. Cena nova no motor? Escreva `ev_<cena>()` em `som_luna.py` com as mesmas contas de tempo do `update(t)` da cena.

## ⚠️ Limites
- 🟡 Ouvido humano ainda não conferiu: o balanço foi medido (forma de onda, loudness), não ouvido.
- 🟡 Os tempos são copiados do motor.js. Se uma cena mudar de tempo no motor, mude aqui também.
- 🔵 Som 100% sintetizado (sem música de terceiros): pode usar em anúncio sem direito autoral.
- 🔵 Motor de efeitos: `sfx/` do claude-motion (MIT, licença em `sfx/LICENSE-claude-motion`).
