# Falas do Episódio 1 — arquivos e como usar cada uma

Todas geradas no Higgsfield com Seed Audio, usando os clones. Os links baixam o `.wav` direto — botão direito e "Salvar link como" para `Desktop / GTA 6 - SERIE / VOZES / FALAS`.

**Links de CDN podem expirar.** Se algum parar de funcionar, o arquivo continua no histórico do Higgsfield, em Audio.

---

## Regra de ouro: quando usar o arquivo e quando NÃO usar

**Quando o rosto dele está em quadro falando** → não use o arquivo. A fala já está escrita no prompt, o Seedance gera com a boca sincronizada, e depois você clica em **Change Voice** no clipe pronto e escolhe **JON VLOGS**. Troca o timbre mantendo o tempo.

**Quando ninguém aparece falando** → aí sim, use o arquivo direto na edição. É o caso do plano 14 e da voz off da regra.

Dublar arquivo solto por cima de boca gerada nunca sincroniza.

---

## A narração foi refeita em três partes (01/09)

O plano 02 virou dois planos, então a narração virou três arquivos. **Durações medidas de verdade**, decodificando o wav, não estimadas.

| Plano | Fala | Dur. medida | Como usar | Arquivo |
|---|---|---|---|---|
| 02 · selfie | "Fala galera, aqui é o Jon Vlogs. Hoje eu vou me trancar no porta-malas desse carro." | **4,67s** | Prompt + Change Voice | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_080529_4ef6a62d-0ca8-45c3-bade-8fe3bb503607.wav) |
| 02B · revelação | "Comprei ele semana passada, só pra isso." | **2,25s** | Prompt + Change Voice | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_080529_0945a8a5-f235-4c88-bbf3-a96810943557.wav) |
| 02B (cauda) → 03 → 04 | "A regra é uma: quinhentas mil pessoas assistindo ao mesmo tempo. Bateu, eu saio. Não bateu, eu durmo aqui." | **9,0s** | **Voz off — dubla direto**, ninguém aparece falando | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_080529_34c2064d-daf5-495d-aac7-f893acafb32b.wav) |

Parâmetros das três: Seed Audio, clone JON VLOGS, caixa normal, `speech_rate 0`, `loudness_rate +10`, `pitch_rate 0`.

**A regra dos 9 segundos atravessa o corte de tempo.** Entra nos dois últimos segundos do 02B, por cima do retrovisor balançando, corre pelo 03 inteiro e termina dentro do 04. A voz continua enquanto a imagem já pulou cinco horas — proposital.

Total da narração: **15,9s**, contra 18,3s da versão única antiga. A divisão resolveu sozinha a decisão que estava aberta sobre a duração.

O arquivo antigo de 18,3s (`hf_20260901_035745_cb78a683`) e as duas alternativas curtas estão **descartados**.

---

## JON VLOGS — demais falas
Clone: `61c5c1df-7a11-409d-a163-bc772a94734e`

| # | Plano | Fala | Dur. | Como usar | Arquivo |
|---|---|---|---|---|---|
| 02 | 01 | "Chat, o que tá acontecendo?! Esse desafio tá indo longe demais!" | 3,94s · volume +40 | **Change Voice** | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_045839_0014aac9-9e5e-4950-8a2e-8640354df10c.wav) |
| 03 | 05 | "Se for roubo, eu tô ao vivo, hein." | 1,8s | **Change Voice** | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_9bb65484-5c95-45cf-818d-61b845cce4ab.wav) |
| 04 | 06 | "Para! Para o carro! Tem gente aqui atrás!" | 4,0s | **Change Voice** | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_5296958e-3bbc-436a-891e-2c03bc37f383.wav) |
| 05 | 11 | "Cê é louco?! Não compensa, não compensa!" | 2,6s | **Change Voice** | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_5e450bed-af3c-43d1-94e8-e2a26d966909.wav) |
| 06 | 12 | "Caraca." | 1,9s | **Change Voice** | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035745_696fcfe6-299a-4f32-856a-87bb7e0c6667.wav) |
| 07 | 13 | "Cê roubou esse carro?" | 1,6s | **Change Voice** | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_32ece4f2-d7f4-47b5-a368-605474f36f02.wav) |
| 08 | 13 | "Então era cê dirigindo esse tempo todo?" | 3,1s | **Change Voice** | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_9a3d012a-f29b-405f-b95f-3cade6d565c3.wav) |

As falas 04 e 05 estão escritas em caixa alta nos arquivos antigos e por isso têm pausa antes das palavras maiúsculas. **Vale regerar as duas em caixa normal**, do mesmo jeito que fizemos com a do plano 01.

---

## CORINGA V3
Clone: `31a87b00-24e6-4360-9e5a-59f071606ad1`

| # | Plano | Fala | Dur. | Como usar | Arquivo |
|---|---|---|---|---|---|
| 09 | 14 | "Se for roubo, eu tô ao vivo, hein." | 2,1s | **Dublar direto** — ninguém aparece | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_d027ac7e-de4e-4f44-bc38-d5e22b12f245.wav) |

Abafe na edição: corta os agudos e deixa o grave, pra soar através da chapa.

---

## MOTORISTA — voz ainda não definida

| # | Voz | Fala | Arquivo |
|---|---|---|---|
| 10 | Isla (A) | "Roubei." | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_9bb5166c-d0ef-42a1-b6c8-264ff3a3f103.wav) |
| 11 | Maeve (B) | "Roubei." | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_6a06027f-cc13-4c0d-a03e-7a07af587648.wav) |
| 12 | Isla (A) | "Aham." | [baixar](https://d8j0ntlcm91z4.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/hf_20260901_035744_0160654a-ed40-48d3-a9e2-1f20c8c227d7.wav) |

Ela tem duas falas no episódio inteiro e as duas são o ponto de virada do final. Se nenhuma soar brasileira, o certo é clonar a voz de alguém.

---

## Como medir duração daqui

O container e a VM do mac não alcançam o CDN do Higgsfield. O caminho que funciona é decodificar no navegador dele: abrir uma aba qualquer, `fetch` do wav, `AudioContext.decodeAudioData`, e ler `duration` mais o trecho sem silêncio. Foi assim que saíram os 4,67 · 2,25 · 9,0.
