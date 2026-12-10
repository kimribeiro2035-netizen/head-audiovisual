---
tags: [imobiliario, cliente/gox, projeto-3d, metodo, retomada]
criado: 2026-10-02
atualizado: 2026-10-12
fonte: claude-project-vmf
chat: IMOBILIARIO - VFX
---

# GoX Loja Externa 3D — como foi feito e como retomar

Tudo o que outro Claude, ou outra IA, precisa para continuar a página **GoX Loja Externa 3D** sem ter visto a conversa em que ela foi feita. O que a página mostra, as medidas e as pendências estão em [[gox-modelo-3d-loja]]. Aqui fica o **como**: de que a página é feita, como o código se organiza, como se testa, o que já deu errado e o que ficou pela metade.

Volta para [[nucleo-imobiliario]] · ficha em [[gox-loja-ficha-do-projeto]].

O que entrou depois da versão 12 tem nota própria: os carros reais em [[gox-loja-externa-3d-carros]] (versões 13 a 16), o modo Fotos em [[gox-loja-externa-3d-fotos]] (versão 17) e o mapa para jogo em [[gox-loja-externa-3d-mapa-de-jogo]].

## 1. O que é e onde está

| | |
|---|---|
| Página | GoX Loja Externa 3D |
| Link | https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg |
| Versão no ar | 17, de 06/10/2026, às 20h04. Rótulo da publicação: "v17 · modo Fotos" |
| Chat dono | IMOBILIARIO - VFX |
| Formato | Um arquivo HTML de 722 KB e 4.235 linhas, com o código inteiro da página, e 86 arquivos ao lado dele: 20 de modelos de carro (`modelos/`, 62 MB) e 66 imagens de referência do modo Fotos (`refs/`, 3,9 MB) |
| Biblioteca | three.js 0.160 em módulos, carregada do jsdelivr por `importmap`, com o leitor de GLB dela. Mais nada |
| Dados gravados | Banco da página, coleção `ambientes`: um documento por ambiente, campo `nome` |
| Capacidades | `db` (os nomes dos ambientes) e `downloads` (as imagens do modo Fotos) |
| Código-fonte | Pasta `gox-loja-externa-3d-codigo`, no Obsidian, ao lado desta nota, com a nota [[gox-loja-externa-3d-codigo]]. O mesmo conteúdo vai no arquivo `gox-loja-externa-3d-fonte.zip`, dentro da pasta |

A página do interior, **GOX Loja 3D**, é de outro chat (Projeto 3D loja Gox). Esta página usa a loja da versão 4 daquela. Não publicar nela.

## 2. Retomar em outro Claude

1. Ler [[gox-modelo-3d-loja]], esta nota e a ficha.
2. Abrir a página pelo link com a ferramenta de artifacts, em modo de leitura. Para o dono, a leitura devolve o HTML bruto: é o código completo e atual. Não é preciso mais nada para continuar.
3. Editar esse arquivo e publicar **no mesmo link**, passando o endereço da página. Sem o endereço, a publicação cria outra página.
4. Não informar ícone ao republicar. Capacidades: a página guarda as que tem, `db` e `downloads`; sem mudança, não informar. Para mudar, declarar o conjunto inteiro (o que não for repetido é retirado).
   Os arquivos ao lado da página ficam como estão quando não são citados: só se manda o que mudou.
5. Uma página, um chat dono. Se dois chats publicarem, um apaga o trabalho do outro.
6. O jeito confortável é trabalhar nas partes da pasta do código e remontar (seção 11). O que se publica é `fontes/out/gox-loja-externa-3d.html`, que sai do montador sem `<html>` nem `<head>`: a ferramenta de publicação põe o esqueleto.
7. A cena da entrega (seção 14) segue o relógio do carro da entrega. Mexer na rota `show` muda a cena: rodar `ppl.py` depois.

## 3. Retomar em outra IA

- O arquivo `gox-loja-externa-3d.html` da pasta do código é a página como o servidor entrega: documento completo, abre em qualquer navegador com internet.
- Sem o banco da página, os nomes dos ambientes passam a ser gravados só no navegador de quem renomeia. O código já trata a falta do banco.
- Para rodar sem internet, trocar no `importmap` os dois endereços do jsdelivr por uma cópia local do three 0.160 (`build/three.module.js` e `examples/jsm/`). O montador já faz essa troca na página de teste.
- O modelo é código, não arquivo 3D. Para levar a outro programa é preciso exportar. Desde 06/10/2026 há um gerador para isso e três arquivos GLB da versão 17 (mapa, mapa com carros e casca de colisão): [[gox-loja-externa-3d-mapa-de-jogo]].
- Toda a geometria nasce de números escritos no código. Quem for refazer em outra ferramenta encontra as medidas na seção 5 e nas partes `p_site.js` e `p_traffic.js`.

## 4. Como a página é feita

A loja, o terreno e o entorno são gerados por código quando a página abre: até as texturas são pintadas em `canvas`. As duas marcas (ícone e palavra GOX) vão embutidas no HTML. Vêm de arquivo só os carros reais (desde a versão 13) e as fotos de referência do modo Fotos (versão 17).

Ordem dos blocos no arquivo:

| Bloco | O que faz |
|---|---|
| Preparo | Renderizador, cena, câmera, órbita. Grupo `root` da loja e grupo `LAND` do terreno |
| Texturas e materiais | Texturas pintadas em canvas; materiais; o shader da montagem |
| Ajudantes | `B`, `bx`, `cyl`, `grp`: caixas e grupos. Toda peça criada recebe a etapa da montagem |
| Loja | 2º pavimento pela planta, contêineres, cobertura, térreo, torre, brises e letreiros |
| Pista | Anel em volta da loja, zebras, carro azul, palmeira |
| Terreno e entorno | Lote, ruas, alças, viaduto, gradil, portões, posto, showrooms, canteiros, vagas, casas, árvores, rótulos |
| Fusão | Todas as peças fixas viram uma malha por material. É o que deixa a página leve |
| Trânsito | Rotas, velocidades, janelas dos cruzamentos, carros por instância, horário de quem usa a rotatória |
| Carro da pista | Lei do carro azul nos modos normal e drift, fumaça e marca de pneu |
| Carros reais | O 911 do cliente e os 18 da frota: versão leve na abertura, versão detalhada pedida quando a câmera chega perto; a vista Carros |
| Entrega | O assinante, a porta lateral de correr e a linha do tempo da cena |
| Luz | Sol, luar, céu pintado, modos render, maquete e profundidade |
| Noite | Estrelas, lua, aurora, estrelas cadentes, postes, janelas, faróis |
| Ambientes | Rótulos do 2º pavimento, cartão do ambiente, renomear, banco |
| Camadas, modos, vistas | Chaves da direita, doze vistas, voo da câmera, botão Normal e Drift |
| Linha do tempo | Montagem animada |
| Acompanhar um carro | Clique no carro, câmera por trás e de cabine, painel |
| Fotos | O manequim e as poses; os pontos, as cenas, a câmera, a imagem e o prompt |
| Laço | Só redesenha quando algo muda, no máximo 60 vezes por segundo; baixa a resolução sozinho se o aparelho não acompanha |

### Dois sistemas de medida

- **Loja:** em centímetros, no sistema da planta. Fica no grupo `root`, com escala 0,01 e giro de 90°. O centro do anel cai no ponto `LOJA = (2,2; −26,5)` do terreno.
- **Terreno:** em metros, escritos e multiplicados por 100, no grupo `LAND`, com escala 0,01 e sem giro.
- **Da loja para o terreno:** um ponto `(lx, lz)` da planta, em centímetros, cai em `x = −3,5 + lz/100` e `z = −17,79 − lx/100`, em metros.
- Eixos do terreno pelos nomes das ruas: **+z** é a ponta do lote na esquina, **−z** o fundo, **−x** a R. Musas, **+x** a alça e a avenida. O piso do lote fica 4 cm acima do asfalto da rua.
- Ângulos na rotatória são de mapa: 0° é o lado da avenida, 90° o fundo do lote, crescendo no sentido anti-horário. Um ponto do anel no ângulo `a` e raio `r` fica em `x = 2,2 + r·cos a` e `z = −26,5 − r·sen a`.

### Do mapa para o modelo

O lote e as ruas foram traçados sobre a captura de satélite do Eduardo. A conta que liga um ponto do terreno `(X, Z)`, em metros, ao pixel da captura (com a imagem reduzida a 2.000 pixels de largura):

```
Xp = X + 19,1        Zp = Z + 47,35
a = 0,05217          b = 0,12168          D = a² + b²
px = 1150 + (a·Xp − b·Zp) / D
py =  310 + (b·Xp + a·Zp) / D
```

Cada pixel vale 0,1324 m. O roteiro `overlay.py` usa essa conta para desenhar as vias e as rotas do modelo por cima do mapa: foi assim que a alça, a avenida e a R. Musas foram corrigidas.

## 5. Medidas que amarram o resto

| O quê | Valor |
|---|---|
| Lote (x, z em metros, do fundo para a ponta) | (−19,13; −47,42) · (19,13; −52,73) · (20,23; −38,06) · (20,83; −22,94) · (20,83; −8,02) · (20,43; 6,81) · (12,86; 22,03) · (5,73; 36,35) · (−2,31; 36,35) |
| Escala do mapa | 0,1324 m por pixel, ajustada para o polígono fechar 2.500 m² |
| Anel | Raio interno 10,74 m, faixa 2,60 m. Zebras de 24 cm: a de dentro de 10,50 a 10,74 m, a de fora de 13,34 a 13,58 m. Aberturas na zebra de fora: entrada de 303,5° a 335°, saída de 212,5° a 243,5° |
| Quinas do térreo da loja | A 10,41 m do centro do anel (as do fundo, nos ângulos 56,8° e 123,2°); as da frente a cerca de 9,78 m |
| Pilares dos contêineres | De 13,91 a 14,06 m do centro: 33 cm além da zebra de fora |
| Área de entrega | No anel, ângulo 88° (fundo), embaixo do contêiner amarelo em balanço. O carro para 7 s, com a porta do motorista de frente para a porta lateral da loja |
| Sala de espera | Na planta da loja, x de 14,52 a 17,36 m e z de 1,50 a 5,05 m, atrás do painel da recepção (z de 5,05 a 5,11 m) |
| Porta lateral | Na face dos fundos da loja (x = 17,36 a 17,42 m da planta), z de 5,20 a 6,40 m. Duas folhas de 60 cm |
| Cobertura do posto | Eixo em x = 3, centro em z = 15,5; meia largura 4,8 m; 13 m de comprimento; 5,2 m no eixo e 6,6 m nas bordas |
| Quiosque | x de 1,6 a 5,0; z de 9,3 a 12,3; 2,9 m de altura |
| Carregadores | x = 3,3; z = 14,0, 16,3 e 18,6. Pilar em V em z = 21,2 |
| Portão de entrada (alça) | Na divisa da alça, de z = 6,81 a z = 17,68: cerca de 12 m de vão |
| Portão da R. Musas | De z = −24 a z = −17 |
| Portão de saída | Na ponta, z = 36,35, de x = −1,85 a x = 1,55 |
| Eixo da faixa de saída | (−1,2; 5,6) · (−1,05; 8) · (−0,9; 10,5) · (−0,9; 20) · (−0,7; 24) · (−0,35; 28) · (−0,15; 32) · (−0,15; 36,35) |
| Faixa que sobe para a loja | x = 10,5 |
| Showroom da avenida | Eixo paralelo à divisa da avenida, de z = −9 a z = 6,5. Medindo a partir do meio da galeria, para o lado do portão de entrada: portão do carro de 4,15 a 7,68 m; o carro sai pela linha de 5,75 m. O canteiro da frente cobre 72% do comprimento e deixa aberta a saída dos carros |
| Vagas | 7 vagas de 2,5 × 5 m junto ao gradil da R. Musas, a partir de z = −9,5; a 7ª é a PNE |
| Canteiro central | Do anel até z = −0,2; borda leste em x = 8,0; borda oeste a 11,9 m do gradil da R. Musas. Quina do lado do showroom chanfrada em 1,1 m |

## 6. Montagem animada

- Cada peça guarda duas coisas, gravadas em cada vértice quando as peças são fundidas: **quando** entra e **como** entra. O deslocamento é feito na placa de vídeo, por isso a animação não pesa mesmo com tudo fundido.
- Antes de criar um grupo de peças, o código chama `stage(fase, modo, de, até)`. Modos: 0 sobe de baixo do piso e assenta; 1 cresce da própria base; 2 desce como tampa; 3 sobe e para no lugar, sem passar do ponto. Fase negativa é peça de impacto: sobe, fica suspensa e cai junto com as outras.
- Dentro da fase, o instante varia com a posição da peça. É o que faz a obra "varrer" da torre para a outra ponta.
- Linha do tempo de 11,5 s. Início de cada fase, em segundos: 0 · 0,8 · 1,7 · 2,6 · 3,1 · 4,3 · 5,1 · 6,6 · 8,3. A queda final começa em 9,55 s.
- Fases: piso do térreo, térreo, carros e móveis, escada, 2º piso, contêineres e fachada, torre e telhado, showrooms e posto, e a de impacto (brises, logos, cobertura do posto, carros do pátio, palmeiras).
- Enquanto a montagem não termina, os carros dos clientes não circulam dentro do lote.
- **Versão 18, pronta e ainda sem publicar (07/10).** Na versão 17 os carros reais de fora (estacionamento e eletroposto) já estão no chão desde o primeiro quadro. O `edit_v18.py` troca a função `frotaT` para eles subirem, ficarem suspensos a 5 m e caírem no impacto, como as outras peças de fora. Com ele, a ordem para montar o código passa a ser `python3 edit_v17.py && python3 edit_v18.py && python3 build.py && node --check out/app.mjs`. Falta rodar as conferências e publicar.
- A montagem também pode ser gravada quadro a quadro como vídeo-guia para IA, em depth map, maquete ou cor, com a câmera que se quiser (`montagem.py`). Como foi feito e os comandos: [[imobiliario-estudo-vfx-unificado]].

## 7. Trânsito

- Uma rota é uma lista de trechos, cada um com velocidade. Um trecho pode ser em marcha à ré, terminar com uma parada de alguns segundos e levar uma frase do que o carro está fazendo. Paradas também podem ser marcadas por ponto, depois de a rota pronta: é assim que se põe a parada de preferência e a parada da entrega.
- A rota é amostrada a cada metro. A velocidade respeita a curva, a aceleração (1,7 m/s²) e a frenagem (2,4 m/s²). Cada amostra guarda o instante em que o carro passa.
- Todo carro repete o percurso a cada **ciclo de 120 s**, com uma defasagem própria. A posição é função só do relógio do trânsito: é possível pular para qualquer instante.
- **Ninguém se alcança por construção.** Cada cruzamento, junção ou vaga é um ponto com nome. Ao distribuir os carros, o código (`addCars`) guarda os instantes em que cada ponto já está ocupado e só aceita uma defasagem que deixe folga em todos os pontos por onde a rota passa. `addCars` também aceita uma lista fechada de defasagens candidatas.
- **Reação visível.** Onde o cliente espera ver um carro reagir a outro, a rota tem uma parada marcada. Quem vai entrar na rotatória para 2,6 s na linha tracejada.
- Velocidades: avenida 15 m/s, rodovia 19, alça 11, rua local 7,5, dentro do lote 3,4, ré 1,7.
- 20 rotas, 147 carros. Dois modelos (sedã e SUV), desenhados por instância: três malhas por modelo para o trânsito inteiro.
- Entrada pela alça: o carro sai da faixa da direita num arco que gira para dentro do portão, com 6 m de raio para quem vai à loja e 8 m para quem vai recarregar.

### Rota da entrega (`show`)

1. O carro laranja espera 16 s dentro do showroom da avenida ("No showroom, pronto para a entrega").
2. Sai pelo portão, desce a rampa de 12 cm do piso da galeria e vira à direita num arco de 5 m de raio que começa no vidro da frente.
3. Sobe pela faixa ao lado do canteiro central (pontos (9,9; −2,6), (10,12; −4,6), (10,38; −6,6)) e pega a entrada da rotatória.
4. Para 2,6 s na linha tracejada ("Dando a preferência na rotatória") e entra atrás do carro azul.
5. Para 7 s no ângulo de 88° do anel, embaixo do contêiner dos fundos ("Entregando o carro ao assinante"). É quando o assinante sai da loja e entra no carro (seção 14).
6. Completa a volta, sai pela abertura da zebra, desce pelo corredor das vagas e deixa o lote pela esquina.

O percurso inteiro, da espera no showroom até sumir na avenida, dura 88 s. Para a curva caber, o portão do showroom foi alargado, a linha do carro foi deslocada, o canteiro da frente do showroom foi encurtado e a quina do canteiro central foi chanfrada. A menor folga do trajeto é de 32 cm, nessa quina.

### Horário da rotatória

- O carro azul, no modo normal, dá **seis voltas por ciclo**: uma a cada 20 s, a 18° por segundo. É o "fantasma": a lei `ângulo = LAP0 + 18·t` vale sempre, e é com ela que os clientes contam.
- Quem usa a rotatória (`RUSERS`: o carro da recarga e o da entrega) cruza a entrada em instantes separados por um múltiplo de 20 s. Assim o carro azul está sempre no mesmo lugar quando alguém chega: 50° à frente da entrada. `LAP0` é calculado a partir do primeiro deles.
- O carro da entrega recebe uma lista de defasagens candidatas: entrar 20, 40, 60, 80 ou 100 s depois do carro da recarga, desde que os dois não se encontrem. Ganha a primeira que passa nos cruzamentos. Desde a versão 11, ele entra 20 s depois do da recarga, e sobra um intervalo único de 68 s com a rotatória vazia.

## 8. Carro da pista: normal e drift

Parte `p_lap.js`. O carro azul não é mais uma rota: é uma lei de movimento com estado, avaliada no relógio do trânsito.

- **Intervalos livres (`FREE`).** Um cliente ocupa a rotatória dos 7,5 s antes de cruzar a entrada até 1,5 s depois de sair. O que sobra do ciclo é intervalo livre. Desde a versão 11 há um só, de 68,1 s.
- **Plano de drift (`winPlan`, `winAt`).** Num intervalo livre, o carro sobe a velocidade em 4,5 s, mantém e desce em 4,5 s, de modo a dar um número **inteiro** de voltas a mais que o fantasma. Por isso termina o intervalo exatamente em cima do fantasma, na velocidade normal. Desde a versão 11 são cinco voltas a mais, com pico de 46° por segundo (cerca de 35 km/h).
- **Ângulo de lado.** O carro só sai de lado depois de ganhar velocidade. O ângulo responde como uma mola pouco amortecida: passa um pouco do ponto ao soltar a traseira, volta, e dá um contragolpe ao endireitar. Alvo de 13,5°, máximo de 14,5°. No drift o carro anda 6 cm mais para dentro e inclina a carroceria.
- **Desligar no meio (`landPlan`, `landAt`).** Quem troca para Normal durante o drift faz o carro endireitar e encostar no fantasma mais próximo: o de trás, se acabou de arrancar, ou o da frente, freando por igual. A posição nunca dá salto.
- **Relógio que pula.** Quando um trajeto do menu pula o relógio do trânsito, o carro azul recomeça em cima do fantasma.
- **Movimento reduzido.** Com a preferência de reduzir movimento, o relógio não anda: o botão Drift mostra só o carro de lado, parado.
- **Fumaça.** 380 placas viradas para a câmera, numa chamada de desenho, com um shader próprio. Nascem nas duas rodas de trás, sobem, crescem, escurecem e somem em 2,4 a 4,1 s. Perto da câmera a fumaça some, para não tapar quem segue o carro por trás. À noite as cores escurecem.
- **Marca de pneu.** Dois aros no asfalto (raios 11,6 e 13,18 m) com uma textura de 1.024 × 1 pontos. Onde as rodas de trás passam de lado, a textura escurece; depois clareia aos poucos.
- **Limite de 14°.** Não é escolha de estilo: é o que cabe em 2,60 m de pista com as quatro rodas no asfalto. No drift, os cantos do carro varrem de 10,65 a 13,63 m do centro e as rodas de 10,74 a 13,33 m. Folga da lataria: 27 cm até a quina do térreo da loja e 26 cm até o pilar do contêiner. Para 25° ou 30° de lado seriam precisos cerca de 3,6 m de pista.
- **Suavidade.** O carro anda num círculo exato. Antes andava por um polígono, e o rumo mudava de 3° em 3°: era o tranco que o Eduardo via. O laço também passou de 30 para até 60 quadros por segundo.

## 9. Câmera que segue um carro

- O clique procura o carro mais perto do ponteiro na tela e confere, com um raio lançado contra as malhas fundidas, se ele não está atrás de um prédio.
- Duas câmeras: por trás, com o giro suavizado, e de cabine, em que o carro some e entra um conjunto simples de capô, painel, colunas e volante.
- Cinco trajetos no menu: Loja · R. Musas, Loja · avenida, Recarga, Entrega e Pista. Os quatro primeiros pulam o relógio do trânsito para poucos segundos antes de o carro chegar ao lote ou sair do showroom. O da Pista não pula.
- Painel com o nome do trajeto, a velocidade e o que o carro está fazendo. Acompanhando o carro azul, o painel mostra o botão Normal e Drift e avisa "Rotatória com cliente: o drift volta em N s". Esc sai, C troca a câmera, N vai para outro carro.
- No drift, a câmera por trás segue o rumo do movimento, não o do capô.

## 10. Noite

Nada na noite é luz calculada. Luz de verdade por poste e por farol deixaria a página pesada. São imagens somadas por cima da cena, uma chamada de desenho por tipo.

| Peça | Como é feita |
|---|---|
| Fundo | Textura pintada: degradê azul, nuvem e poeira da Via Láctea, clarão da lua e da cidade no horizonte |
| Estrelas | 1.500 pontos numa esfera que acompanha a câmera. Tamanho em pixels, por isso ficam nítidas em qualquer tela. Cintilam e somem perto da lua e do horizonte |
| Via Láctea | Um círculo máximo que nasce a oeste e sobe inclinado para o norte. A mesma função posiciona a nuvem do fundo e as estrelas |
| Lua | Placa de 8,6° de diâmetro virada para a câmera, com mares e crateras pintados, um clarão em volta e um véu por cima |
| Aurora | Um pedaço de cúpula ao norte com um shader: duas cortinas com a base ondulada, raios verticais e cor do verde ao violeta. Ganho baixo de propósito |
| Estrelas cadentes | Duas placas alongadas que nascem dentro do pedaço de céu que está na tela, uma a cada 5 a 15 s |
| Postes | 1 malha por instância para os postes e 1 para as lâmpadas. De dia só eles aparecem |
| Poças de luz | Discos somados ao piso embaixo de cada poste, nos jardins, na frente da loja, dos showrooms e do posto |
| Janelas | Retângulos claros nas casas, por instância |
| Brilho das lâmpadas | Pontos sempre de frente para a câmera. Os dos carros (dois faróis e duas lanternas) só aparecem para quem está do lado para onde a luz aponta. A lanterna acende mais forte na freada e fica branca na ré |
| Facho do farol | Uma malha em leque no chão, por instância, presa a cada carro |
| Claridade geral | Luar pela luz direcional (com sombra), luz ambiente azulada e exposição mais alta. A noite não pode parecer que só a loja funciona |

## 11. Como o código é montado e testado

O arquivo publicado é montado a partir de partes. Trabalhar nas partes é mais seguro do que editar o arquivo inteiro.

| Na pasta `gox-loja-externa-3d-codigo` | Conteúdo |
|---|---|
| `gox-loja-externa-3d-codigo.md` | A nota da pasta: o que há nela e os comandos, passo a passo. É a [[gox-loja-externa-3d-codigo]] |
| `gox-loja-externa-3d.html` | A página como está no ar, documento completo |
| `gox-loja-externa-3d-fonte.zip` | Tudo o que está na pasta, num arquivo só |
| `fontes/build.py` | O montador. Monta a página publicada e a página de teste |
| `fontes/src/v4_full.html` | A loja da versão 4 da outra página. O montador tira dela as texturas, os ajudantes, a loja e os ambientes, por número de linha, e aplica trocas pontuais |
| `fontes/parts/head.html` | Marcação e estilos |
| `fontes/parts/p_setup.js` · `p_mats.js` | Preparo; materiais do terreno e shader da montagem |
| `fontes/parts/p_site.js` | Pista, terreno, posto, showrooms, canteiros, rótulos |
| `fontes/parts/p_bake.js` | Fusão das peças fixas |
| `fontes/parts/p_traffic.js` | Rotas, carros e horário da rotatória |
| `fontes/parts/p_lap.js` | Carro da pista: normal, drift, fumaça e marca de pneu |
| `fontes/parts/p_light.js` · `p_night.js` | Luz, céu e noite |
| `fontes/parts/p_ui.js` · `p_follow.js` · `p_loop.js` | Camadas, modos, vistas, linha do tempo; câmera que segue; laço |
| `fontes/parts/p_debug.js` | Ganchos de teste. **Não entram na página publicada** |
| `fontes/parts/p_people.js` | A entrega: o assinante, a porta lateral de correr e a linha do tempo da cena (seção 14) |
| `fontes/parts/p_car911.js` · `p_frota.js` · `p_cars.js` | Os carros reais e a vista Carros: [[gox-loja-externa-3d-carros]] |
| `fontes/parts/p_fig.js` · `p_foto.js` | O modo Fotos: [[gox-loja-externa-3d-fotos]] |
| `fontes/parts/p_glb.js` | O gerador do mapa de jogo. **Só entra na página de teste**: [[gox-loja-externa-3d-mapa-de-jogo]] |
| `fontes/carro/` · `fontes/frota/` | O que o montador embute dos carros (o 911 leve, o emblema, a tabela da frota) e as ferramentas de conversão |
| `fontes/refs/t/` · `fontes/glb/` | Miniaturas do modo Fotos; leitor neutro de GLB e teste de alcance |
| `fontes/*.py` | Roteiros de teste em Python com Playwright |
| `fontes/ref/` | A captura do mapa, a foto aérea anotada, o croqui e o mapa com as vias do modelo por cima |
| `imagens/` | Dez capturas da versão 12 e cinco da versão 17 |

**O montador.** Cada troca que ele faz na loja da versão 4 exige achar o trecho exatamente uma vez. Se a base mudar, ele para com erro em vez de montar errado. As trocas dizem em que fase da montagem cada peça entra, corrigem as faces no mesmo plano, limpam a máscara da marca, afastam os pilares dos contêineres, trocam o bloco fechado atrás da recepção pela sala de espera e abrem a porta lateral.

**Montar:** `python3 build.py`, e depois `node --check out/app.mjs` para pegar erro de sintaxe. Na pasta do Obsidian o montador roda em modo leve: sem os carros convertidos (119 MB, que não cabem lá), usa a tabela guardada e não reescreve os arquivos de `modelos/`. A página sai igual.

**Testar** (navegador sem tela, com um servidor local na pasta `fontes`, porta 8765, e o three instalado por `npm install`):

| Roteiro | O que confere |
|---|---|
| `chk.py` | Trânsito do ciclo inteiro a cada 0,1 s, nos dois modos do carro azul: retângulo de cada carro contra todos os outros, contra o carro azul e contra os obstáculos fixos do lote; zebra da rotatória só cruzada nas aberturas. **Tem de dar zero.** Imprime também o envelope do carro azul e as folgas de cada trajeto, e desenha o rastro das rotas visto de cima |
| `zf.py` | Auditoria de faces no mesmo plano (seção 12) |
| `pub.py` | O código publicado, sem os ganchos de teste: tela de computador com movimento e de celular com movimento reduzido; mexe nas chaves, nos modos, nos trajetos e no botão Normal e Drift; lista os erros do console |
| `func.py` | Chaves, modos, vistas, cartão do ambiente, renomear, linha do tempo |
| `pick3.py` | Clique de verdade nos carros para seguir, inclusive no carro azul; clique no vazio não segue ninguém; Esc sai |
| `ffollow.py` | Quadros de quem acompanha um trajeto, em instantes exatos |
| `ppl.py` · `pshots.py` | A entrega: a linha do tempo do assinante em números, e a cena em quadros, de dia e à noite |
| `nshot.py` · `harness.py` | Capturas livres: vistas, câmera em qualquer ponto, dia e noite |
| `meteor.py` | Força uma estrela cadente e fotografa no meio do risco |
| `info.py` | Chamadas de desenho e triângulos, de dia, à noite e com o drift |
| `finals.py` | As capturas da pasta `imagens` |
| `overlay.py` | Desenha as vias e as rotas do modelo por cima do mapa |
| `suite.sh` | Roda `chk`, `zf`, `info`, `func`, `pick3`, `ppl` e `pub` em sequência |
| `c911.py` · `cfrota.py` · `t16.py` | Capturas de perto dos carros reais |
| `foto_ui.py` · `foto_cap.py` · `foto_lote.py` · `foto_t.py` · `foto_c.py` · `catalogo.py` | O modo Fotos: painel inteiro em tela larga e estreita, download, lote, capturas |
| `glb_export.py` e os outros `glb_*.py` | O mapa de jogo: exportar, validar, ver num leitor neutro, medir, testar o alcance |

Na página publicada, `window.__gox` tem o básico: `goView`, `setLayer`, `setMode`, `setT`, `setLapMode`, `startFollow`, `stopFollow`, `setCam`, `cam`, `info` e, desde a versão 17, `foto` (o modo Fotos). Na página de teste entram os ganchos: `check(passo, folga, modo)`, `clear` (folga mínima de cada rota contra cada obstáculo), `trace`, `run` (avança o trânsito em passos fixos sem desenhar), `kerb`, `lapInfo`, `lapEnv`, `lapSwitch`, `zfight`, `subAt` (põe o relógio no instante pedido do carro da entrega), `meteor`, `nightAt`.

## 12. Faces no mesmo plano

O defeito que o Eduardo viu no computador dele (risco tremendo no contêiner do telhado, borda do telhado do posto piscando) tem uma causa só: **duas faces no mesmo plano, viradas para o mesmo lado, uma por cima da outra, com materiais diferentes.** A placa de vídeo não sabe qual desenhar na frente e alterna de um quadro para o outro. No navegador de teste, sem placa, a conta é exata e o defeito não aparece. Por isso passou por todos os testes.

O gancho `zfight` acha esses casos por conta: junta os triângulos por plano e por lado, cruza os que se sobrepõem e soma a área. O roteiro `zf.py` lista do maior para o menor. A regra para corrigir é afastar 1 cm, ou encurtar uma das peças para ela encostar em vez de atravessar. Na versão 12 a lista só tem faces escondidas (o lado de baixo das peças, no chão) e sobras menores que 0,03 m².

A página **GOX Loja 3D**, do outro chat, usa a mesma loja e não passou por essa auditoria.

## 13. O que foi conferido e o que não foi

**Conferido na versão 12, sem erro no console:**
- Nenhum toque entre carros nem entre carro e obstáculo no ciclo inteiro, com o carro azul no modo normal e no modo drift. 147 carros, nenhum sem lugar.
- Carro azul contra o da recarga e o da entrega: 4,3 m de centro a centro, no mínimo.
- Envelope do drift dentro da pista, com as folgas da seção 8.
- 552 trocas entre normal e drift, espalhadas pelo ciclo: nenhuma com salto de posição, todas de volta ao fantasma.
- Chaves, modos, vistas, renomear ambiente, linha do tempo.
- Clique para seguir em seis carros de rotas diferentes e no carro azul; clique no vazio; Esc.
- O código publicado, sem os ganchos de teste, em tela de computador e de celular, com e sem movimento reduzido.
- Sequência de quadros do trajeto de entrega: showroom, faixa, parada na linha, rotatória, 7 s parado embaixo do contêiner dos fundos, saída.
- A cena do assinante em quadros: chegando da recepção, sentado, levantando, na porta, saindo, na porta do carro, entrando. De dia e à noite, de fora, de dentro, pela câmera que segue o carro e pela de cabine.
- O trânsito e o horário da rotatória ficaram iguais aos da versão 11: mesmas defasagens, mesmo intervalo de drift.

**Não conferido:**
- **Aparelho com placa de vídeo.** Tudo acima rodou em navegador sem placa, que desenha um quadro a cada 2 a 10 s. As correções das faces no mesmo plano foram feitas pela conta, sem ver o defeito sumir. A cena do assinante também só foi vista nesse teste. Só o Eduardo, no computador dele, consegue confirmar.
- Fluidez do drift e da fumaça, resolução adaptativa e tamanho dos pontos de luz num aparelho real.
- Celular de verdade.

**Versões 13 a 17.** O que foi conferido e o que não foi, em cada parte nova, está na nota dela: [[gox-loja-externa-3d-carros]], [[gox-loja-externa-3d-fotos]] e [[gox-loja-externa-3d-mapa-de-jogo]]. Na versão 17 a página inteira continua passando nos mesmos testes: trânsito sem toque com 147 carros, as mesmas 76 faces no mesmo plano (todas escondidas ou menores que 0,03 m²), funções, clique para seguir, entrega e o código publicado em tela de computador e de celular. Continua sem conferência num aparelho com placa de vídeo e num celular de verdade.

Os números da página na versão 17 (tamanho, chamadas de desenho, triângulos) estão em [[gox-loja-externa-3d-codigo]].

## 14. Entrega: o assinante

Pedido do Eduardo (02/10, 02h12 e 02h19): o assinante espera na sala de espera, atrás da recepção; quando o carro para embaixo do contêiner dos fundos, ele sai, entra no carro e o carro vai embora. Entrou na versão 12. É a parte `p_people.js`, mais três trocas do montador na loja.

- **Tudo é função do relógio do carro da entrega** (`c.u`, o tempo do carro no percurso `show`). A linha do tempo `SUBT` é calculada uma vez, a partir do instante `tA` em que o carro para na entrega. Pular o relógio do trânsito deixa a cena coerente em qualquer instante.
- **Linha do tempo:** aparece na recepção (1,2 s) e anda até a sala de espera; senta (5,6 s); levanta 4,5 s antes de o carro parar; chega à porta 1,25 s antes; a porta abre quando o carro para; ele sai meio segundo depois, anda até a porta do motorista e senta ao volante em cerca de 1 s. O carro sai 7 s depois de parar.
- **O boneco** (`mkPerson`, `pose`): tronco, cabeça, duas coxas, duas canelas, dois braços e dois antebraços, com cor por vértice. Três poses que se misturam: de pé, andando (a fase do passo vem da distância andada) e sentado. São dez chamadas de desenho enquanto ele aparece.
- **Os caminhos** (`DLV_P`) são escritos na planta da loja, em centímetros, e levados para o terreno pela conta da seção 4. A porta do motorista e o banco saem da posição e do rumo do carro parado (`DLV_K` é a amostra do percurso em que ele para).
- **A porta** (`DOOR`, `setDoor`): duas folhas de vidro fora da fusão, que correm 58 cm para cada lado, por dentro do pano de vidro.
- **O carro para onde a porta do motorista fica de frente para a porta da loja.** As paradas caem na amostra mais próxima do percurso, que é amostrado a cada metro. O ângulo da parada foi acertado em 88° para a amostra cair no lugar.
- **Quando aparece:** só com a camada "Trânsito" ligada e com a montagem animada terminada. Na câmera de cabine do carro da entrega, o boneco some assim que começa a entrar.
- **No montador:** o bloco fechado atrás da recepção virou a sala de espera (painel de tela amarela, tapete, sofá, mesa, poltrona e planta), e o pano de vidro dos fundos foi aberto em dois trechos, com verga e bandeira de vidro sobre o vão.
- **A planta nova devolve a semente do sorteio.** `plant()` usa o gerador de números do modelo. Sem devolver a semente, mudavam as palmeiras, as casas, as cores dos carros e todos os horários do trânsito.
- **À noite** há uma poça de luz a mais, na área de entrega.

O que a cena **não** tem: o funcionário que traz o carro do showroom (o carro chega sozinho, como todos os do modelo), porta de carro que abre e recepcionista. A recepção vem da versão 4 da loja, com o balcão junto ao pé da escada, e só fecha de verdade com a planta do térreo.

## 15. O que já deu errado

| O que aconteceu | Como não repetir |
|---|---|
| Otimização aplicada na página errada, a do outro chat | Conferir o link antes de publicar |
| Carros de dentro da loja caindo do alto no impacto final | Só o que está do lado de fora é peça de impacto |
| Posto refeito com telhado e alturas errados ao receber os renders do eletroposto | Imagem nova completa o que estava aprovado. Conferir contra a foto aérea antes de trocar |
| Dito ao Eduardo que o Chopum não existia; estava escrito por ele na foto aérea | Reler as anotações do cliente antes de remover qualquer coisa dele |
| Quiosque e carro parado inventados para o Chopum | Não inventar uso. Sem definição, deixar vazio e perguntar |
| Ponta do lote com duas saídas; a foto aérea mostrava uma, com portão | Conferir cada acesso contra a foto do projeto |
| Portão de entrada perto da esquina: retorno de 2,6 m de raio, rente ao carro que recarregava | Medir o raio da curva de entrada. Portão na reta da via, largo |
| Canteiro novo ficou no caminho da ré de um carro que estaciona | Rodar `chk.py` depois de qualquer mudança no piso. Foi ele que achou |
| Facho do farol aceso longe do carro e apagado perto dele | Textura invertida. Conferir a noite por trás, de cima, de frente e de lado |
| Estrelas cadentes que nunca apareciam nas vistas prontas | Nasciam acima do pedaço de céu que cabe na tela. Sortear dentro do que a câmera vê |
| Carro entrando na rotatória por cima do carro azul, numa captura | No teste com movimento reduzido o carro azul ficava parado. O avanço manual do teste passou a mover o carro azul também, e a rota ganhou a parada de preferência |
| O Eduardo vê toda imagem de teste aberta durante o trabalho | Conferir a cena antes de abrir a captura |
| Página publicada não abre no ambiente de teste | O ambiente bloqueia o jsdelivr. Testar o código publicado numa cópia com o three local (`pub.py`) |
| "Tremido da logo" corrigido às cegas na versão 9, afastando a logo da chapa. O defeito continuou | A causa era uma platibanda dentro do contêiner, no mesmo plano da chapa. Defeito que só aparece na placa de vídeo se acha por conta (`zf.py`), não por captura |
| Faces no mesmo plano espalhadas pelo modelo: contêineres, lajes, torre, showroom, canteiro | Peça que encosta em outra para 1 cm antes, ou fica 1 cm à frente. Rodar `zf.py` antes de publicar |
| Ponta do pilar em V acima do telhado do posto | Peça inclinada embaixo de telhado inclinado é prisma cortado paralelo ao telhado, não caixa |
| Traseira dos carros do showroom atravessando a parede de fundo | Conferir o showroom também pelo lado de fora, da rua |
| Carro azul aos trancos | Percurso circular se calcula pelo círculo, não por um polígono amostrado. Laço a até 60 quadros por segundo |
| Roteiro de edição parou no meio e deixou três partes alteradas e uma não | Roteiro que troca trechos só grava no fim, se todas as trocas deram certo |
| Curva de saída do showroom com 3 a 4 m de raio: a traseira batia no batente do portão | Medir a varredura da traseira. Raio de 5 m, portão mais largo, quina do canteiro chanfrada |
| Primeira regra de horário deixava o drift em 37% do ciclo | O carro da entrega entra uma volta depois do da recarga: sobra um intervalo livre só, e comprido |
| Fumaça fraca demais na primeira versão | Olhar o efeito na câmera por trás e na vista aérea antes de fechar os números |
| Uma planta nova na sala de espera mudou o trânsito inteiro: o carro da entrega passou a entrar duas voltas depois do da recarga e o drift caiu de 53% para 37% do ciclo | `plant()` consome o sorteio do modelo. Peça nova que usa o sorteio guarda a semente antes e devolve depois. O `chk.py` mostra a mudança na primeira linha |
| O carro da entrega parava 85 cm além da porta da loja | A parada cai na amostra mais próxima do percurso. Conferir onde o carro para de verdade e acertar o ponto |
| O assinante ia sentar na altura da porta de trás | Porta do motorista e banco se calculam pela posição e pelo rumo do carro parado, não pelo ponto teórico do anel |
| A recepção herdada da versão 4 não fecha: o balcão fica colado ao pé da escada | Sem planta do térreo, dizer na página e na nota que o térreo é provisório e não inventar mais do que a cena pede |
| Teste de clique acusava carro que não era seguido: o clique caía no painel de camadas, que ficou mais alto com o botão novo | O teste só escolhe carro que está de fato embaixo do ponteiro, fora dos painéis |
| Na gravação dos vídeos-guia (07/10), o ambiente de trabalho reiniciou várias vezes e levou junto o servidor local e as gravações em andamento | Trabalho longo roda em fila que retoma do último quadro (`run_cadeia2.sh`, `run_guia.sh`), com um comando só para subir tudo de novo (`retoma.sh`) |

## 16. Histórico

| Quando | O que entrou |
|---|---|
| 01/10/2026, versões 1 a 8 | Loja em código pelo render; 2º pavimento pela planta; implantação no lote, refeita pelo croqui e pelo mapa; fusão das peças; texturas e luz; terreno completo com ruas revistas sobre o mapa; trânsito |
| 02/10/2026, 01h45, versão 9 | Ordem nova da montagem; câmera que segue carro; posto pelos renders do eletroposto e pela foto aérea, com o ícone da GOX; saída única com portão; portão de entrada na reta da alça; canteiro central e travessia; pista como rotatória com preferência; modo noite refeito; nomes dos ambientes copiados da outra página |
| 02/10/2026, 02h58, versão 10 | Defeitos vistos no computador do Eduardo: platibanda dentro do contêiner do telhado, testeira do posto, ponta do pilar em V. Auditoria de faces no mesmo plano no modelo inteiro. Carros do showroom da avenida recuados da parede |
| 02/10/2026, 03h28, versão 11 | Carro azul em círculo exato, a até 60 quadros por segundo. Botão Normal e Drift, com fumaça, marca de pneu e inclinação. Seis voltas por ciclo e horário da rotatória. Trajeto de entrega do showroom até o contêiner dos fundos. Pilares dos contêineres 25 cm mais para fora |
| 02/10/2026, 04h41, versão 12 | O assinante: sala de espera atrás da recepção, porta lateral de correr, boneco que espera sentado, sai e entra no carro. Parada da entrega alinhada com a porta da loja. Luz na área de entrega à noite |
| 03/10/2026, por volta de 17h40 e 18h, versões 13 e 14 | O 911 Carrera S do cliente, convertido do arquivo do Blender: no tablado da loja, na entrega (laranja) e na pista (azul), com rodas girando e faróis. Na 14, o emblema e uma tela de diagnóstico |
| 06/10/2026, por volta de 12h30, versão 15 | Quatro carros reais nos showrooms, com a versão leve na abertura e a detalhada de perto |
| 06/10/2026, 15h08, versão 16 | Os 18 carros que o Eduardo mandou, com os materiais e as texturas do arquivo de cada autor; vista Carros, que passa por todos; créditos; refletores nos showrooms |
| 06/10/2026, 20h04, versão 17 | Modo Fotos: 17 pontos no terreno, 25 cenas da biblioteca de referências, 32 poses, imagem e prompt. Capacidade de download. Refletores dos showrooms sem perda de força com a distância |
| 06/10/2026, 20h40 | Mapa para jogo: três arquivos GLB da versão 17 (mapa, mapa com carros, casca de colisão). Não muda a página no ar |
| 07/10/2026 | Kit do terreno para o menu game car ([[altera-garage-terreno-gox]]): mapa, 17 pontos de foto, 19 vagas e três luzes, com uma proposta de pôr do sol (sol onde ele se põe de verdade no lote). Estudo de vídeo unificado, com os guias da montagem gravados do modelo ([[imobiliario-estudo-vfx-unificado]]). Nada disso muda a página no ar. A versão 18 ficou pronta, sem publicar |
| 12/10/2026 | Terceiro guia gravado do modelo, na altura dos olhos (`CAM=rua` no `montagem.py`; quadros com `quadros.py ... rua`), e os três modelos de montagem lado a lado no estudo de vídeo ([[imobiliario-estudo-vfx-unificado]], versão 4). Não muda a página no ar |
| 12/10/2026 | Curadoria do interior: a apresentação Interior da Loja GoX compara os 25 renders com o modelo. A divisão do 2º andar bate com a planta; o acabamento e os móveis dos dois andares ficam longe do projeto. A correção espera as respostas do Eduardo (IMB-048). Não muda a página no ar |

## Relacionadas
- [[gox-modelo-3d-loja]]
- [[gox-loja-externa-3d-codigo]]
- [[gox-loja-externa-3d-carros]]
- [[gox-loja-externa-3d-fotos]]
- [[gox-loja-externa-3d-mapa-de-jogo]]
- [[altera-garage-terreno-gox]]
- [[imobiliario-estudo-vfx-unificado]]
- [[gox-loja-ficha-do-projeto]]
- [[imobiliario-metodo-terreno-e-entorno]]
- [[imobiliario-metodo-projeto-3d]]
- [[imobiliario-demandas]]
- [[nucleo-imobiliario]]
