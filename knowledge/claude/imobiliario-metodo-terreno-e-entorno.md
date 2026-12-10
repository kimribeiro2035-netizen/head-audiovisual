---
tags: [imobiliario, metodo, terreno, implantacao]
criado: 2026-10-01
atualizado: 2026-10-06
fonte: claude-project-vmf
---

# Método — terreno, implantação e entorno

Como a loja GoX foi colocada no lote real de 2.500 m², com ruas, acessos, vizinhança, trânsito e montagem animada. Extraído do chat "IMOBILIARIO - VFX" (01 e 02/10/2026, página "GoX Loja Externa 3D", até a versão 12). É a parte que muda a cada novo local.

Volta para [[nucleo-imobiliario]]. O prédio em si está em [[imobiliario-metodo-projeto-3d]]. O código da página, os testes e o passo a passo para retomar estão em [[gox-loja-externa-3d-como-foi-feito]].

## 1. Insumos que o terreno usou

| Insumo | Para que serviu |
|---|---|
| Captura de satélite com o lote marcado e os acessos anotados | Forma do lote, ruas, vizinhança |
| Área oficial do lote (2.500 m²) | Dar escala ao mapa |
| Foto aérea anotada e croqui à mão | Onde fica cada coisa dentro do lote |
| Foto aérea limpa do projeto | Quantas saídas há na ponta do lote, onde ficam os canteiros, a forma do telhado do posto |
| Render aéreo e renders do posto | Cobertura, zebra da pista, eletroposto |
| Planta cotada do prédio | Tamanho real do que vai ser implantado |
| Capturas de tela do cliente usando a página | Defeitos que só aparecem no computador dele |

Não havia levantamento topográfico. Divisas, ruas e posições são aproximadas.

## 2. Dar escala ao mapa

1. Traçar o polígono do lote sobre a captura, em pixels.
2. Calcular a área do polígono (fórmula do cadarço).
3. Fator de escala = raiz de (área oficial ÷ área em pixels). Na georreferência final da GoX, cada pixel do mapa valia 0,1324 m.
4. Conferir os lados que saem dessa escala. Na GoX: R. Musas cerca de 97 m, fundo 38,5 m, alça de acesso 59,5 m, avenida 46 m.
5. Desenhar uma grade de 10 m e de 5 m sobre o mapa e ler nela a posição das vias.
6. Depois de modelar, desenhar as vias do modelo por cima do mapa e corrigir o que não bate. Na GoX isso moveu a alça 0,7 m, acrescentou a terceira faixa da avenida e corrigiu a R. Musas: o eixo, que estava a 7 m da divisa em toda a extensão, passou a chegar a 4,8 m na esquina.

Com o endereço em mãos, vale conferir no mapa as larguras e os sentidos das vias antes de modelar. Em 02/10 o satélite do Google foi aberto para conferir a entrada do posto. A imagem batia com a captura, mas era anterior à obra: o lote aparecia em terra. O satélite confirma traçado e sentido das vias; não confirma o que foi construído depois. Via nova se confirma com foto ou risco do cliente.

## 3. Convenções do terreno

- Metros, y para cima.
- Eixos nomeados pelas ruas, não por norte e sul. Na GoX: +z é a ponta do lote na esquina, −z o fundo, −x a R. Musas, +x a alça e a avenida.
- O prédio fica num grupo próprio, com posição e giro. O terreno fica em outro grupo, sem giro. Mudar a implantação é mudar a posição e o giro desse grupo.

## 4. Implantar o prédio

1. Não implantar pela foto. Pedir o croqui e o mapa antes.
2. Confirmar três coisas com o cliente: onde o prédio fica no lote, para onde cada fachada vira, por onde entra e sai carro.
3. Colocar o grupo do prédio com posição e giro e só então detalhar o resto.

Decisões de implantação da GoX: loja no centro da pista em anel; a lateral com a torre e o contêiner em balanço virada para o posto; uma fachada para a avenida e outra para a R. Musas; três acessos (saída única na esquina, por trás do posto; entrada do posto e da loja na reta da alça; entrada da loja pela R. Musas).

## 5. O que foi modelado dentro do lote

- Piso de asfalto, gradil com três aberturas, portão de correr na saída, placas de entrada e saída, setas de fluxo, linha de retenção.
- Pista em anel com zebra vermelha e branca, centrada no prédio. Funciona como rotatória: a zebra de fora abre para entrar e para sair.
- Área de entrega na própria rotatória, embaixo do contêiner em balanço dos fundos da loja.
- Canteiro central com palmeiras entre o posto e a loja, com calçada e travessia de pedestres.
- Dois showrooms: um do lado da avenida, com ilha gourmet e portão para carro, e um no fundo.
- Cobertura em V de duas águas com eletroposto de três carregadores e quiosque. A metade esquerda é a do Chopum: só coberta, com a faixa de saída passando por baixo.
- Canteiros com meio-fio: do gradil da R. Musas, do quiosque, do pilar em V até a placa de saída e do canto da avenida.
- Estacionamento de 6 vagas mais 1 PNE junto à R. Musas. A pista ocupa quase toda a largura do lote, então as vagas não couberam ao lado dela.

Medidas e pendências desses elementos estão em [[gox-modelo-3d-loja]].

## 6. Circulação dentro do lote

O pátio não pode ser um asfalto sem definição. O desenho das faixas, dos canteiros e dos portões responde a perguntas que o cliente faz olhando o modelo.

1. **Sentido único.** Um circuito só, com um sentido. Na GoX, anti-horário: sobe pelo lado das vagas do posto, contorna e desce pelo outro lado até a saída.
2. **Contar as saídas na foto do projeto.** A foto aérea da GoX mostrava uma saída, com portão. O modelo tinha deixado a ponta inteira aberta, com duas faixas.
3. **Medir o raio de cada curva de entrada.** O portão perto da esquina obrigava a um retorno com 2,6 m de raio. Portão se põe na reta da via, antes da curva dela, e largo: na GoX, 12 m de vão e curvas de 6 a 8 m de raio.
4. **Quem entra chega de frente ao que veio fazer.** O carro da recarga entra quase alinhado com a baia e não passa rente a quem já está parado.
5. **Divisa entre os usos.** Entre o posto e a loja, um canteiro com meio-fio, uma travessia e setas. Ele separa quem sobe de quem desce e diz onde o pedestre atravessa.
6. **Levar o cliente a ver o produto.** Fechar a saída curta faz quem recarrega dar a volta na loja e passar pelos showrooms. É decisão comercial, tomada pelo cliente.
7. **Entrada que não vira saída.** A entrada pela rua residencial fica só entrada; a geometria e a pintura têm de deixar isso claro.
8. **A entrega do produto também é um trajeto.** Na GoX, o carro contratado sai do showroom, usa a mesma circulação dos clientes e para num ponto coberto junto à loja, onde o assinante assume. O assinante aparece: espera sentado atrás da recepção, sai pela porta lateral quando o carro para e entra pelo lado do motorista. O trajeto mostra de onde o carro vem, onde o cliente espera e por onde os dois saem.
9. **Medir a varredura da traseira em curva apertada.** Na saída do showroom, uma curva de 3 a 4 m de raio fazia a traseira bater no batente do portão. Ficou com 5 m de raio, portão mais largo e a quina do canteiro chanfrada.
10. Separar no texto o que vem do projeto do que é proposta. Na GoX, a saída única vem da foto aérea; o portão na reta, o canteiro central, a rotatória e o ponto de entrega são proposta, sem projeto.

## 7. Entorno

- Vias como linhas suavizadas, cada uma com pavimento, pintura tracejada e talude.
- Na GoX: R. Musas, R. Cosmos, Av. Raja Gabáglia com canteiro, alça de acesso, alça em laço e MGC-356 com viaduto.
- Vizinhança simplificada: casas com cor por vértice, árvores em instâncias, terreno vizinho.
- Rótulos de áreas e ruas em HTML sobre o modelo. Os que se sobrepõem somem por ordem de importância.

## 8. Trânsito

- 20 rotas, 147 carros, ciclo de 120 s. Cada rota é amostrada a cada metro, com limite de velocidade pela curva, aceleração e frenagem.
- Velocidades usadas: avenida 15 m/s, rodovia 19, alça 11, rua local 7,5, dentro do lote 3,4.
- Cruzamentos guardam janelas de tempo, para um carro não alcançar o outro.
- Carros desenhados por instância: dois tipos (sedã e SUV), três malhas por tipo. Nas rampas o carro inclina com a via.
- Quatro trajetos dentro do lote mostram o uso: cliente pela rua, cliente pela avenida, recarga no eletroposto e entrega do carro ao assinante. Cada um para onde o trajeto manda, com uma frase do que está fazendo.
- **Reação ao outro carro.** O cliente cobra trânsito de verdade. Na rotatória, quem chega para na linha tracejada, espera o carro da pista passar e entra atrás.
- **Horário da rotatória.** O carro da pista dá um número inteiro de voltas por ciclo (seis, na GoX: uma a cada 20 s). Quem usa a rotatória cruza a entrada em instantes separados por um múltiplo dessa volta. Assim o carro da pista está sempre no mesmo lugar quando alguém chega, e a preferência funciona para todos sem ajuste caso a caso.
- **Carro da pista com dois modos.** No normal, velocidade constante. No drift, ele acelera e anda de lado só nos intervalos em que a rotatória está livre, dá voltas inteiras a mais e volta ao ritmo normal antes de o próximo cliente chegar. Os dois modos convivem com o mesmo trânsito.
- **Pessoa na cena segue o relógio do carro.** O assinante é função do tempo do carro da entrega: levanta, sai e entra sempre no instante certo, em qualquer ponto do ciclo. O carro para onde a porta do motorista fica de frente para a porta da loja.
- **A largura da pista limita o que o carro faz.** Com 2,60 m entre as zebras, as quatro rodas no asfalto e folga para as quinas do prédio e os pilares, o carro não passa de 14° de lado. O número saiu da conta do envelope do carro, não do gosto.
- Checagem numérica do ciclo inteiro, a cada 0,1 s, nos dois modos do carro da pista: retângulo de cada carro contra todos os outros e contra os obstáculos fixos do lote (gradil, canteiros, quiosque, carregadores, pilares, placas, zebra, vidro de showroom). Tem de dar zero.
- O trânsito é ilustrativo. Não é estudo de tráfego.

## 9. Vistas, modos, montagem, câmera e noite

- Onze vistas prontas: Terreno, Entorno, Implantação, Posto, Frente, Fundos, Lateral, Loja, 2º pavimento, Interior, Térreo.
- Três modos de visualização: **Render**, **Maquete** (tudo em material de argila) e **Depth map** (tons de cinza, claro é perto). O depth map é o que liga o modelo ao vídeo com IA: ver [[imobiliario-metodo-video-ia]].
- Corte da loja em três estados: fechada, térreo, 2º piso.
- **Montagem animada do chão ao céu**, com linha do tempo de 11,5 s e fases. Cada peça guarda o instante em que entra; o deslocamento é feito no shader, então funciona mesmo com a geometria fundida. Ordem publicada desde a versão 9: piso do térreo, térreo, carros e móveis do térreo, escada, 2º piso, contêineres e fachada, torre e telhado, showrooms e posto. O efeito de "cair no lugar" no final fica só para o que está do lado de fora: brises, logos, cobertura do posto, carros do pátio, palmeiras. Carros de dentro da loja não caem.
- **Câmera que segue um carro:** clique em qualquer carro, vista por trás ou de dentro da cabine. É o jeito de o cliente percorrer a entrada, a rotatória, a entrega e a saída como motorista.
- **Botão Normal e Drift** para o carro da pista, com fumaça nos pneus e marca no asfalto.
- **Modo noite:** céu com lua, estrelas em pontos, Via Láctea, aurora e estrelas cadentes; chão com postes, janelas acesas, luz de jardim, facho de farol e lanternas. Nada é luz calculada: são manchas e pontos somados à imagem, uma chamada de desenho por tipo. A noite não pode ficar escura a ponto de parecer que só a loja funciona.

## 10. Antes de publicar: o que só aparece na placa de vídeo

O teste automático roda num navegador sem placa de vídeo. Ele não mostra um tipo de defeito que o cliente vê na hora: **duas faces no mesmo plano, viradas para o mesmo lado, uma por cima da outra.** A placa alterna entre as duas e a superfície treme quando a câmera se move.

1. Rodar a auditoria de faces no mesmo plano (na GoX, o roteiro `zf.py`). Ela acha os casos por conta, sem depender de captura.
2. Corrigir afastando 1 cm, ou encurtando a peça para ela encostar em vez de atravessar.
3. Peça inclinada embaixo de telhado inclinado é prisma cortado paralelo ao telhado. Caixa reta fura a chapa.
4. Movimento circular se calcula pelo círculo. Percurso amostrado em polígono dá tranco no rumo.
5. Dizer ao cliente que a correção foi feita pela conta e pedir que ele confirme no aparelho dele.

Na GoX a auditoria achou, além dos dois pontos que o cliente fotografou: paredes e tampa dos contêineres, torre contra as lajes, lajes sobrepostas, parede do showroom contra o piso, calçada contra o meio-fio.

## 11. Exportar para o Blender ou para um jogo

O modelo é código. Para sair da página ele precisa virar malha comum, e os truques que a página usa não existem em arquivo 3D. O que o gerador da versão 17 faz (06/10/2026), e que vale para qualquer local:

- Aplica a posição nos vértices e deixa tudo em metros, sem giro nem escala nos nós. Na página, a loja é modelada em centímetros e girada.
- Desfaz as peças repetidas (instâncias), junta uma malha por material em cada área e limita o tamanho de cada malha.
- Separa o lote do entorno, para o lote poder ser encaixado em outro mundo.
- Tira o que é só da página: atributos da montagem animada, trânsito, céu, noite.
- **Abre as portas.** Num modelo feito para ser visto de fora, o vidro da fachada é contínuo e a porta é só moldura. Num jogo isso tranca o prédio. As portas viram peças soltas e a casca de colisão fica com os vãos livres.
- Gera à parte uma casca de colisão, sem pintura de solo, folhas, copas, letreiros e brises.
- Confere fora da página: validador oficial do glTF, um leitor neutro, o Blender e um teste de alcance (por onde um personagem e um carro conseguem passar).

O caso da GoX, com os arquivos, os grupos e as medidas: [[gox-loja-externa-3d-mapa-de-jogo]]. O primeiro `gox-loja-externa.glb`, de 01/10, foi substituído por esses.

## 12. Estratégia do local

Para levar a loja a outro terreno, o modelo responde a perguntas de implantação antes de qualquer obra. São perguntas a responder com o cliente e com o arquiteto; os números de recuo, ocupação e vagas vêm da legislação da cidade, não deste método.

| Pergunta | O que o modelo mostra |
|---|---|
| A loja com a pista cabe no lote? | O anel da pista sobre o polígono real. Ver a medida do anel em [[imobiliario-checklist-novo-local]] |
| Qual fachada vira para a via de maior fluxo? | Vistas a partir da rua e do carro em movimento |
| A torre com o logo é vista de onde? | Vista "Entorno" e câmera na altura do motorista em cada via |
| Por onde o carro entra, circula e sai? | Setas de fluxo, raio das curvas de entrada, trajetos dos clientes, câmera que segue o carro |
| O carro entra sem curva fechada e sem raspar em quem está parado? | Checagem de colisão do ciclo e folga de cada trajeto contra os obstáculos |
| Onde o cliente recebe o carro? | Trajeto de entrega: do showroom até o ponto coberto junto à loja |
| A pista comporta o que se quer mostrar nela? | Envelope do carro na pista: largura, folgas e ângulo máximo de lado |
| Onde ficam as vagas? | Vagas desenhadas em escala |
| Quem divide o lote com a loja? | Na GoX: eletroposto e Chopum. Em outro lote, outros usos |
| O que separa um uso do outro? | Canteiro, travessia e faixas entre o posto e a loja |
| Quantos showrooms e onde? | Volumes posicionados e medidos |
| O que o vizinho e a rua veem à noite? | Modo noite |

## 13. Erros e lições

| O que aconteceu | Lição |
|---|---|
| Implantação deduzida de uma foto aérea e refeita depois pelo croqui e pelo mapa: loja no fundo, praça circular, anexo que depois sumiu | Mapa com o lote marcado e croqui antes de implantar |
| O que foi modelado como rotatória era, no mapa, uma alça em laço subindo ao viaduto | Grade sobre o mapa antes de desenhar vias |
| Otimização aplicada na página errada, a da outra conversa | Conferir o link da página antes de mexer |
| Carros internos na fase de queda final pareciam cair do 2º piso | Combinar a ordem da montagem antes de animar |
| Rótulos sobrepostos | Prioridade de rótulos desde o início |
| GLB não regerado depois da última versão | Regerar o GLB a cada publicação |
| Ponta do lote aberta com duas saídas, quando a foto aérea do projeto mostrava uma, com portão | Conferir cada acesso contra a foto do projeto antes de desenhar |
| Portão de entrada perto da esquina: retorno com 2,6 m de raio, rente ao carro que recarregava | Medir o raio das curvas de entrada; portão na reta da via |
| Renders novos do posto usados para refazer o telhado e as alturas que já estavam certos | Imagem nova completa o que estava aprovado; antes de trocar, conferir contra a foto aérea |
| Foi dito ao cliente que o Chopum não existia; estava anotado por ele na foto aérea | Não remover elemento do cliente sem reler as anotações dele |
| Um quiosque e um carro parado inventados para o Chopum | Não inventar uso; se a função não está definida, deixar vazio e perguntar |
| Numa captura de teste, o carro que entrava na rotatória aparecia em cima do carro da pista | Carro da pista no relógio do trânsito e dentro da checagem; quem entra dá a preferência |
| Modo noite escuro, com céu neutro e faróis fracos | Noite se confere na vista aérea e na câmera do motorista, não só na fachada |
| O cliente vê toda imagem de teste aberta durante o trabalho | Imagem de teste errada vira reclamação; conferir a cena antes de abrir a captura |
| "Tremido da logo" corrigido às cegas, afastando a logo da chapa. O defeito continuou e o cliente mandou captura | Defeito que só aparece na placa de vídeo se acha por conta, não por captura. A causa era outra peça, no mesmo plano da chapa |
| Borda do telhado do posto piscando e ponta do pilar acima do telhado | Auditoria de faces no mesmo plano antes de publicar; peça inclinada cortada paralela ao telhado |
| Carro da pista aos trancos | Círculo exato em vez de polígono; laço de desenho a até 60 quadros por segundo |
| Traseira dos carros do showroom atravessando a parede de fundo | Olhar o showroom também pelo lado de fora, da rua |
| Curva de saída do showroom apertada: a traseira batia no batente | Medir a varredura da traseira; raio de 5 m, portão mais largo, quina chanfrada |
| Uma planta nova dentro da loja mudou o trânsito inteiro: ela usava o mesmo sorteio que distribui palmeiras, casas e horários dos carros | Peça nova devolve a semente do sorteio. Depois de qualquer mudança, conferir a primeira linha da checagem do trânsito: os horários têm de ser os mesmos |
| O carro da entrega parava 85 cm além da porta da loja | Conferir onde o carro para de verdade, não o ponto teórico |
| Drift pedido "realista": na pista de 2,60 m ele não passa de 14° de lado | Fazer a conta do envelope antes de prometer o efeito; dizer o limite ao cliente e oferecer a mudança que resolve (pista mais larga) |

## Relacionadas
- [[nucleo-imobiliario]]
- [[gox-modelo-3d-loja]]
- [[gox-loja-externa-3d-como-foi-feito]]
- [[gox-loja-externa-3d-mapa-de-jogo]]
- [[gox-loja-ficha-do-projeto]]
- [[imobiliario-metodo-projeto-3d]]
- [[imobiliario-metodo-video-ia]]
- [[imobiliario-checklist-novo-local]]
