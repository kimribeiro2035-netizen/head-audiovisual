---
tags: [futurecut, versao, conversa, youtube, gox, enquadramento, legenda, vod]
data: 2026-11-25
---

# FutureCut 0.9.0 a 0.9.5 (25/11): a live de conversa da GO-X

Continua [[futurecut-0.8.7-0.8.13]].

**Pedido do Eduardo (25/11, 18h32):** "future cut assiste essa live da gox e faz corte sobre assuntos importantes. o thiago que ta falando la". A live era "Black Friday do investidor · A primeira live da GO-X", no YouTube.

**Às 18h57 ele completou:** "nao é pra postar nada so cortar" e "se foi postado pode apagar".

## Postagem: nada saiu
- Conferido às 19h: nenhum corte da GO-X foi postado. Eram 0 postagens no dia, a fila estava vazia e a postagem automática estava desligada desde 23/11.
- O robô do TikTok @futuregamesbr_ ainda estava ligado, sem nada na fila, e foi desligado.
- Desde então estão desligados os robôs do TikTok, do YouTube e do Instagram, e também a postagem automática. Só voltam se o Eduardo pedir.

## 0.9.0: modo conversa na live (perfil Conversa)
- Na live de perfil Conversa, quem acha o corte é um editor: a IA no chip (Qwen3-8B).
- A cada 90 s de fala nova, ele lê as frases desde o fim do último assunto, até 4 min para trás. Escolhe um trecho de 30 a 90 s com um assunto importante e escreve o título.
- Não tem corte por pico de chat nem de som.
- O corte termina no fim de uma frase. Se a ideia ainda pode continuar (encosta no fim do que foi ouvido), ela fica para a próxima leitura.
- O título de conversa não promete retorno: GARANTIDO, SEM RISCO, RENDA PASSIVA, LUCRO CERTO e FIQUE RICO são barrados. Número só entra se foi falado.
- **Medida no Mac:** cerca de 35 s por leitura, com 31 a 63 frases (leitura ~58 tok/s, escrita ~8 tok/s).

## 0.9.1: gravar live do YouTube
- O YouTube não entrega mais vídeo e áudio juntos na live: o erro era "Requested format is not available". O streamlink também falhava, com erro de ID3v2.
- Agora o yt-dlp acha o manifesto e o app escreve uma lista com uma variante de 1080p e o áudio dela. O ffmpeg grava essa lista.

## 0.9.2: enquadramento "palco" e legenda
- **Corte de conversa com uma pessoa:** em cima fica uma faixa escura com o título. Embaixo vai o recorte da altura toda, que segue o rosto.
  - O recorte fica parado enquanto o rosto está perto do meio e anda junto quando a pessoa anda.
  - Antes, o título tapava o rosto do Thiago, e o recorte fixo perdia ele quando ele ia até a TV.
- **Cena sem ninguém** (slide, vinheta): vai o quadro inteiro abaixo da faixa.
- **Legenda:** dinheiro e porcentagem saem juntos ("R$1.000", "2,8%"). Antes aparecia "R $1 .000".
- **Começo da gravação:** um corte que começava antes da gravação ficava 3 min esperando. Agora conta a partir do primeiro pedaço gravado.

## 0.9.3: conversa por link (vídeo que já acabou)
- Projeto por link com perfil Conversa:
  - não baixa o chat;
  - transcreve a fala inteira;
  - o mesmo editor da live lê em janelas de 4 min, sempre começando no fim do último assunto;
  - não procura facecam.
- **Medida no começo da live da GO-X (39,5 min):**
  - áudio: 38 s;
  - transcrição: 9,4 min;
  - editor: 9,7 min (cerca de 20 leituras);
  - resultado: 13 cortes.

## 0.9.4 e 0.9.5
- "Goex" vira "GO-X" no título e na legenda (lista de marcas em `ganchos.MARCAS`).
- Quando o yt-dlp falha ao baixar o vídeo inteiro, o motivo aparece no erro. Antes o erro só dizia "não conseguiu".
- **Crédito no vídeo do YouTube:** sai pelo @ do canal, como "youtube.com/@goxinvestimentos". Se o canal não tem @, sai sem crédito. Antes saía "youtube.com/@GO-X | Ecossistema de Negócios".

## O que aconteceu na live
- A live foi das 18h12 às 19h01 (49 min).
- **Gravação ao vivo:** começou às 18h51, depois dos consertos da 0.9.0 e da 0.9.1. Pegou os últimos 10 min e rendeu 5 cortes (projeto `20261125-185156-49c5`, sem crédito no vídeo).
- **Começo da live (0:00 a 39:32):** veio da gravação que fica no YouTube e rendeu 13 cortes (projeto `20261125-192050-b498`, "Black Friday do investidor · começo da live (0:00 a 39:32)"). Os primeiros 9 min quase não tinham fala.
- **Download pelo FutureCut:** falhou. O vídeo de 1080p baixou inteiro, mas o áudio parou em 3 MB.
  - O vídeo foi juntado ao áudio que já tinha sido baixado para a transcrição. Isso foi feito no Linux do Cowork, sem baixar de novo.
  - Depois o FutureCut cortou os trechos desse arquivo (`_video/fonte.mp4`).
- Todos os 18 cortes foram refeitos com o palco, a legenda corrigida e o crédito novo. Terminou às 20h15 e foi conferido.
- Às 20h17 o Eduardo recebeu a prancha com as capas dos 18 cortes, a lista e os pontos de atenção.

| # | Minuto da live | Título | Duração |
| --- | --- | --- | --- |
| 1 | 11:09 | MUDANÇA DE COMPORTAMENTO DO CONSUMIDOR EM 2024 | 38 s |
| 2 | 13:42 | MERCADO DE LUXO BUSCA INVESTIMENTO INTELIGENTE | 61 s |
| 3 | 20:04 | COMO FUNCIONA A OPERAÇÃO GO-X E LUCROS | 36 s |
| 4 | 23:44 | CAPTAÇÕES EXCLUSIVAS PARA A LIVE | 54 s |
| 5 | 26:46 | COMO É DIVIDIDO O LUCRO DA MENSALIDADE | 33 s |
| 6 | 27:19 | RESULTADO DE UM INVESTIMENTO EM 30 DIAS | 34 s |
| 7 | 29:43 | TEMPO PARA RECEBER PRIMEIRA RENTABILIDADE | 33 s |
| 8 | 30:26 | COMO A GO-X CALCULA DESVALORIZAÇÃO DE CARROS | 46 s |
| 9 | 31:15 | CARROS DE 2 ANOS PERDEM 13% DE VALOR | 61 s |
| 10 | 32:16 | COMO A GO-X OPERA COM VEÍCULOS E INVESTIDORES | 52 s |
| 11 | 34:29 | GARANTIA DO INVESTIMENTO COM VEÍCULO | 52 s |
| 12 | 36:57 | INVESTIR E TER RETORNO EM 2027 E 2028 | 61 s |
| 13 | 38:41 | COMO É DISTRIBUÍDO O LUCRO NA GO-X | 29 s |
| 14 | 39:30 | CONDIÇÕES ESPECIAIS PARA INVESTIR EM CARRO DE LUXO | 41 s |
| 15 | 40:12 | NÃO EXISTE MAGIA, O NEGÓCIO É TRANSPARENTE | 29 s |
| 16 | 41:48 | INVESTIMENTO DE 2,8% COM R$25.000 | 30 s |
| 17 | 43:08 | RENDO 2,8% AO MÊS COM R$25 MIL | 32 s |
| 18 | 46:01 | INVESTIMENTO EM LOJA DE GRANDE PORTE | 46 s |

Os títulos 2 e 9 foram reescritos sozinhos pelo melhorador de títulos do FutureCut depois da montagem. Antes eram "COMO O MERCADO DE LUXO USA O CAPITAL DO INVESTIDOR" e "CARROS DE 2 ANOS DESVALORIZAM 9% A 13%".

## Pontos de atenção
- **Títulos que falam de rendimento ou garantia:** o 6, o 11, o 12 e principalmente o 17 ("RENDO 2,8% AO MÊS COM R$25 MIL").
  - Revisar antes de qualquer postagem, porque é oferta de investimento. Ver CDC art. 30, CVM e as regras de anúncio do Meta.
  - "RENDO" na primeira pessoa soa como promessa.
- **Gráficos da live:** o QR code "Reserve sua franquia GO-X" e a faixa "condição especial está aberta" aparecem embaixo dos cortes 16 a 18. A área da legenda do TikTok cobre boa parte.
- **Capas:** nos cortes 5, 6 e 14, a capa pegou a câmera que mostra a TV com os números, não o rosto.
- **Quem fala:** no projeto por link, o editor recebeu o nome do canal ("GO-X | Ecossistema de Negócios"). Na live ao vivo, recebeu "Thiago".

## Pendências
- **O Eduardo escolhe o que postar.** O robô não posta nada.
- **Apagar o que não for necessário** (precisa de permissão para apagar):
  - os arquivos de vídeo do projeto por link: `_video/fonte.mp4` (870 MB), `fonte.f137.mp4` (824 MB) e o áudio pela metade. Foi oferecido ao Eduardo às 20h17;
  - os arquivos temporários vazios na pasta do app (`*_08x.py`, `*_09x.py`).
- **Ideia:** a live ao vivo poderia gravar desde o começo do DVR do YouTube quando é aberta depois que a live começou. Hoje ela começa no ponto em que está.
