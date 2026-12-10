# Episódio 1 — "O Porta-Malas" · corte final

Documento vivo: https://claude.ai/code/artifact/2255b610-bd52-4c44-a8b4-6f1448fefa59
Prompts: https://claude.ai/code/artifact/b3bc9975-7de7-42e7-aaaf-045a9718db78

## Números
- **16 planos · 78,5 segundos** no corte (era 14 / 66s, antes 21 / 105s)
- Cresceu porque planos foram divididos para ganhar confiabilidade: 02 virou 02 + 02B, 13 virou 13 + 13B
- Se precisar encurtar, os candidatos são o **plano 04** e o **plano 10**. Nenhum carrega informação obrigatória.
- Regra: gera com folga, corta curto na edição
- Três planos não podem ser cortados: **01** (abertura), **05** (a frase), **09** (câmera de jogo, capa)

## Linha do tempo — A HORA SAIU DO ROTEIRO (decisão de 01/09)
O `estacionamento.png` é uma **cobertura à beira-mar no fim de tarde**, e placa manda mais que texto: pedir sol de meio-dia ali não funciona, e a primeira geração do 02B provou.

Decisão do Eduardo: **o card diz só "ANTES", sem número de horas.** O episódio inteiro fica em luz dourada, o que amarra estacionamento, avenida e rua da parada numa paleta só. Ninguém conta as horas.

Consequências já aplicadas: planos 02, 02B, 03 e 04 reescritos para luz baixa e laranja; o header do 04 deixou de ser "Hora 5" e virou "Muito tempo depois"; o texto do 04 não diz mais "cinco horas".

## Estados por plano
- Estado 1: planos 02, 02B, 03
- Estado 2: planos 04, 05, 06 (início)
- Estado 3: planos 01, 06 (fim), 07 a 13B
- **A abertura (plano 01) é estado 3** — é flash-forward

## Narração — refeita em três arquivos (ver `falas-episodio-1.md`)
> 02 · "Fala galera, aqui é o Jon Vlogs. Hoje eu vou me trancar no porta-malas desse carro." — 5,62s, loudness +60
> 02B · "Comprei ele semana passada, só pra isso." — 2,08s, loudness +45
> voz off · "A regra é uma: quinhentas mil pessoas assistindo ao mesmo tempo. Bateu, eu saio. Não bateu, eu durmo aqui." — 5,97s, loudness +40

Narra só no começo. A voz off da regra entra na cauda do 02B, corre pelo 03 e termina no primeiro segundo do 04.

## Frase da série (travada)
> "Se for roubo, eu tô ao vivo, hein."
Vírgula, sem reticências. Plano 05 (Jon) e plano 14 (Coringa).

## Plano 02 e 02B — a divisão
**02** é a tela do celular: selfie na mão, a Cybertruck ocupando o fundo inteiro atrás dele, polegar por cima do ombro em "desse carro" (aos 4,6s). **02B** é câmera fixa em tripé a oito metros, corte seco, onde a Cybertruck sai pela direita em 2,8s e revela o sedan preto.

**O retrovisor virou estado, não queda.** Na primeira geração ele caiu no chão com o cabo esticado no asfalto, apesar de estar proibido por escrito. O modelo não simula objeto pequeno pendurado por fio. Agora o carro é **revelado já quebrado**, com o retrovisor pendurado contra a porta e balançando desde o primeiro frame em que aparece. Mesma piada, zero física.

Ele nunca olha nem encosta na Cybertruck — a piada é do espectador, não do personagem.

## Plano 13 e 13B — a divisão
13 é plano fixo a cinco metros com as três falas. 13B é câmera deitada dentro do bagageiro vazio olhando pra cima, o "Aham" e a tampa fechando na lente. Corte seco entre os dois.
O take único original está descartado: entrar, descer e virar pra cima é o movimento que o modelo funde, e não dá pra ancorar com `end_image` porque o plano acaba no preto.

## Vozes
- JON VLOGS · `61c5c1df-7a11-409d-a163-bc772a94734e`
- CORINGA V3 · `31a87b00-24e6-4360-9e5a-59f071606ad1`
- **A voz da motorista continua em aberto** — Isla e Maeve geradas, nenhuma escolhida.

## Pasta de referências
`Desktop / GTA 6 - SERIE` no mac do Eduardo (pasta conectada).

- `jhon vlogs/` — corpo inteiro, 5 expressões, os 3 estados recortados
- `lucia/` — POSE 1, 2, 3, rosto, mãos no volante
- `carros/` — `carro do jhon` (sedan preto, bagageiro fechado), viatura, Uno em 3 poses, Cybertruck em 3 ângulos
- `cenarios/` — estacionamento (cobertura, hora dourada), bagageiro por dentro, `onde vai parar`, `PLACA perseguicao - com sirene`, `perseguicao - REF LIMPA.mp4`
- `VOZES/FALAS/` — os wavs

**Pendências de arquivo:**
- `carros/policia gta.png` ainda é grade de 3 vistas. Recortar antes do plano 10.
- Não existe placa do carro com o **bagageiro aberto**. Está escrito nos prompts que abre, mas confira no rascunho do 02B.

## Regras que não mudam
- Ordem posicional das referências: @Image1 cenário · @Image2 corpo · @Image3 rosto · @Image4 objeto
- **Sempre anexar as referências do Jon.** Sem elas o modelo inventa outra pessoa — aconteceu no primeiro 02B.
- Grade numa imagem só duplica personagem — sempre recortar
- **A placa manda mais que o texto.** Luz, hora do dia, estado da rua e cor do carro vêm da imagem. Se o texto discordar, o texto perde. Corrija a imagem.
- **Evento de física pequeno não se pede, se declara como estado.** Objeto caindo, pendurado, balançando: descreva a situação já formada.
- Texto (chat, contador, POLÍCIA, adesivo) é camada de motion, nunca gerado
- **A fala vai no prompt**, com `generate_audio` ligado, e depois Change Voice com o clone
- Fala nunca em caixa alta, e nunca com exclamação depois de palavra curta — os dois viram pausa
- `loudness_rate` é interpretação, não volume: baixo dá leitura morna e fim que sobe; alto dá energia e fim que cai
- Movimento de câmera sem `end_image` precisa de corpo físico (câmera parafusada) ou tem que acabar junto com o clipe
- Nenhuma música em nenhum momento
- Nada da Rockstar; etiqueta "Ficção feita com IA · não é gameplay oficial"
