---
tags: [imobiliario, cliente/gox, projeto-3d, carros, retomada]
criado: 2026-10-06
atualizado: 2026-10-20
fonte: claude-project-vmf
chat: IMOBILIARIO - VFX
---

# GoX Loja Externa 3D — carros reais

Os carros 3D do projeto e como eles entram na página **GoX Loja Externa 3D** (https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg). Aqui fica o que está na página, de quem é cada modelo, sob qual licença, como os arquivos são convertidos e como pôr, trocar ou tirar um carro.

Volta para [[gox-loja-externa-3d-como-foi-feito]] · o que a página mostra: [[gox-modelo-3d-loja]] · código: [[gox-loja-externa-3d-codigo]].

## O que mudou em 20/10/2026 (versão 20)

Pedido do Eduardo, com a tela da biblioteca do Altera Garage aberta: "pode adicionar todos os carros da biblioteca no projeto e retire todos os outros carros genericos".

- **Doze carros novos**, os que entraram na biblioteca do Altera Garage depois de 06/10: Range Rover Sport 2018, Jeep Grand Commander 2021, Porsche Cayenne Turbo GT 2022, Porsche Macan 2020, Porsche Taycan, Ferrari Purosangue 2023, Audi R8 V10 GT RWD 2023, Audi R8, Porsche 718 Spyder RS, Porsche 718 Boxster T 2019, BMW Série 3 2023 e BMW M2 (G87) ADRO. A página passa a ter **30 modelos da frota mais o 911 Carrera S** do cliente.
- **Fim do carro genérico.** Os 147 carros do trânsito eram volumes simples. Agora cada um é um modelo da frota, na versão leve, com a pintura do modelo. Todos os 30 modelos rodam no trânsito. Os que não estão expostos em nenhuma vaga aparecem mais vezes.
- **Sem arquivo, vaga vazia.** Quando o arquivo de um modelo não chega, a vaga fica vazia e o trânsito fica fora de cena. O volume simples de antes saiu da loja, dos showrooms e do estacionamento.
- **Novas vagas.** O showroom do fundo passou de seis para sete carros. O GT3 RS e a F40, que tinham saído da loja quando ela virou a do kit V20, voltaram à exposição no showroom da avenida.
- Ficaram no projeto, fora da biblioteca do Altera Garage, o BMW M3 GTR (E46) e a Ferrari 550 Barchetta: hoje só no trânsito. Saem se o Eduardo pedir.
- Os arquivos dos doze vieram da própria página do Altera Garage (https://claude.ai/artifact/5TAYUnydtdBHZ2nLXE3cek, `models/*.p1.txt` e `models/index.json`). Este chat só leu: não publicou nada lá.

## 1. O que está na página (versão 20)

Os 31 modelos, na ordem da lista de carros da página. "Trânsito" quer dizer que o modelo só aparece andando. Todos os outros também rodam no trânsito.

| Nº | Carro | Onde | Código do modelo | Medidas no modelo (m) | Triângulos de perto | De longe | Arquivo de perto | Autor do modelo 3D | Licença |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Porsche 911 Carrera S (992.2) · 2025 | Loja, vaga da frente do kit; cópias laranja (entrega) e azul (pista) | `porsche-911-carrera-s-2025` | 4,59 × 2,03 × 1,30 | 67.883 | 7.8 mil | 2.2 MB | Comprado pelo Eduardo no 3DExport | Licença do 3DExport |
| 2 | Ferrari SF90 XX Stradale · 2023 | Loja, vaga do fundo do kit | `ferrari-sf90-xx-stradale` | 4,84 × 2,31 × 1,22 | 114.278 | 5.510 | 4.3 MB | [Ddiaz Design](https://sketchfab.com/3d-models/2023-ferrari-sf90-xx-stradale-2c80c667232544649328cf3589921bcd) | CC BY 4.0 |
| 3 | Porsche 911 GT3 RS (992) · 2022 | Showroom da avenida | `porsche-911-gt3-rs-992` | 4,58 × 2,03 × 1,41 | 111.044 | 6.500 | 3.9 MB | [Black Snow](https://sketchfab.com/3d-models/porsche-gt3-rs-e738eae819c34d19a31dd066c45e0f3d) | CC BY 4.0 |
| 4 | Ferrari F40 · 1987 | Showroom da avenida | `ferrari-f40` | 4,40 × 2,05 × 1,14 | 99.682 | 7.909 | 2.4 MB | [Black Snow](https://sketchfab.com/3d-models/ferrari-f40-52a66c41cfcd4f999fb1b1c49bf24d70) | CC BY 4.0 |
| 5 | Porsche 718 Spyder RS · 2023 | Showroom da avenida | `porsche-718-spyder-rs` | 4,44 × 2,01 × 1,27 | 106.009 | 6.308 | 3.7 MB | [Mona x Supercars](https://sketchfab.com/3d-models/porsche-718-boxster-spyder-rs-1a87f610bb854c6395ed8b03ba8e1965) | CC BY 4.0 |
| 6 | Tesla Cybertruck | Showroom do fundo, atravessada | `tesla-cybertruck` | 5,72 × 2,13 × 1,84 | 7.664 | 3.380 | 0.5 MB | [hashikemu](https://sketchfab.com/3d-models/tesla-cybertruck-657e71b3e2ad468196668e9c9df708fb) | CC BY 4.0 |
| 7 | Ferrari Purosangue · 2023 | Showroom do fundo | `ferrari-purosangue-2023` | 4,97 × 2,18 × 1,58 | 102.888 | 6.091 | 4.0 MB | [Ddiaz Design](https://sketchfab.com/3d-models/2023-ferrari-purosangue-541dc84c37174356a7b0efd44904593d) | **CC BY-NC-SA 4.0** |
| 8 | Porsche Taycan | Showroom do fundo | `porsche-taycan` | 4,93 × 2,17 × 1,44 | 101.730 | 6.184 | 2.4 MB | [Mikhail Hamanovich](https://sketchfab.com/3d-models/porshe-taycan-c6004141452e4d3ab048bf0fee52666d) | CC BY 4.0 |
| 9 | Porsche 911 Targa 4S (992) · 2021 | Showroom do fundo | `porsche-911-targa-4s-992` | 4,51 × 2,03 × 1,30 | 100.224 | 5.439 | 2.9 MB | [Outlaw Games](https://sketchfab.com/3d-models/porsche-911-597734ea90bc472fb52d937feed3af14) | **CC BY-NC 4.0** |
| 10 | Audi R8 V10 GT RWD · 2023 | Showroom do fundo | `audi-r8-v10-gt-rwd-2023` | 4,49 × 2,04 × 1,25 | 103.131 | 6.260 | 3.8 MB | [007](https://sketchfab.com/3d-models/2023-audi-r8-coupe-v10-gt-rwd-351ad9c438fd49289d136e4679943f52) | CC BY 4.0 |
| 11 | Chevrolet Corvette Stingray (C7) · 2014 | Showroom do fundo | `chevrolet-corvette-stingray-c7` | 4,47 × 2,16 × 1,26 | 103.318 | 5.390 | 2.6 MB | [Harri3D](https://sketchfab.com/3d-models/corvette-stingray-edabade6d6074197ba73a52809e398a4) | CC BY 4.0 |
| 12 | Porsche 911 Carrera 4S (991) · 2013 | Showroom do fundo | `porsche-911-carrera-4s-991` | 4,39 × 1,98 × 1,26 | 103.857 | 5.481 | 2.9 MB | [Karol Miklas](https://sketchfab.com/3d-models/free-porsche-911-carrera-4s-d01b254483794de3819786d93e0e1ebf) | CC BY-SA 4.0 |
| 13 | Land Rover Range Rover Sport · 2018 | Estacionamento, 1ª vaga | `land-rover-range-rover-sport-2018` | 4,84 × 2,16 × 1,80 | 100.391 | 5.465 | 2.9 MB | [diw3d](https://sketchfab.com/3d-models/range-rover-sport-2018-d1fe581b3baf4af89275e9aa9a1392e2) | CC BY 4.0 |
| 14 | Jeep Grand Commander · 2021 | Estacionamento, 2ª vaga | `jeep-grand-commander-2021` | 4,88 × 2,14 × 1,72 | 102.909 | 5.504 | 3.4 MB | [Ddiaz Design](https://sketchfab.com/3d-models/2021-jeep-grand-commander-k8-10ce4861ef62411183c185ca1998d1c2) | **CC BY-NC-SA 4.0** |
| 15 | Land Rover Defender 110 | Estacionamento, 3ª vaga | `land-rover-defender-110` | 4,55 × 2,27 × 2,30 | 104.715 | 5.718 | 3.8 MB | [meeww](https://sketchfab.com/3d-models/land-rover-defender-110-5773ec04488b46148816b5f7a9f3f44f) | CC BY 4.0 |
| 16 | Porsche Cayenne Turbo GT · 2022 | Estacionamento, 4ª vaga | `porsche-cayenne-turbo-gt-2022` | 4,94 × 2,19 × 1,63 | 101.205 | 6.412 | 4.0 MB | [Ddiaz Design](https://sketchfab.com/3d-models/2022-porsche-cayenne-turbo-gt-74fbea5a4dfc4197839fdd2bf654369a) | **CC BY-NC-SA 4.0** |
| 17 | Tesla Model 3 · 2018 | Eletroposto, 1ª baia | `tesla-model-3-2018` | 4,72 × 2,20 × 1,42 | 102.478 | 6.031 | 3.3 MB | [Ameer Studio](https://sketchfab.com/3d-models/tesla-2018-model-3-5ef9b845aaf44203b6d04e2c677e444f) | CC BY 4.0 |
| 18 | Tesla Roadster · 2020 | Eletroposto, 2ª baia; um vermelho chega para recarregar na 3ª | `tesla-roadster-2020` | 4,63 × 1,89 × 1,18 | 123.737 | 5.617 | 3.4 MB | [metarex.4d](https://sketchfab.com/3d-models/tesla-roadster-2020-1fbf29e297bd4a17ac39a00a378441d8) | CC BY 4.0 |
| 19 | Porsche Macan · 2020 | Trânsito: o cliente da R. Musas, que estaciona na 6ª vaga | `porsche-macan-2020` | 4,72 × 2,05 × 1,58 | 100.000 | 5.497 | 3.9 MB | [tonielpro520](https://sketchfab.com/3d-models/2020-porsche-macan-14e73d3348d44fabb01ced4aa60c7db6) | CC BY 4.0 |
| 20 | BMW M3 (E30) · 1986 | Trânsito: o cliente da avenida, que estaciona na 5ª vaga | `bmw-m3-e30` | 4,32 × 1,85 × 1,34 | 99.994 | 5.871 | 3.1 MB | [Martin Trafas](https://sketchfab.com/3d-models/free-bmw-m3-e30-ac3c7013434e403e8faff87948caf422) | CC BY 4.0 |
| 21 | Porsche 911 Turbo (930) · 1975 | Trânsito | `porsche-911-930-turbo-1975` | 4,29 × 1,91 × 1,64 | 100.100 | 5.672 | 3.9 MB | [Lionsharp Studios](https://sketchfab.com/3d-models/free-1975-porsche-911-930-turbo-8568d9d14a994b9cae59499f0dbed21e) | CC BY 4.0 |
| 22 | Ferrari 550 Barchetta Pininfarina · 2000 | Trânsito (fora da biblioteca do Altera Garage) | `ferrari-550-barchetta` | 4,52 × 2,17 × 1,19 | 100.490 | 5.538 | 4.2 MB | [E. K.](https://sketchfab.com/3d-models/ferrari-550-barchetta-2000-azzurro-hyperion-45f7f9a0276a465fa44156b02b4fddd8) | **CC BY-NC 4.0** |
| 23 | Chevrolet Corvette (C7) · 2014 | Trânsito | `chevrolet-corvette-c7` | 4,49 × 2,15 × 1,24 | 127.015 | 7.429 | 3.9 MB | [Martin Trafas](https://sketchfab.com/3d-models/chevrolet-corvette-c7-2b509d1bce104224b147c81757f6f43a) | CC BY 4.0 |
| 24 | BMW M3 GTR (E46) Street · 2001 | Trânsito (fora da biblioteca do Altera Garage) | `bmw-m3-gtr-e46` | 4,56 × 1,99 × 1,32 | 77.440 | 5.649 | 3.2 MB | [E. K.](https://sketchfab.com/3d-models/bmw-m3-gtr-e46-street-acschnitzer-blackedition-7f060f9d44b74c34a5184399a6cfc6d7) | **CC BY-NC 4.0** |
| 25 | Land Rover Range Rover Sport · 2016 | Trânsito | `land-rover-range-rover-sport-2016` | 4,88 × 2,32 × 1,79 | 105.237 | 5.532 | 2.7 MB | [Ken Davie](https://sketchfab.com/3d-models/2016-custom-land-rover-range-rover-sport-54b717eea6ab44f9820736cbbc4dd566) | CC BY-SA 4.0 |
| 26 | Land Rover Defender 90 | Trânsito | `land-rover-defender-90` | 3,68 × 1,79 × 1,92 | 58.607 | 5.268 | 1.8 MB | [kekis69](https://sketchfab.com/3d-models/land-rover-defender-90-lowpoly-88e5f30687ec4d508cebafa876e014d6) | CC BY 4.0 |
| 27 | BMW M4 (F82) · 2014 | Trânsito | `bmw-m4-f82` | 4,70 × 2,03 × 1,43 | 126.216 | 8.244 | 4.6 MB | [Black Snow](https://sketchfab.com/3d-models/bmw-m4-f82-8e87379f40fd40dcac0a751e22c1a188) | CC BY 4.0 |
| 28 | Audi R8 | Trânsito | `audi-r8` | 4,57 × 2,38 × 1,28 | 101.890 | 5.600 | 2.3 MB | [wallon](https://sketchfab.com/3d-models/audi-r8-e17e438f076f4427a58d93aa779edaed) | CC BY 4.0 |
| 29 | BMW Série 3 · 2023 | Trânsito | `bmw-serie-3-2023` | 4,73 × 2,06 × 1,45 | 108.837 | 9.258 | 2.7 MB | [solid3DDD](https://sketchfab.com/3d-models/2023-bmw-3-series-82534fdddd7e46e4bdb202d6c1d3c0e7) | CC BY 4.0 |
| 30 | BMW M2 (G87) ADRO · 2023 | Trânsito | `bmw-m2-g87-adro` | 4,68 × 2,08 × 1,42 | 104.797 | 6.303 | 4.8 MB | [Ddiaz Design](https://sketchfab.com/3d-models/2023-bmw-m2-g87-adro-carbon-fiber-aero-body-kit-8cfd37cb5dd14596b88037f88293a96d) | CC BY 4.0 |
| 31 | Porsche 718 Boxster T · 2019 | Trânsito | `porsche-718-boxster-t-2019` | 4,38 × 1,99 × 1,26 | 104.729 | 6.213 | 4.2 MB | [Ddiaz Design](https://sketchfab.com/3d-models/2019-porsche-718-boxster-t-5ab56c0a7666450cabb59d5e44539a12) | **CC BY-NC-SA 4.0** |

A largura inclui os espelhos. O Audi R8 do autor wallon é uma versão de carroceria alargada: por isso os 2,38 m.

Notas dos arquivos de 06/10 (continuam valendo):

- **SF90 XX Stradale:** o arquivo traz a pintura em cinza neutro. Na página entrou em vermelho; os detalhes laranja são do arquivo.
- **911 Turbo (930):** a pintura do arquivo é um cinza-chumbo metálico com uma camada de poeira por cima. A camada de poeira saiu.
- **Defender 110:** o arquivo trazia um segundo carro coberto por uma capa. Ficou só o Defender.
- **Defender 90:** é um modelo de poucos polígonos, com boa parte da lataria virada para dentro. Por isso todos os materiais dos carros valem dos dois lados.
- **Cybertruck:** modelo feito sobre o protótipo de 2019 (entre-eixos 3,74 m). Ficou na escala do autor. Tem 5,72 m: de frente para o vidro não cabe na galeria de 5,5 m, por isso fica atravessada.
- **Roadster:** protótipo sem medidas oficiais. Ficou na escala do autor.
- **Range Rover Sport 2016:** versão personalizada pelo autor do modelo (para-choques e rodas).
- **M3 GTR (E46):** o nome do arquivo diz "BlackEdition": o carro é preto.

Notas dos doze de 20/10:

- **Cores:** cada um entrou na cor do arquivo, a mesma da biblioteca do Altera Garage (Macan verde, Spyder RS azul, Boxster T e Purosangue vermelhos, R8 cobre, Grand Commander e M2 brancos, Range Rover Sport 2018 preto).
- **Escala:** todos pelo entre-eixos do carro de verdade.
- **Audi R8 (wallon):** as rodas da frente vêm esterçadas no arquivo (33°) e continuam assim.
- **M2 ADRO:** com o kit aerodinâmico de fibra de carbono da ADRO, que é o que o arquivo traz.

## 2. Como os carros aparecem

Cada modelo tem duas versões:

- **Leve:** de 5 a 9 mil triângulos, três malhas (pintura, partes escuras, luzes). Todas vêm num arquivo só, `modelos/frota-lo.js` (5,4 MB), pedido quando a página abre. É o que se vê de longe e é o trânsito inteiro.
- **Detalhada:** o modelo como o autor fez, reduzido para perto de 100 mil triângulos: um material da página para cada material do arquivo, com a cor, o brilho, as texturas e a luz própria dele. É um arquivo por modelo, `modelos/<código>.js`, de 0,5 a 4,8 MB, pedido só quando um carro parado daquele modelo ocupa bastante tela.

Regras da troca (parte `p_frota.js`):

| Regra | Valor |
|---|---|
| Passa para a detalhada | Quando o carro, de lado, teria mais de 275 pixels de comprimento na tela e está no quadro |
| Volta para a leve | Abaixo de 235 pixels |
| Carros em detalhe ao mesmo tempo | Até 6; até 3 em tela pequena (lado menor abaixo de 600 pixels). Os maiores na tela ficam |
| Se o aparelho não acompanha | Quadros acima de 30 ms seguidos: sai um carro em detalhe por vez, até ficarem 2; depois a resolução desce |
| Modelos detalhados na memória | Até 8; até 4 em tela pequena. O que não aparece há mais tempo sai e é pedido de novo se voltar |
| Sem o arquivo leve (30 s de espera) | As vagas ficam vazias e não há trânsito. Não existe mais carro genérico |
| Sem o arquivo detalhado | O carro fica na versão leve |

**Trânsito (parte `p_traffic.js`, desde 20/10):**

- Os 147 carros do trânsito usam as versões leves. Cada modelo vira três malhas desenhadas por instância, ou duas quando a versão leve não tem luzes (Corvette C7, 911 Turbo 930, 718 Spyder RS, Cayenne Turbo GT e Purosangue). À noite, faróis e lanternas desses cinco são só os brilhos da página.
- Cada carro recebe um modelo por sorteio próprio, que não mexe no sorteio do resto da página: cada modelo aparece de 3 a 8 vezes. Os que não têm vaga entram duas vezes no sorteio. A pintura é a do modelo.
- Três carros que entram no lote têm modelo fixo (`TR_LOTE`): o cliente da R. Musas vem num Macan, o da avenida num M3 E30 e quem recarrega num Roadster vermelho. A 3ª baia do eletroposto fica entre o Roadster parado e o pilar do quiosque e só cabe um carro estreito. O Taycan, com 2,17 m, encostava no carregador.
- O carro da entrega continua sendo o 911 do cliente, em laranja.
- Só entram no desenho os carros que estão na rua naquele instante: de 30 a 33 ao longo do ciclo de 120 s. Isso dá de 180 a 210 mil triângulos.
- Faróis e lanternas à noite ficam na altura e na largura de cada modelo. A câmera de dentro do carro fica na altura do motorista daquele modelo. Em maquete e profundidade, o trânsito perde a cor, como antes.

Acabamento dos carros parados:

- **Pintura lisa:** a cor do arquivo com verniz por cima, a mesma receita do 911. O quanto ela é metálica vem do arquivo, limitado entre 0,2 e 0,6.
- **Pintura com textura** (carros com pintura desenhada): o material do autor, com o mesmo verniz.
- **Vidro e lente:** transparentes e bem polidos. Dá para ver o interior.
- **Rugosidade mínima de 0,12** no que não é vidro: há arquivos em que plástico e metal vêm com rugosidade zero, um espelho perfeito.
- **Pneus:** onde o pneu do arquivo era liso e pesado, foi refeito por revolução a partir do perfil dele.
- **Luzes dos carros parados:** apagadas, de dia e de noite. A luz que aparece é a que o autor pôs no material.
- **À noite:** um refletor por showroom ilumina os carros de frente, de fora da galeria (parte `p_light.js`, `showSpots`).

**Botão Carros** (parte `p_cars.js`): abre uma faixa com o nome do carro, a posição na lista, o lugar e o autor do modelo, e duas setas para passar de um carro ao outro. Lista os 17 carros parados da frota e o 911. Os que só andam se acompanham com um clique, como antes. A câmera escolhe sozinha de onde olhar: testa 16 ângulos em volta do carro, em seis combinações de altura e distância, e fica com o primeiro ponto de onde o carro aparece inteiro.

**Modo Fotos:** qualquer um dos 31 pode ser posto num ponto do terreno ([[gox-loja-externa-3d-fotos]]). Os doze novos entram sozinhos na lista.

**Créditos:** no painel da marca, em "Carros 3D: créditos", com o nome do modelo, o autor, a licença e o link de cada um. A lista sai dos modelos que de fato entraram na página. Cada arquivo publicado leva o crédito no comentário da primeira linha.

## 3. Licenças

O que cada arquivo declara. Não é parecer jurídico.

| Licença | Quantos | O que pede |
|---|---|---|
| CC BY 4.0 | 21 | Crédito ao autor e indicação de que o modelo foi modificado |
| CC BY-SA 4.0 | 2 (911 Carrera 4S, Range Rover Sport 2016) | O mesmo, e quem distribuir uma versão modificada do modelo usa a mesma licença |
| CC BY-NC 4.0 | 3 (BMW M3 GTR E46, Ferrari 550 Barchetta, 911 Targa 4S) | Crédito, e **uso não comercial** |
| CC BY-NC-SA 4.0 | 4 (718 Boxster T, Cayenne Turbo GT, Grand Commander, Purosangue) | Crédito, **uso não comercial** e mesma licença para versões modificadas |
| Licença do 3DExport | 1 (911 Carrera S) | Uso de quem comprou; o arquivo não pode ser redistribuído |

- **Os de uso não comercial:** em 06/10 o Eduardo respondeu "pode subir todos os carros" para os três primeiros. Os quatro de 20/10 entraram do mesmo jeito, com a licença à vista nos créditos, na faixa do carro e no modo Fotos ("não comercial: fora de anúncio"). Para montar a página sem nenhum deles: `SEM_NC=1 python3 build.py`. As vagas deles ficam vazias e eles saem do trânsito.
- **Arquivos com nomes internos de jogo:** de 06/10, SF90 XX Stradale (padrão dos carros do Forza), BMW M4, Ferrari F40 e 911 GT3 RS (padrão de mods do BeamNG) e Tesla Model 3 (padrão de mods de GTA). De 20/10, Cayenne Turbo GT, Purosangue, M2 ADRO, 718 Spyder RS e R8 V10 GT RWD, todos no padrão dos carros do Forza (`Geo_lodA`, `Reward`, `ManufacturerPlate`). O 718 Boxster T tem nomes de motor de jogo (`SK_`, `SM_`, `Ani_Wheel`). Estão publicados no Sketchfab como Creative Commons. Daqui não dá para provar a origem: se a malha saiu de um jogo, quem publicou não tinha como licenciar. Em 06/10 o Eduardo foi avisado e decidiu incluir.
- Nenhum emblema ou marca foi desenhado pelo Claude: tudo o que aparece nos carros vem dos arquivos.

## 4. Como os arquivos são convertidos

Pasta `frota/tools` do código. Precisa de Node 22 e de `npm install` dentro dela (gltf-transform, meshoptimizer, sharp).

```
cd frota
node tools/converter.mjs ../carros_in saida2 [código do modelo ...]
```

O que o conversor faz com cada arquivo:

1. Lê o GLB e aplica as transformações dos nós: sobra uma peça por material, em coordenadas do mundo. Desde 20/10 ele também lê os GLB comprimidos da biblioteca do Altera Garage (EXT_meshopt_compression, KHR_mesh_quantization, texturas WebP): o leitor registra o decodificador do meshoptimizer (`lib.mjs`).
2. Tira o cenário (chão, sombra, fundo) e o que a ficha manda tirar.
3. Corrige triângulos com a face trocada em relação à normal.
4. Dá um papel a cada material: pintura, vidro, lente, aro, pneu, pinça, disco, farol, lanterna, seta, cromo, plástico, interior, fundo, emblema, placa. Primeiro pelas regras da ficha, depois pelo nome do material, depois pelas propriedades (transparência, luz própria, verniz).
5. Acha as quatro rodas pela geometria: centro, raio, largura e esterço. Rodas esterçadas no arquivo continuam esterçadas na página; na biblioteca saem retas, com o ângulo anotado.
6. Vira o carro para a frente em +x e põe as rodas no chão, com o centro na origem.
7. Acerta a escala pelo entre-eixos do carro de verdade (ou pelo comprimento, ou mantém a do autor, conforme a ficha).
8. Gera três arquivos e uma ficha.

| Saída | Para quê | Como é |
|---|---|---|
| `<código>.glb` | Biblioteca, para outras ferramentas | Até cerca de 150 mil triângulos, materiais do autor com textura de cor de até 1024, nomes em inglês por papel (`paint`, `glass`, `rim`, `tire`, `caliper`, `brake_disc`, `headlight`, `taillight`), nós `body`, `hub_FL` → `wheel_FL` e os outros três, sem extensão obrigatória |
| `<código>-hi.glb` + `<código>-hi-tex.json` | A versão detalhada da página | Um material por material do arquivo, com o nome `m<N>_<papel>` e o papel em `extras.papel`; a pintura lisa vira a classe `pintura`; posições compactadas (`KHR_mesh_quantization`); as imagens vão à parte, no JSON |
| `<código>-lo.glb` | A versão leve da página e do trânsito | Malhas `lo_pintura`, `lo_escuro` e `lo_luz`, com a cor nos vértices; pneus por revolução |
| `<código>.json` | Ficha | Medidas, rodas, escala aplicada, cor da pintura, papéis de cada material, triângulos de cada saída, crédito |

A ficha de cada carro fica em `tools/carros.mjs`: arquivo, marca, modelo, ano, medidas reais, e só o que o automático não acerta (frente, peças a tirar, papéis forçados, cor). O crédito é lido do próprio GLB: o Sketchfab grava autor, licença, título e fonte no cabeçalho, e o Altera Garage manteve esse cabeçalho.

**Os doze de 20/10:** `carros_lib/decodifica.py` junta as partes base64 (`models/<arquivo>.pN.txt`) de cada modelo, confere o tamanho com o `models/index.json` do Altera Garage e grava o GLB em `carros_in3/`. Seis precisaram da frente na ficha (`frente: '+z'`): Boxster T, Spyder RS, Cayenne Turbo GT, R8 V10 GT, M2 ADRO e Purosangue, porque os faróis e as lanternas não têm nome reconhecível. O Macan saiu de trás para frente no automático e também ganhou `frente: '+z'`. As folhas de conferência ficam em `carros_lib/folha_novos_a.jpg`, `folha_novos_b.jpg` (de perto) e `folha2_novos.jpg` (de perto e de longe).

Outras ferramentas da pasta: `ver.html` e `ver.py` (visualizador de conferência), `folha2.py` e `folha3.py` (folhas com todos os carros, de perto e de longe), `materiais.py` (relatório dos materiais de um GLB), `frente.mjs` e `frente2.mjs` (onde estão frente e traseira de um GLB pelos nomes dos nós), `biblioteca.py` (monta a pasta da biblioteca).

O 911 Carrera S veio de um arquivo do Blender e tem conversor próprio, em `fontes/carro/converter.py`. Ele é o único com rodas que giram e esterçam na página.

## 5. Como a página carrega os modelos

- A hospedagem da página não serve arquivo `.glb`. Cada modelo vai como um arquivo `.js` com o GLB em texto (base64) dentro de uma variável, pedido por `<script>`. Funciona também com a página aberta do disco.
- As imagens não passam pelo leitor de GLB: vão como endereços `data:` e a página abre cada uma como imagem comum.
- Quando o modelo chega, `prepFrotaHi` liga as imagens aos materiais e dá o acabamento por papel. Antes de o carro aparecer, a página prepara os materiais dele na placa de vídeo (`renderer.compileAsync`), para o primeiro quadro não dar um tranco.
- O montador (`build.py`) lê `frota/saida2`, escreve `out/modelos/<código>.js` e `out/modelos/frota-lo.js` e põe no código a tabela `FROTA`. Desde 06/10 ele guarda essa tabela em `frota/tabela.json`. Sem a pasta `frota/saida2`, ele monta a página com a tabela guardada e não reescreve os modelos (modo leve).
- Publicar: a página e os 32 arquivos de `out/modelos` (30 carros, o 911 e a loja do kit) somam 110 MB. Uma publicação leva até 64 MB, mas os arquivos que não mudaram não precisam ser reenviados: em 20/10 foram a página, o `frota-lo.js`, o `loja-gox.js` e os doze novos (cerca de 52 MB).

## 6. Pôr, trocar ou tirar um carro

1. Pôr o GLB numa pasta e acrescentar a ficha em `tools/carros.mjs`.
2. Rodar o conversor para aquele código e conferir com `folha3.py` e `folha2.py`.
3. Acrescentar o código à lista `FROTA`. Desde 20/10 a lista e os lugares ficam em `edit_v20.py`, que roda depois de `edit_v17.py`, `edit_v18.py` e `edit_v19.py`. A ordem da lista é a dos créditos.
4. Dar um lugar a ele (também em `edit_v20.py`):
   - loja: as duas vagas de exposição do kit (`VAGA.l1` e `VAGA.l2`, em `p_loja.js`);
   - showrooms: as chamadas `showroom(...)` de `p_site.js`. Cada vaga é `[cor, utilitário, código, giro a mais, posição ao longo da galeria]`. A cor e o utilitário não valem mais nada: eram do volume simples;
   - vagas e baias: `parkCar(...)` em `p_site.js`. O carro entra sozinho na conferência do trânsito, com o tamanho dele;
   - trânsito: nada a fazer. Todo modelo da `FROTA` entra no sorteio. Para fixar o modelo de um dos carros que entram no lote, `TR_LOTE` em `p_traffic.js`.
5. Remontar e rodar a conferência (`chk.py` e o resto de `suite.sh`). O `chk.py` precisa continuar com `pairs {}` e `hits {}`. Ele usa as medidas de cada modelo, também no trânsito.
6. Publicar a página com o arquivo novo de `out/modelos` e o `frota-lo.js`.

Para tirar: sair da lista `FROTA` e do lugar. Carros compridos: o showroom da avenida tem 5,03 m livres de fundo e o do fundo, 5,33 m.

## 7. O que foi conferido

Em 20/10/2026, no navegador de teste (sem placa de vídeo):

- Trânsito com os modelos reais: `pairs {}`, `hits {}`, `missed []`, `n 147`. As menores folgas: 10 cm entre o Roadster que chega e o carregador da 3ª baia (era 16 cm com o volume simples), 17 cm entre o M3 E30 que estaciona e o Cayenne da 4ª vaga, 20 cm entre o Roadster que chega e o Roadster parado.
- Peso: com o trânsito, a vista Terreno desenha 393 mil triângulos em 294 chamadas, contra 194 mil e 240 sem o trânsito. De noite, 399 mil.
- Faces no mesmo plano: só as sobras pequenas de antes. Funções, clique para seguir um carro do trânsito e cena da entrega: sem erro.
- Código publicado, com o esqueleto da publicação: sem erro em tela de computador e de celular, com os 31 créditos e a lista de 18 carros. Sem os arquivos de `modelos/`, a página abre sem carros e sem trânsito. Aberta do disco, funciona igual.
- Publicada em 20/10/2026 como a versão 18 do artefato (versão 20 do código). Foram enviados a página, o `frota-lo.js`, o `loja-gox.js` e os doze modelos novos. Os outros 19 arquivos de modelo não mudaram.
- Cada um dos doze novos foi visto de perto e de longe, nas folhas de conferência, e no lugar dele na página. O trânsito foi visto de dia e de noite, por trás de carros na avenida, na MGC-356 e na alça.

Não conferido: quadros por segundo e memória num computador e num celular de verdade, com o trânsito novo.

## 8. As outras ferramentas do projeto

- **Altera Garage** (https://claude.ai/artifact/5TAYUnydtdBHZ2nLXE3cek): em 20/10 a biblioteca publicada tinha 27 modelos em `models/index.json`. A tela que o Eduardo mandou mostrava 29, com o Corvette C7 e um segundo Taycan, que ficam guardados só no navegador dele. Os 27 publicados e o Corvette C7 estão no projeto. Este chat só leu a página.
- **GOX Loja 3D** (https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP): não muda.
- O arquivo `gox-mapa-com-carros.glb` do mapa para jogo ([[gox-loja-externa-3d-mapa-de-jogo]]) ainda tem os carros parados de 06/10. Sai de novo pela página de teste quando for pedido.

## 9. O que já deu errado

- **Arquivo `.glb` publicado ao lado da página:** a hospedagem não serve. Virou `.js` com o GLB em texto.
- **Imagens de dentro do GLB:** o leitor busca cada imagem por endereço `blob:`, que a página publicada não deixa. Viraram endereços `data:` abertos como imagem.
- **Redução de triângulos que comia peças inteiras:** o corte por erro relativo apagava aros e faróis. Passou a ser por erro absoluto, em metros, com mínimo por papel.
- **Lataria preta de um lado:** arquivos com faces viradas para dentro. Todos os materiais dos carros valem dos dois lados.
- **Rodas não encontradas em arquivos de jogo:** rodas em centenas de pedaços. Os pedaços de um mesmo material são juntados antes da procura.
- **Câmera da lista em cima de outro carro, ou vendo o carro pelo gradil:** a primeira versão só testava paredes. Passou a testar os outros carros e a preferir pontos dentro do lote.
- **Showrooms escuros à noite:** só a loja e o posto tinham luminária. Entrou um refletor por showroom.
- **20/10, GLB comprimido:** o leitor do conversor não abria `EXT_meshopt_compression`. Entrou o decodificador do meshoptimizer.
- **20/10, frente trocada:** seis arquivos sem farol e lanterna reconhecíveis e o Macan, que o automático virou ao contrário. Ganharam a frente na ficha.
- **20/10, carros reais mais largos que o volume simples:** o Taycan que chegava para recarregar encostava no carregador. O Série 3 que estacionava na 5ª vaga passava a 4 cm do Cayenne. Os carros do lote passaram a ser o Roadster vermelho e o M3 E30, mais estreitos.

## Relacionadas
- [[gox-loja-externa-3d-como-foi-feito]]
- [[gox-loja-externa-3d-codigo]]
- [[gox-loja-externa-3d-fotos]]
- [[gox-loja-externa-3d-mapa-de-jogo]]
- [[gox-modelo-3d-loja]]
- [[gox-loja-ficha-do-projeto]]
- [[altera-garage]]
- [[nucleo-imobiliario]]
