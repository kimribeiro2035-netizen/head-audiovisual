# GoX — Modelo 3D da loja externa e do terreno

Nota da página **GoX Loja Externa 3D** (https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg), do chat "IMOBILIARIO - VFX". Atualizada na **versão 17**, publicada em 06/10/2026 às 20h04. Como a página é feita, como se testa e como outro Claude ou outra IA retoma o trabalho: [[gox-loja-externa-3d-como-foi-feito]]. O que entrou depois da versão 12 tem nota própria: os carros reais ([[gox-loja-externa-3d-carros]]), o modo Fotos ([[gox-loja-externa-3d-fotos]]) e o mapa para jogo ([[gox-loja-externa-3d-mapa-de-jogo]]).

## Fontes
- Volume externo, torre e fachada: render "LOJA EXTERNA - CONSTRUINDO".
- 2º pavimento: planta "Levantamento com acréscimo de área 03" (ZWCAD, esc. 1:50, cotas em cm), recebida em 01/10/2026.
- Localização real: mapa de satélite enviado pelo Eduardo (01/10/2026), com o lote marcado em vermelho e roxo e duas entradas anotadas.
- Distribuição no lote: foto aérea anotada (CHOPUM na metade esquerda da cobertura, POSTO na direita) e croqui à mão do Eduardo (01/10/2026).
- Render aéreo "TH Motors": cobertura em níveis e zebra da pista.
- Posto: dois renders do eletroposto "Eletrovia" (01/10/2026, 23h21) e a foto aérea limpa "posto visto de cima" (02/10/2026, 00h06). A marca Eletrovia foi trocada pelo ícone da GOX.
- Projeto interno: 25 renders (01/10/2026) do térreo, do 2º piso e do showroom.
- A marca do modelo é GoX, por decisão do Eduardo, embora os renders usem TH.
- Térreo: sem planta ainda. O interior do térreo foi montado pela leitura dos renders e é provisório.
- Satélite do Google conferido em 02/10/2026 (01h10): mostra o lote ainda em terra, a alça passando ao lado e a alça em laço. Não mostra nenhuma via nova. A imagem é anterior à obra.
- Duas capturas de tela do Eduardo, tiradas no computador dele (02/10/2026, 02h26 e 02h29): defeitos de desenho no contêiner amarelo do telhado e na cobertura do posto.
- Carros: o 911 Carrera S que o Eduardo comprou no 3DExport (arquivo do Blender, 03/10/2026) e 18 arquivos GLB de outros autores, mandados por ele em 06/10/2026.
- Poses e ângulos de foto: a biblioteca de referências da GoX ([[gox-biblioteca-de-poses]]) e as cenas do Altera Garage ([[altera-garage]]).

## Decisões do Eduardo
- A loja fica no centro do círculo, com a pista ao redor.
- A lateral da loja com a torre e o container em balanço fica virada para o posto.
- A loja tem fachada na frente e nos fundos (vidro, brises amarelos e letreiro GOX). No terreno, uma fica para a avenida e a outra para a R. Musas.
- O logo X aparece nas quatro faces da torre preta.
- Dois showrooms: um ao longo do lado da avenida e outro no fundo, atrás da loja.
- O posto é um eletroposto. O quiosque amarelo é do posto, não da loja.
- **Uma saída só, na esquina:** a faixa que passa por trás do posto. A saída da direita não existe (02/10, 00h24).
- **Divisão entre o posto e a loja:** marcação de pista, calçada ou arborização (02/10, 00h24).
- **Entrada do posto maior ou mais para cima**, sem curva fechada e sem passar rente a quem está recarregando (02/10, 01h01).
- **Rotatória com trânsito de verdade:** quem entra reage ao carro que já está lá; espera passar ou entra junto, nunca atravessa (02/10, 01h28).
- Quem recarrega deve dar a volta na loja e ver os carros do showroom antes de sair.
- **Entrega do carro ao assinante** (02/10, 02h12 e 02h19): o carro contratado sai do showroom do lado da avenida, passa ao lado do canteiro central, entra na rotatória e para embaixo do contêiner amarelo dos fundos da loja. O assinante espera na sala de espera, atrás da recepção. Quando o carro para, ele sai, entra no carro e o carro vai embora.
- **Carro azul da pista com dois modos, normal e drift,** escolhidos por um botão. O drift tem de ser realista e soltar fumaça durante o percurso (02/10, 02h35).
- Projeto premium: o modo noite e o acabamento têm de estar nesse nível.

## Localização e lote (pelo mapa)
- Lote em cunha na esquina da R. Musas com a Av. Raja Gabáglia. A ponta fica na esquina; o fundo encosta no terreno vizinho.
- Lados medidos no mapa, na escala que fecha 2.500 m²:

| Lado | Medida aprox. |
|---|---|
| R. Musas (reto) | 97 m |
| Fundo (terreno vizinho) | 38,5 m |
| Alça de acesso | 59,5 m |
| Av. Raja Gabáglia | 46 m |

- Entorno modelado: R. Musas com fileiras de casas até a R. Cosmos, Av. Raja Gabáglia com duas pistas e canteiro, alça ao longo do lote, alça em laço, MGC-356 com viaduto e terreno vizinho ao fundo.
- No mapa, a parte roxa é a ponta do lote (zona do posto) e a vermelha é a zona da loja.

## Distribuição no lote (do fundo para a esquina)
- **Showroom do fundo:** 27,8 × 5,5 m, vidro voltado para a loja.
- **Rotatória:** a pista em volta da loja. Raio interno 10,74 m, faixa de 2,60 m, diâmetro externo 26,7 m (a medida antiga de 31,8 m estava errada). Zebra vermelha e branca nas duas bordas; a de fora abre em dois trechos, um para entrar (lado da avenida) e um para sair (lado da R. Musas). Sentido anti-horário, com setas e linha tracejada de "dê a preferência" na entrada.
- **Área de entrega:** na própria rotatória, embaixo do contêiner amarelo em balanço dos fundos da loja. É onde o carro contratado para e o assinante assume. O carro para com a porta do motorista de frente para a porta lateral da loja. No modelo tem o rótulo "Entrega".
- **Canteiro central:** gramado com palmeiras, sebe e meio-fio, cerca de 6 × 13 m, entre a faixa que sobe para a loja e o corredor das vagas. É a divisa entre o pátio do posto e a loja. Uma calçada corta o canteiro e liga a travessia de pedestres do posto à loja. A quina voltada para o showroom da avenida é chanfrada (1,1 m), para o carro da entrega fazer a curva.
- **Estacionamento:** 6 vagas + 1 PNE junto ao gradil da R. Musas.
- **Showroom da avenida:** 15,5 × 5,2 m, com ilha gourmet e um portão de 3,5 m por onde sai o carro da entrega (o laranja).
- **Posto, sob a cobertura em V (9,6 × 13 m):**
  - Telhado de duas águas que sobem do eixo (5,2 m) para as bordas (6,6 m): chapa amarela do lado da R. Musas, laranja do lado das vagas, com faixas brancas. Forro ripado de madeira com linhas de LED.
  - Pilar em V amarelo com moldura preta, de frente para a esquina. Os braços são cortados paralelos ao telhado e terminam 10 cm abaixo da chapa.
  - Quiosque de chapa amarela perfurada (3,4 × 3,0 m, 2,9 m de altura) com o ícone da GOX nas duas pontas, portas de vidro para as vagas e banheiro PCD atrás.
  - Três carregadores em linha no eixo e três baias de recarga do lado da avenida.
  - Jardim do quiosque no miolo do balão do posto; calçada e travessia ao lado.
- **Chopum:** a metade esquerda da cobertura. Fica só coberta, sem nada construído; a faixa de saída passa por baixo dela.
- **Canteiro do gradil da R. Musas:** acompanha a faixa de saída até a ponta, com palmeiras.
- **Ponta do lote:** canteiro das palmeiras do pilar em V até a placa SAÍDA, emendado num jardim que fecha o canto da avenida.

## Acessos e circulação (versão 12)

| Acesso | Onde | Como |
|---|---|---|
| Entrada · posto + loja | Na reta da alça, logo depois do showroom da avenida | Portão de cerca de 12 m. Quem desce a alça entra com curva de 6 m (loja) ou 8 m (recarga) de raio |
| Entrada · loja | R. Musas | Só entrada |
| Saída · posto + loja | Esquina, por trás do posto | Única. Portão de correr de 3,4 m; o resto da ponta é fechado com gradil |

- Mão única, no sentido anti-horário: sobe pelo lado das vagas do posto, contorna (no balão do posto ou na rotatória) e desce pelo corredor das vagas, por baixo da metade do Chopum, até a saída.
- O portão antigo, perto da esquina, obrigava a um retorno com 2,6 m de raio. Foi fechado.
- A saída única vem da foto aérea do projeto. São proposta de circulação, sem projeto: o portão na reta da alça, o canteiro central, o uso da pista como rotatória e a entrega do carro embaixo do contêiner dos fundos.

## Trânsito
- 20 rotas, 147 carros e o carro azul da pista. Ciclo de 120 s.
- Rotas dentro do lote, que também são os trajetos prontos da câmera:

| Trajeto | O que faz |
|---|---|
| Cliente pela R. Musas | Sobe a rua, entra pelo portão da loja, estaciona na 6ª vaga, sai por trás do posto |
| Cliente pela avenida | Entra pelo portão da alça, cruza o pátio, estaciona na 5ª vaga, sai por trás do posto |
| Recarga no eletroposto | Entra pelo portão quase de frente para a 3ª baia, recarrega, sai de ré, sobe até a rotatória, para e dá a preferência ao carro azul, dá a volta na loja e sai por trás do posto |
| Entrega ao assinante | Espera 16 s no showroom da avenida, sai pelo portão, vira à direita com 5 m de raio, sobe pela faixa ao lado do canteiro central, para na linha tracejada e dá a preferência ao carro azul, entra na rotatória, para 7 s embaixo do contêiner dos fundos, o assinante entra, o carro completa a volta e sai por trás do posto |

### O assinante (versão 12)
A cena inteira segue o relógio do carro da entrega. Os tempos contam do instante em que o carro começa a esperar no showroom.

| Quando | O que acontece |
|---|---|
| 1 s | O assinante aparece na recepção e anda até a sala de espera, atrás do painel de tela amarela |
| 5,6 s | Senta no sofá, de frente para o vidro dos fundos, de onde se vê o carro chegar |
| 33 s | O carro já está na rotatória. Ele levanta e vai até a porta lateral |
| 37,7 s | O carro para embaixo do contêiner. A porta de vidro corre para os lados |
| 38,2 s | Ele sai, anda até a porta do motorista e entra |
| 41 s | Está ao volante |
| 44,7 s | O carro sai, completa a volta e deixa o lote pela esquina |

- **Sala de espera:** no lugar do bloco fechado que havia atrás da recepção. Sofá, mesa de centro, poltrona, planta e tapete. É aberta para a loja e tem vidro para os fundos.
- **Porta lateral:** de correr, com duas folhas de vidro, no pano de vidro dos fundos, embaixo do contêiner amarelo. Abre quando o carro para e fecha depois que o assinante passa.
- O assinante só aparece com a camada "Trânsito" ligada e depois que a montagem animada termina.
- Quem traz o carro do showroom não aparece: o carro chega sozinho, como todos os do modelo.

### Carro azul da pista
- **Normal:** seis voltas por ciclo, uma a cada 20 s, a 13,6 km/h, no mesmo relógio do trânsito e no mesmo sentido.
- Os dois carros que usam a rotatória (recarga e entrega) chegam à entrada com 20 s de diferença, sempre logo depois de o carro azul passar: param na linha, ele passa na frente e eles entram atrás. Menor distância entre eles, de centro a centro: 4,3 m.
- **Drift:** nos 68 s do ciclo em que não há cliente na rotatória nem chegando a ela, o carro azul acelera até cerca de 35 km/h, anda de lado (até 14,5°), dá cinco voltas a mais e volta ao ritmo normal antes de o próximo cliente chegar. Com cliente na rotatória ele anda normal, e o painel de quem acompanha o carro diz em quantos segundos o drift volta. Ele passa cerca de metade do ciclo de lado (53%).
- **Por que só 14°:** a pista tem 2,60 m entre as zebras. Com as quatro rodas no asfalto, a lataria passa a 26 cm dos pilares dos contêineres e a 27 cm da quina do térreo da loja. Para andar a 25° ou 30° de lado, a pista teria de ter cerca de 3,6 m. Os pilares dos contêineres foram afastados 25 cm para dar essa folga.

### Conferência
- Conferência numérica do ciclo inteiro (passo de 0,1 s), nos dois modos do carro azul: nenhum par de carros se toca e nenhum carro encosta em gradil, canteiro, quiosque, carregador, zebra, vidro de showroom ou pilar.
- Menor folga do carro da entrega: 32 cm, na quina chanfrada do canteiro central.
- Enquanto o assinante está do lado de fora, o carro azul está do outro lado da loja, de 16 a 22 m dali. Ele passou pela área de entrega 4 s antes de o carro parar.
- Troca de normal para drift e de volta em 552 instantes do ciclo: o carro azul nunca dá salto de posição e sempre volta ao ritmo normal.
- O trânsito é ilustrativo. Não é estudo de tráfego. O drift também é ilustrativo.

## O que a página faz
- Doze vistas prontas, modos render, maquete e depth map, rótulos de áreas e ruas, nomes dos ambientes editáveis.
- **Carros reais (versões 13 a 16):** 19 carros parados, na loja, nos dois showrooms, nas vagas e no eletroposto, mais o 911 da entrega e o da pista. De longe aparecem numa versão leve; de perto, com os materiais e as texturas do arquivo de cada autor. A vista **Carros** passa por todos, um a um, com o nome e o crédito. Lista, licenças e conversão: [[gox-loja-externa-3d-carros]].
- **Fotos (versão 17):** 17 pontos marcados no mapa do terreno onde um carro pode ser fotografado. Em cada um se escolhe o carro, uma das 25 cenas da biblioteca de referências (pose do personagem e ângulo da câmera) ou um enquadramento só do carro, o formato e dia ou noite. Sai a imagem do cenário enquadrada e o prompt em inglês para gerar a foto. Como usar e como funciona: [[gox-loja-externa-3d-fotos]].
- **Montagem animada (11,5 s, 9 fases):** piso do térreo, térreo, carros e móveis, escada, 2º piso, contêineres e fachada, torre e telhado, showrooms e posto. No fim, só o que está do lado de fora sobe, fica suspenso e cai: brises, logos, cobertura do posto, carros do pátio e palmeiras.
- **Seguir um carro:** clicar em qualquer carro, ou no botão "Seguir um carro". Câmera por trás ou de dentro da cabine, com o nome do trajeto, a velocidade e o que o carro está fazendo. Esc sai. Trajetos prontos: Loja · R. Musas, Loja · avenida, Recarga, Entrega e Pista.
- **Entrega com o assinante:** no trajeto "Entrega", a câmera acompanha o carro do showroom até o contêiner dos fundos e mostra o assinante saindo pela porta lateral e entrando no carro.
- **Carro da pista, Normal ou Drift:** botão de dois estados em "Carro na pista", no painel de camadas, e de novo no painel de quem acompanha o carro azul. No drift o carro anda de lado, inclina a carroceria, solta fumaça pelos pneus de trás e deixa no asfalto uma marca de pneu que some aos poucos.
- **Modo noite:** lua grande com clarão, estrelas nítidas, Via Láctea subindo a oeste, aurora discreta ao norte e estrelas cadentes. No chão: postes com poça de luz, janelas acesas, luz de jardim nas palmeiras, faróis altos com o facho no asfalto, lanternas que acendem mais forte na freada e luz de ré. A fumaça do drift escurece à noite.
- Nomes dos ambientes gravados na página: ADM 1, ADM 2, Marketing, Marketing Studio, Copa + Descompressão, Comercial.

## Correções de desenho (versões 10 e 11)
Todas vieram do uso da página no computador do Eduardo. No navegador de teste, sem placa de vídeo, nenhuma aparecia.

| O que se via | O que era | Como ficou |
|---|---|---|
| Risco escuro tremendo embaixo da marca GOX, no contêiner amarelo do telhado | Uma platibanda passava por dentro do contêiner, no mesmo plano da chapa. Não era a marca | A platibanda para onde o contêiner começa. A máscara da marca também foi limpa |
| Borda do telhado do posto tremendo | A testeira ficava no mesmo plano da ponta da chapa | Testeira 1,5 cm à frente da chapa e 1 cm abaixo do topo |
| Ponta do pilar em V aparecendo acima do telhado | O braço do pilar era uma caixa reta; o canto de cima passava 19 cm da chapa | Braços cortados paralelos ao telhado, 10 cm abaixo da chapa |
| Traseira dos SUVs do showroom da avenida atravessando a parede de fundo | Os carros estavam recuados demais | Carros centrados entre o vidro e a parede |
| Carro azul aos trancos | Percurso em polígono, com o rumo mudando de 3° em 3°, e limite de 30 quadros por segundo | Círculo exato e até 60 quadros por segundo |

Depois das duas capturas, o modelo inteiro passou por uma auditoria de faces no mesmo plano (duas faces coplanares, viradas para o mesmo lado, uma por cima da outra). Também foram corrigidos: paredes, tampa e perfis dos contêineres; torre contra as lajes; lajes de cobertura e de piso que se sobrepunham 10 cm; parede de fundo do showroom contra o piso; calçada do canteiro contra o meio-fio; porta do elevador contra o aro; parede interna que chegava até a face da fachada. O que a auditoria ainda acusa são faces escondidas (o lado de baixo das peças, no chão) ou menores que 0,03 m².

## Interiores (pelos renders)
- **Térreo da loja (provisório):** recepção com painel de tela amarela e balcão junto à escada, sala de espera atrás do painel, porta lateral de correr para os fundos, lounge com 4 poltronas e TV, sofá capitonê, carros expostos, sanitário com parede amarela, pilares com linha de LED e forro de painéis de tela amarela com luminárias em seta.
- **2º piso:**
  - Reunião: bancada de 10 postos com divisória e painel de madeira com setas e letreiro.
  - Gerência: mesa, painel de madeira, dois sofás e copa.
  - Lounge (ambiente sem nome na planta): pufes, TV, copa de fundo amarelo e carro de corrida decorativo na parede.
  - Atendimento 01 e 02: mesa, poltrona de visita e painel de madeira.
  - Sala 03: bancada na parede preta com setas, lounge com pufes e quadro branco.
  - Salas 01 e 02: bancadas de trabalho.
  - Circulação: guarda-corpo do vazio com montantes pretos, cabos de aço e corrimão de madeira; painel amarelo de marcas e setas de saída.
- O painel de marcas e o carro de corrida são peças genéricas, sem logos.
- A loja desta página é a da versão 4 da página "GOX Loja 3D". O que entrou lá depois não está aqui.
- A sala de espera e a porta lateral entraram na versão 12, sem planta do térreo. Na página "GOX Loja 3D" o espaço atrás da recepção é um ponto de decisão (sala de espera ou copa) e a porta lateral fica 40 cm mais para o lado da escada.

## Medidas lidas na planta do 2º pavimento
- Frente do volume principal: 17,42 m. Profundidade máxima: 13,28 m.
- Containers em balanço: Sala 01 e Sala 02, cada um com 3,05 m + 1,12 m de beiral e 2,42 m de largura.
- Piso do 2º pavimento a +3,00 m. Escada em U com 17 degraus de 17,65 cm.
- Vazio sobre a loja: 3,30 × 2,70 m. Módulo do elevador: 1,70 × 1,70 m, dentro da torre.

| Ambiente | Área aprox. (m²) |
|---|---|
| Sala 01 (com o container) | 20,8 |
| Reunião | 16,5 |
| Gerência | 16,8 |
| Sala 03 | 16,2 |
| Atendimento 01 | 8,1 |
| Atendimento 02 | 8,1 |
| Sala 02 (container) | 7,4 |
| I.S. | 3,6 |
| I.S. PNE | 3,8 |
| Lounge | 8,0 |

## Entregas
- Página "GoX Loja Externa 3D", versão 17.
- **Mapa para jogo (06/10/2026):** `gox-mapa.glb` (61.843 triângulos, 9,2 MB), `gox-mapa-com-carros.glb` (os 19 carros, 171.792 triângulos, 12,8 MB) e `gox-mapa-colisao.glb` (38.546 triângulos, 1,5 MB). Em metros, com os grupos nomeados, as portas da loja soltas e o entorno separado. Entregues pelo chat; o gerador está na pasta do código. Detalhes: [[gox-loja-externa-3d-mapa-de-jogo]].
- Código-fonte da versão 17 no Obsidian, na pasta `gox-loja-externa-3d-codigo`, ao lado desta nota: a página publicada, as partes, o montador, os roteiros de teste, as imagens de referência e as capturas. O mesmo conteúdo vai num arquivo `.zip` dentro da pasta. A nota da pasta é a [[gox-loja-externa-3d-codigo]].
- Quinze capturas na pasta `imagens` do código. Dez da versão 12: posto visto de cima, posto da esquina, circulação vista de cima, entrada pela alça, rotatória dando a preferência, entrega sob o contêiner, drift com fumaça, noite no posto, noite no terreno e sala de espera. Cinco da versão 17: o modo Fotos, uma foto da fachada de dia e outra à noite, a folha dos 17 pontos e o mapa de jogo aberto fora da página.
- `gox-loja-externa.glb`, de 01/10: **substituído** pelos três arquivos do mapa para jogo. Era anterior ao trânsito, à nova circulação e ao posto atual.

## Não testado
- **As correções das versões 10 e 11 e a cena do assinante, da versão 12, não foram vistas num aparelho com placa de vídeo.** Os testes rodam em navegador sem placa, onde os defeitos apontados pelo Eduardo não aparecem. Só ele consegue confirmar que o tremido sumiu e dizer se sobrou algum.
- Fluidez do carro azul, da fumaça e do drift num aparelho de verdade. No teste, cada quadro leva segundos.
- Celular de verdade.
- Os carros de perto e o modo Fotos na página de verdade: quadros por segundo, memória, tempo de uma imagem e o pedido de confirmação do download.
- Nenhuma imagem do modo Fotos passou ainda pelo gerador de imagens.
- O mapa para jogo não foi importado em nenhum motor de jogo. Foi validado, aberto num leitor neutro e no Blender.

## Pendências
- Entrega: falta decidir se entra o funcionário que traz o carro do showroom e entrega a chave. Hoje o carro chega sozinho.
- O térreo continua provisório. A recepção vem da versão 4 da loja (balcão junto à escada) e só fecha de verdade com a planta do térreo.
- Drift mais de lado pede pista mais larga, de 2,60 m para cerca de 3,6 m. Decisão do Eduardo.
- O que funciona na metade do Chopum.
- Onde se paga a recarga: os renders do posto não mostram caixa nem cancela.
- Para que serve a sala atrás das portas de vidro do quiosque.
- R. Musas: só entrada, como no croqui, ou entrada e saída. O Eduardo levantou a dúvida e o risco de trânsito.
- A via nova "de frente do portão": não aparece no satélite. Falta foto ou risco de onde ela encosta.
- A área de asfalto entre as baias e o canto da avenida ficou sem uso depois que o portão subiu.
- Posição do estacionamento (palavra riscada no croqui).
- Planta do térreo, para substituir o interior provisório.
- Levantamento do lote, para as divisas exatas.
- Corte do projeto, para as alturas da cobertura e da torre (≈ 12,6 m), hoje estimadas pelo render.
- Saber em qual jogo o mapa vai entrar, para adaptar o arquivo se for preciso (formato, textura em todo material, nomes da colisão).
- Primeiro teste de geração com uma imagem e um prompt do modo Fotos. Gasta créditos do Eduardo: só com o ok dele.
- A página "GOX Loja 3D", do outro chat, usa a mesma loja e deve ter os mesmos defeitos de faces no mesmo plano. Ver IMB-032 em [[imobiliario-demandas]].
