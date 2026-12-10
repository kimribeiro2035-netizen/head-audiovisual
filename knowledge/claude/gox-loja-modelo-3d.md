# GOX — modelo 3D da loja (o que existe, como foi feito e o que falta)

Modelo 3D navegável publicado como artifact "GOX Loja 3D": https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP

- Versão no ar: **26**, de 05/11/2026.
- Dono desta nota: o chat "Projeto 3D loja Gox". As notas do núcleo imobiliário (`nucleo-imobiliario`, `gox-loja-ficha-do-projeto`, `imobiliario-*`) são de outro chat e não são reescritas aqui.
- Para continuar o trabalho em outro Claude ou em outra IA, a nota irmã é `gox-loja-3d-codigo-e-continuidade.md`: código, como montar, testar e publicar.
- Para usar a loja em outro projeto (cenário, mapa de game, set de filmagem), a nota é `gox-loja-3d-kit-de-cena.md`.

## Resumo em uma tela

| Parte | O que faz | Desde |
|---|---|---|
| Modelo da loja | Loja de dois pavimentos, torre, showroom, pista em círculo e terreno, com texturas e luz de dia e de noite | V1 a V7 |
| Navegação | Órbita, voo livre e personagem em 1ª ou 3ª pessoa, com colisão, escada e elevador | V5 |
| Pontos de decisão | Quatro pontos em que a escolha troca as peças do modelo na hora e fica gravada | V7, V9 |
| Experiências | Recepção que atende, Comercial que agenda e elevador que leva de um piso ao outro. A sala de reunião com a apresentação em holograma está desligada desde a V26, para voltar mais adiante | V8, V26 |
| Menus em holograma | Todo menu é um painel projetado na cena, ao lado do assunto | V9 |
| Modo cinema | Três drones, gravação do voo, vídeo, mapa de profundidade, quadros e prompt no formato Seedance | V10 |
| Biblioteca de carros | 64 carros com marca, modelo, ano e motor, com filtros; vagas de exposição ligadas à biblioteca | V11, V20, V22, V24 |
| Câmera da vaga | Ao interagir com um carro exposto, a câmera recua até o carro aparecer inteiro | V12 |
| Carros no holograma | Na sala de reunião, o modo "Ver os carros" passa pela biblioteca e projeta o modelo 3D de cada carro que tiver arquivo. Desligado junto com a sala, na V26 | V13 |
| Letreiro em LED 3D | O GOX das duas fachadas é letra-caixa com volume, face acesa e halo à noite | V13 |
| Aba Apresentação | Para apresentar o projeto numa reunião: a maquete na tela inteira e, embaixo, as seis partes da loja e os lugares de cada parte. A câmera voa de um lugar ao outro, arrastar gira a maquete e Apresentar passa sozinho. Cada pavimento tem a sua planta | V14, V26 |
| Espaço de eventos | Segundo nível sobre o showroom, para a GOX receber franqueados: palco, plateia, foyer, escada externa e caixa de elevador. É proposta de volume e de arranjo | V15 |
| Aba Comercial | Roteiro de venda para quem pode virar franqueado: oito paradas, sem medidas nem pontos de decisão, terminando diante da sala de reunião (desde a V26, sem entrar nela) | V15 |
| Configurações do espaço de eventos | Cinco arranjos do mesmo salão, um por tipo de evento, trocados no cartão da parada ou no holograma do salão | V16 |
| Visita a pé | Segunda versão do roteiro Comercial, guiada e em modo jogo: o personagem percorre o trajeto até cada lugar, com rota no piso, destino, distância e progresso | V17 |
| Movimentação de RPG | Terceira câmera do modo personagem: do alto, acompanhando. Um clique (ou toque) na cena e o personagem vai até lá sozinho, desviando de parede e móvel e subindo escada | V19 |
| Carros de verdade | Nas vagas de exposição (duas na loja, sete no showroom e o palco do lançamento) e na pista, o modelo 3D do carro escolhido, com as cores do arquivo e o crédito do autor. São 20 carros com arquivo: 15 recebidos com licença em 05/10 (3 tirados a pedido em 20/10) e 8 da biblioteca do Altera Garage, em 20/10. Nenhum carro genérico no projeto. Desde a V26, cada um sai do próprio arquivo original, em alta definição | V20, V22, V23, V24, V26 |
| Exportar | A loja fora da página: modelo `.glb` separado em camadas, mapa de game com colisores, 59 câmeras, 12 movimentos de câmera e foto de qualquer enquadramento | V20 |
| Kit de cena | Os arquivos da loja publicados junto da página e guardados no cofre, para outro projeto usar a loja como cenário | V20 |
| Ângulos de foto | Guardar a câmera de uma foto com nome e voltar a ela; lente no voo livre; foto de todos os ângulos de uma vez. Ângulo por referência: imagem por cima da cena, alinhamento por pontos, leitura pelo Claude, ou assunto e plano | V21 |
| Showroom para sete carros | Três carros de cada lado do bar, de frente para a vitrine, e um em destaque no centro, logo atrás da porta | V22 |
| Sem carro genérico | Só carro de verdade nas vagas, na pista e no palco do lançamento; vaga sem arquivo 3D fica vazia; estacionamento sem carros; quem abre sem login vê os mesmos carros | V23 |
| Personagem de verdade | O personagem do modo a pé é um corpo humano 3D do Microsoft Rocketbox (Business_Male_06, licença MIT), com captura de movimento para ficar parado, andar e correr, e borrão de movimento suave | V25 |
| Carros em alta definição | Os 20 carros com arquivo saem do original: texturas, materiais e interior do arquivo, perto de 230 mil triângulos de perto e uma versão leve para longe e para o celular | V26 |
| Resolução no celular | A nitidez se ajusta nos dois sentidos (antes só caía) e, com a cena parada, a página desenha um quadro mais nítido | V26 |

## Fontes do modelo
- Renders da fachada (GOX e versão TH), vista aérea e vídeo "LOJA EXTERNA - CONSTRUINDO".
- Planta "Segundo Pavimento" (ZWCAD, esc. 1:50, arquivo "alteração banho 2º nível").
- 37 imagens do projeto de interiores recebidas em 01/10/2026: 1º piso (8), showroom (4), Gerência / sala do CIO (9), Atendimento 01 / ADM 1 (4), Sala 01 / Marketing (6) e centro do 2º pavimento (6). Faltam Reunião, Sala 02 e Sala 03.
- Conteúdo da recepção e da apresentação: notas `gox-memoria` e a skill de copy da GOX. Os três números usados (116 assinaturas ativas, 236 pessoas na fila, investimento a partir de R$ 30 mil) têm a fonte escrita na tela: site oficial GOX.
- Simulação "Montar a proposta": mesmas regras do gerador de propostas enviado pelo cliente (modelo Scale). A tela diz que é simulação, sem promessa de rendimento.
- Biblioteca de carros: o zip "Carros Esportivos — TODOS — 43 modelos" enviado pelo Eduardo em 02/10/2026 (43 pastas, 801 imagens .jpg). Só os nomes entraram no modelo.
- Roteiro da aba Comercial: frases do material aprovado da GOX Franquias, nas notas `gox-caua-leva01-aprovado`, `gox-caua-copies-24` e `gox-ciclo02-estaticos-carrosseis-stories`. Não há número nenhum nos cartões: os números ficam na reunião, no holograma, com a fonte na tela.
- Espaço de eventos: não há planta nem imagem. O que está no modelo é proposta minha de volume e de arranjo, feita a partir do pedido do Eduardo.
- Personagem: o avatar Business_Male_06 e cinco animações do Microsoft Rocketbox (`github.com/microsoft/Microsoft-Rocketbox`), a biblioteca de avatares da Microsoft, sob licença MIT desde 12/2020. Escolhido pelo Eduardo em 05/11/2026.
- Modelos 3D de carros: 18 arquivos `.glb` enviados pelo Eduardo em 05/10/2026, baixados do Sketchfab. Cada arquivo traz escritos o título, o autor, a origem e a licença. Entraram os 15 com licença CC BY ou CC BY-SA; os 3 com licença CC BY-NC ficaram de fora.

## Leitura da planta do 2º pavimento (cotas em cm)
- Níveis: 2º pav. 1108,73 · loja 1105,73 → piso a piso 3,00 m.
- Três módulos. Frente total 1742.
  - Esquerdo: 842 × 900 (z 120 a 1020).
  - Central: 600 × 1140 (avança 120 para frente e para trás).
  - Direito: 300 de largura, de z −180 a 1020. Não chega a 1140.
- Esquerdo: Sala 01 (232 de largura, J03/J04) · Reunião 590 × 280 (vidro fixo + P02) · circulação de 300 · Sala 03 435 × 280 (vidro fixo em z 720–730 + P02) · módulo do elevador 170 × 175 na base da torre.
- Central: Gerência 590 × 280 (vidro fixo + P02 de 90 no canto direito) · vazio "LOJA" 330 × 270 · Atendimento 01 e 02, 285 × 280 cada.
- Direito:
  - A Gerência é em "L": soma uma ala de 280 × 310 nos fundos, ligada por uma abertura de 1,30 m. A ala avança 1,80 m além da fachada (J01/J02).
  - Banho com duto de ventilação mecânica. A porta P01 abre para a ala da Gerência.
  - WC e I.S. PNE (giro de 150).
  - Escada em U numa caixa de 290 × 290 (z 720 a 1010): 17 espelhos de 17,65, piso 28, lances de 120, poço de 40, cinco degraus em leque na volta.
- Contêineres em balanço: 305 de comprimento livre × 222, topo de vidro J05 e folhas de porta de 112 abertas. O da esquerda abre para a Sala 01; o da direita é a Sala 02, com parede e porta P01 de 80.
- J01 das fachadas longas: banda de janelas praticamente contínua. No modelo, a Gerência e os Atendimentos têm vidro do piso ao forro com montantes, como nas imagens.
- Orientação: a fachada com o letreiro GOX é o lado de baixo da prancha; a torre fica no canto inferior esquerdo. A vista aérea está girada 180° em relação à planta.

## Decisões do Eduardo
**01/10/2026**
- Pista em volta da loja, centrada no prédio, em circunferência completa: anel de asfalto com zebra vermelha e branca nas duas bordas, centro em (871, 420), raio interno 10,86 m, faixa de 2,60 m. Passa sob os dois contêineres.
- Duas fachadas longas, as duas com brise amarelo e letreiro GOX. Os brises cobrem só os módulos central e esquerdo (≈ 11,9 m).
- Ícone oficial (X de duas faixas) na torre e no cabeçalho; logo oficial (palavra GOX) nos letreiros e no cabeçalho.
- Onde o projeto original mostra TH, o modelo usa GOX.
- A Gerência é a **sala do CIO**. O Atendimento 01 é a **ADM 1**. A Sala 01 é o **Marketing**.
- Marketing sem as setas de saída (OUT!). Centro do 2º pavimento sem as setas do forro.
- Modo noturno com lua grande e cena mais clara.
- Sanitários do 1º piso: dois, feminino e masculino, cada um com a sua porta, em sequência depois da porta do elevador.
- Atrás da recepção não há bloco fechado: virou ponto de decisão (sala de espera ou copa).
- Giro dos carros no showroom: virou ponto de decisão.

**02/10/2026**
- O hall do elevador do 2º pavimento virou parte da sala do Comercial, e a porta do elevador abre para a sala do Marketing. Nesses dois pontos o modelo se afasta da planta.
- O elevador precisa de entrada pela rua. Virou ponto de decisão, com as opções de duas e de três portas e a ficha de custo.
- Pinos de interação por lugar: do lado de fora aparecem todos; dentro da loja, no 1º piso, só o da recepção; no 2º pavimento, só os dele; no showroom, só o ponto de decisão dele.
- Todos os menus em projeção holográfica, flutuando na cena.
- No modo órbita, uma chave para desligar as interações.
- Modo cinema com drone normal, drone de cinema e FPV, gravação do voo e prompt para o Seedance.
- Biblioteca de carros com marca, modelo e motor (elétrico ou a combustão).
- O carro amarelo ao lado da recepção saiu: ocupava espaço demais. A loja ficou com dois carros, ao lado do lounge.
- Ao interagir com um carro em exposição, a câmera tem de mostrar o carro inteiro.
- Não quer silhuetas genéricas no lugar dos carros reais (ver "Modelos 3D dos carros").
- No holograma da mesa da sala de reunião devem aparecer os carros da biblioteca.
- O logo da fachada é em LED 3D. O ícone da torre pode ser adesivo ou pintura.
- Uma aba de apresentação rolável, com o projeto inteiro, mostrando o que tem em cada lugar. Todo cartão em projeção 3D, flutuante; layout mais dinâmico, "mais Apple"; marcação animada do lugar de que o bloco fala (degradê que pisca e volta) e o lugar inteiro no quadro.
- Um segundo nível sobre o showroom, para a marca como franqueadora: palestra, apresentação e evento de premiação com os franqueados.
- Uma aba para o comercial apresentar a loja a possíveis franqueados, sem as informações do modo de jogo. O último passo é a sala de reunião, onde acontece a call com o plano de negócio e a proposta.
- Uma segunda versão dessa apresentação, guiada e gamificada, em que se vai a cada bloco pelo trajeto (pedido em 02/10 às 13:45). Virou a visita a pé, da versão 17.
- Variações do espaço de eventos, com uma configuração para cada tipo de evento (pedido em 02/10 às 14:09). São as cinco configurações da versão 16.
- No banco, às 13:00 de 02/10: portas do showroom **pelas pontas** e elevador **só por dentro** (2 portas, loja e Marketing).

**03/10/2026**
- Na ponta sul do nível de eventos, o ícone GOX no lugar do logotipo, trabalhado como na recepção: vazado, só o contorno.
- Uma forma de movimentação de RPG: "eu clico onde eu quero e posicionar a câmera, ou clico na rua e aí movimento" (pedido às 15:01). Virou a movimentação de RPG, da versão 19.

**05/10 e 06/10/2026**
- "Adicione esses carros ao projeto" (05/10, 22:07), com 18 arquivos `.glb`. Entraram os 15 com licença de uso comercial. São os carros das vagas e da pista, da versão 20.
- Uma conexão com o projeto "Menu game car" (o Altera Garage), para ele usar a loja como mapa de game ou como cenário do modo filmmaker (06/10, 01:41). Virou o kit de cena e a nota `gox-loja-3d-kit-de-cena`.
- Uma forma de levar o projeto 3D completo para ferramentas externas e criar outros materiais: motion institucional, cenário gamer, cenário de fotografia para carrosséis e modelo 3D completo em `.glb` (06/10, 01:44). Virou o botão Exportar e o kit.
- "adiciona a funcao salvar angulo de foto, e outra funcao de criar um posicionamento e angulo por referencia" (06/10, 16:53). Virou o painel Ângulos, da versão 21. "Por referência" tem mais de uma leitura; perguntei qual era e avisei que, sem resposta, faria as duas. Fiz as duas: por imagem de referência e por assunto da loja.

**20/10/2026**
- "esse showroom é pra 7 carros." (15:19), com uma imagem do showroom visto de cima, com quatro carros e o bar. Virou o showroom da versão 22: o bar ficou; três carros de cada lado, de frente para a vitrine, e um em destaque no centro, logo atrás da porta. Avisei que trocaria por sete em fila, sem o bar, se ele preferisse.
- "essa parte da estrutura ta bugando" (15:24) e "quando eu movimento essa caixa buga no encaixe.." (15:53), com recortes do contêiner amarelo da cobertura. Era z-fighting: corrigido na versão 22, junto com mais 15 pontos do mesmo tipo.
- "coloca uma, range rover, taycan, bmw, tesla, cybertruck, cayene, corvete." (15:51). Entraram nessa ordem, da esquerda para a direita. BMW: o M3 (E30), que já estava no showroom. Tesla: o Model 3. Taycan (Turbo S 2024) e Cayenne (cadastrado nesse dia) ficam como silhueta até chegar o arquivo 3D.
- "pode tirar essas setas aqui", "essas setas do teto pode tirar tbm", "essa aqui tambem" e "pode tirar isso tbm" (15:52 a 15:54): as setas dos letreiros OUT!, as do forro, as dos painéis amarelos e o letreiro OUT! inteiro. Pelo mesmo critério, saíram as setas das salas de ADM e o painel OUT! do 2º pavimento.
- "pode tirar esses carros do projeto" (16:02), com as imagens do Defender 110, do 911 Turbo (930) e do Defender 90. Saíram da biblioteca, das vagas e da página.
- "eu nao quero carro generico no projeto" (16:24). Virou a versão 23: as silhuetas sumiram (vaga sem arquivo 3D fica vazia), o estacionamento ficou sem carros, saiu o carro de corrida da parede do 2º pavimento e o palco do lançamento ganhou o Tesla Roadster. Quem abre o link sem estar logado passou a ver os carros de verdade.
- "pode adicionar os carros dessa biblioteca ao projeto." (17:05), com a imagem da biblioteca do Altera Garage. Virou a versão 24: entraram os oito carros de lá com licença de uso comercial, e o Taycan foi para a vaga 1 do showroom. Os quatro com licença não comercial ficaram de fora, entre eles o Cayenne Turbo GT: a vaga 4 continua vazia.

**05/11/2026**
- "quero melhorar o personagem, ele ta muito triangular. pega algum corpo 3d gratuito mais real" (10:53) e "to falando desse persongem" (10:55), com a imagem do boneco de jaqueta preta, X amarelo nas costas e boné amarelo. Propus o Male_Adult_04 do Microsoft Rocketbox, de jaqueta preta e tênis branco, perto do visual antigo. O Eduardo escolheu outro da mesma biblioteca: "ESSE" (11:11), com a imagem do Business_Male_06, de camisa branca, calça e sapato pretos. Virou a versão 25.
- "NAO COLOQUE A LOGO NO PERSONAGEM" (11:23). O corpo ficou como o modelo original, sem o X da GOX nas costas.
- "ADICIONE MOTION BLUOR CINEMATICO SUAVE NO MOVIMENTO DO PERSONAGEM" (11:43). Virou o borrão de movimento do personagem, na versão 25.
- "to achando esse motion muito forte vendo assim pelos prints" (12:31), pelas fotos de comparação. O borrão caiu pela metade: opacidade e comprimento do rastro (na técnica das cópias, trocada logo depois).
- "nao parece natural e cinematico" (12:32), também pelas fotos. O borrão trocou de técnica: o corpo passou a ser a média de vários instantes dentro da exposição, medida em relação ao próprio personagem, e a exposição caiu para meio quadro (1/120 s).
- "tire isso aqui da loja" (12:01), com a imagem do totem "Projeto criado por Videomaker do Futuro", ao lado da entrada. O totem saiu na versão 25. O crédito continua no cabeçalho, nos menus e na lousa do Marketing.
- "Eu quero uma versão sem o botão de apresentação na sala de reunião. [...] com um layout mais dinâmico para poder apresentar para outras pessoas o projeto 3D da loja" (14:40). Nas perguntas seguintes: cores "As da GOX", e da sala de reunião sai "A experiência inteira". Virou a Apresentação da maquete e a sala de reunião desligada, da versão 26.
- "Aqui no mobile, pelo menos, né? Na vertical não ficou muito bom a qualidade da renderização" (14:41). Virou a resolução nos dois sentidos, da versão 26.
- "Que era algo mais minimalista, mais para apresentar a loja, entendeu? A maquete da loja em si." e "Os carros estão tudo bugados [...] É só tu renderizar eles melhor e ponto" (14:46). Virou a Apresentação sem cartões e os carros em alta definição, da versão 26.
- "isso pode tirar" (17:35), com a imagem da parada "O que falta decidir" da Apresentação nova. Saiu, e com ela a linha do crédito no fim da apresentação. As pendências continuam aqui, em "Em aberto".

## Pontos de decisão
Cada ponto tem um marcador amarelo e um totem na cena. Abrir o ponto leva a câmera para onde se vê o que a escolha muda, e o menu aparece projetado ao lado. Clicar numa opção troca as peças do modelo na hora, inclusive os obstáculos do personagem. A escolha e uma observação ficam no banco do artifact, coleção `decisoes`, um documento por ponto com os campos `opcao` e `nota`. Sem documento, o ponto está em aberto e o modelo mostra a opção padrão.

| Ponto (id) | Onde | Opções (chave) | Padrão |
|---|---|---|---|
| `showroom-portas` | Frente do showroom | `fixo` vidro fixo · `correr` portas de correr de vidro · `seccional` portão seccional de vidro · `laterais` portão de enrolar nas duas pontas | `fixo` |
| `recepcao-fundo` | Atrás da recepção | `espera` sala de espera aberta · `copa` copa fechada com porta para o hall | `espera` |
| `elevador` | Corredor atrás do lounge | `plataforma` plataforma cabinada · `restrito` elevador de uso restrito · `passageiros` elevador de passageiros sem casa de máquinas · `hidraulico` hidráulico de baixo percurso | nenhum |
| `elevador-acessos` | Do lado de fora, diante da torre | `interno` 2 portas, loja e Marketing · `fachada` 2 portas mais uma porta de vidro na fachada · `tres` 3 portas, loja, rua e Marketing · `rua` 2 portas, rua e Marketing | `interno` |

Showroom, como foi montado:
- A frente tem quatro vãos de ≈ 4,65 m entre pilares de corten e a entrada de pedestres de 3 m no eixo do bar. Até a versão 21 havia um carro diante de cada vão; com os sete carros da versão 22, o carro do meio de cada lado fica diante de um pilar.
- De correr: três folhas por vão, que empilham de um lado; vão livre de ≈ 3,10 m.
- Seccional: cinco painéis envidraçados que sobem e ficam sob o forro; vão livre de ≈ 4,50 m.
- Pelas pontas: frente em vidro fixo e portão de enrolar de 3,60 × 2,70 m em cada parede de topo. Com os sete carros de frente para o vidro (versão 22), nenhum sai direto pelo portão: o carro da ponta fica atravessado diante dele.
- Todas as medidas são propostas. O recuo entre o showroom e a pista não tem cota: a manobra precisa ser conferida na implantação.

Elevador (pontos `elevador` e `elevador-acessos`):
- Dados fixos: 2 paradas, percurso de 3,00 m, módulo de 1,70 × 1,75 m na planta, torre de ≈ 12,5 m no render.
- As portas estão em faces vizinhas da torre: 1º piso na face leste (loja), 2º pavimento na face norte (Marketing). Isso pede cabine com entradas a 90°.
- Cada ponto tem uma **ficha para orçamento** no próprio menu, com botão de copiar: dados para enviar a todos os fornecedores, o que exigir por escrito, custos que ficam fora da proposta, referências de preço de mercado com a origem, onde costuma haver surpresa e obrigações.
- Como as portas entram no preço: cada acesso é uma porta de pavimento, e cada face da cabine com porta é uma entrada a mais no equipamento. Os catálogos consultados vendem portas na mesma face, em faces opostas ou em faces vizinhas. Porta em três faces só apareceu numa plataforma de fuso.
- Recomendação dada ao Eduardo: manter duas portas de elevador e abrir uma porta comum de vidro na fachada, no fim do corredor do elevador. É a opção `fachada`: a entrada pela rua custa uma porta de vidro, não uma porta de elevador.
- As medidas e os preços da ficha vêm de catálogos e de páginas de mercado; precisam ser confirmados na proposta de cada fornecedor.

Escolhas gravadas no banco em 02/10/2026, às 02:45: `showroom-portas` = `seccional` e `elevador-acessos` = `tres`. Foram feitas na própria página; falta o Eduardo dizer se são a decisão ou só um teste. `recepcao-fundo` e `elevador` estão em aberto. Em 20/10, `showroom-portas` estava em `laterais` (gravado em 02/10, às 16:00).

## Navegação
| Modo | Tecla | Como funciona |
|---|---|---|
| Órbita | 1 | Arrastar gira, roda aproxima. Vistas prontas na barra de baixo. Chave "Interações: ligadas / desligadas". |
| Voo livre | 2 | W A S D seguem o olhar, mouse olha, Espaço e Q sobem e descem, Shift acelera, roda muda a velocidade (de 0,5 a 30 m/s). As teclas − e = abrem e fecham a lente; G guarda o ângulo. É também onde fica o modo cinema. |
| Personagem | 3 | Anda a 2,4 m/s, que no corpo de verdade (versão 25) é um trote; Shift corre, a 4,8 m/s. Câmera em 3ª pessoa sobre o ombro; V troca para 1ª pessoa. E interage, R volta à entrada, roda afasta a câmera. |
| Apresentação | 4 | A maquete em 23 paradas, em seis partes, pelos botões da barra. Setas, Page Up e Page Down (o passador de slides) e espaço trocam de lugar; P apresenta sozinho, I abre os detalhes, C recentraliza. Arrastar gira a maquete, roda ou pinça aproxima. Endereço terminado em `#apresentacao` abre direto. |
| RPG | 6 | Câmera do alto, que acompanha o personagem. Clique ou toque na cena e ele vai até lá. Arrastar gira, roda ou pinça aproxima. Endereço terminado em `#rpg` abre direto. É uma câmera do modo personagem: V passa por 3ª pessoa, 1ª pessoa e RPG. |
| Comercial | 5 | A visita de venda em 8 paradas, sem a barra de navegação. Endereço terminado em `#comercial` abre direto. No celular, desde a V26, pelo botão Comercial da doca (antes, pelo seletor "Projeto · Comercial" da Apresentação, que saiu). Tem duas versões, trocadas pelo seletor "Câmera · A pé"; o endereço terminado em `#a-pe` abre direto na versão a pé. |
| Exportar | 7 | Painel com o modelo 3D, o mapa de game, as câmeras, os movimentos prontos e a foto do que está na tela. Só em tela de mesa. |
| Ângulos | 8 | Painel para guardar a câmera de uma foto, voltar a ela, fotografar e criar ângulos por referência. Na mesa, botão da doca; no celular, o chip "Ângulos" da linha do voo. Endereço terminado em `#angulos` abre direto. |

- Clique na cena captura o mouse (Esc solta). Se o navegador não permitir, arrastar olha.
- F alterna tela cheia. No celular há um direcional na tela.
- Em tela baixa (celular deitado) a página usa o cabeçalho compacto, o botão "Camadas" e a doca sem as teclas; na Apresentação, a doca some. Antes da versão 19 os painéis se sobrepunham nessa tela.
- No celular em pé, o indicador de ambiente fica abaixo do cabeçalho. Antes da versão 19 ele cobria a linha "Projeto criado por Videomaker do Futuro", e em tela de 360 px o cabeçalho encostava no botão "Camadas".
- O personagem colide com paredes, vidros, móveis e carros, sobe a escada degrau por degrau e usa o elevador.
- Atalhos "Ir para": Entrada, Recepção, 2º pavimento, Reunião, Comercial, Sala do CIO, Showroom, Eventos, Pista. Vista pronta "Eventos" na órbita.
- Minimapa do pavimento em que se está e indicador de ambiente no topo.

**Pinos por lugar.** O modelo sabe em que zona o visitante está: fora, 1º piso, 2º pavimento ou showroom. Fora e na órbita aparecem todos os pinos. No 1º piso, só o da recepção. No 2º pavimento, só os dele. No showroom, só o ponto de decisão dele. Dentro da zona de uma experiência, o pino some e o botão de ação diz o que fazer.

**Tecla E, por ordem de prioridade:** elevador, experiência (recepção e Comercial; a reunião está desligada desde a V26), ponto de decisão, carro em exposição.

## Experiências
Em cada uma, a câmera vira os olhos do visitante e a moldura da prancha sai de cena.

**Recepção (1º piso).** A recepcionista chama com balões de fala. O menu traz: conhecer a GOX, o que se resolve ali, assinar um carro, biblioteca de carros, ser franqueado, montar a proposta, agendar, perguntas frequentes e site e canais. Os pedidos (carro, reunião, apresentação, call, proposta) são gravados no banco, e só a equipe vê a lista.

**Comercial (2º pavimento, antiga Sala 03 ampliada).** Um vendedor agenda a apresentação do modelo e a call, e leva à simulação da proposta.

**Sala de reunião (desligada na versão 26, ver "Sala de reunião desligada").** Pessoas à mesa e a apresentação do modelo GOX em holograma, com dez telas em cinco capítulos (A GOX, O modelo, Como entrar, Como você ganha, Próximo passo). Avança sozinha, com pausa, e tem a simulação com nome e aporte. O botão "Ver os carros" troca a apresentação pelos carros da biblioteca (ver "Carros no holograma").

**Elevador.** Chama, abre, leva o personagem de um piso ao outro e respeita as opções de acesso do ponto de decisão.

**Canais.** Site e WhatsApp ficam em `recepcao/config`. Ainda não foram cadastrados: sem eles, o menu mostra o resumo do pedido para copiar.

**Crédito e surpresas.** "Projeto criado por Videomaker do Futuro" no cabeçalho, nos menus e na lousa do Marketing. O totem ao lado da entrada saiu na versão 25, a pedido. A frase "nós temos o Hulk." aparece só como texto.

## Menus em holograma (V9)
- O menu é HTML de verdade, com botões e formulários, mas recebe a mesma perspectiva da câmera e fica de pé na cena, com moldura amarela e um facho saindo do piso ou do balcão.
- Vale para a recepção, o Comercial, os quatro pontos de decisão e as vagas de exposição. A barra da sala de reunião é um console inclinado.
- Em tela estreita (até 720 px de largura), o menu vira folha na base da tela.
- Ainda plano: o cartão com o nome do ambiente no modo órbita.

## Modo cinema (V10)
Fica no voo livre.
- Quatro tipos de voo: livre, drone, drone de cinema e FPV. Cada drone tem velocidade, giro e lente próprios; o FPV inclina nas curvas e vibra.
- Quadro 9:16 ou 16:9 com máscara e terços. Colisão liga e desliga.
- Gravar (tecla R): guarda o caminho da câmera, de 2 a 30 s. O take pode ser revisto, regravado ou descartado, e fica guardado no navegador.
- Do take saem: vídeo MP4 em 720p ou 1080p, mapa de profundidade em 720p, quadro inicial e quadro final em PNG, um pacote .zip com tudo e o **prompt no formato Seedance** com a câmera medida (posição, altura, direção, fração do quadro ocupada pela loja e até três fases de movimento).
- O prompt segue as notas `skill-seedance-prompting` e `skill-linguagem-de-camera`: tomada única na primeira linha, mapa de referências, "No music", último quadro nomeado e lista de "Never".
- O vídeo é renderizado quadro a quadro, fora do tempo real. Usa H.264 quando o navegador tem; senão, VP9 ou AV1.

## Biblioteca de carros e vagas de exposição (V11 e V12)
**Biblioteca.** Fica na recepção. Cada carro é um documento da coleção `carros`: `marca`, `modelo`, `ano`, `motor` (`eletrico`, `hibrido` ou `combustao`), `categoria`, `cor`, `detalhe` e `disponivel`. Os carros com arquivo 3D têm ainda `modelo3d`, `credito` e `fonte`. A tela filtra por motor e por marca, agrupa por marca e tem o botão "Pedir", que abre o pedido com o nome do carro. Quem edita a página liga e desliga "Disponível", remove e cadastra carros ali mesmo.

**Carga de 02/10/2026:** os 43 carros do zip, todos com `disponivel: false`. São 8 elétricos, 4 híbridos e 31 a combustão, de 15 marcas: Porsche 9, Chevrolet 6, Bugatti 4, Dodge 4, Ford 3, Land Rover 3, Maserati 3, McLaren 2, Nissan 2, Toyota 2, Ferrari, Lamborghini, Lexus, Mercedes-AMG e Subaru. O id de cada documento é o nome em minúsculas com hífens, por exemplo `porsche-911-carrera-gts-2025`.

Motor conferido em fonte externa em 02/10/2026: McLaren 788HS (V8 4.0 biturbo, sem híbrido), Dodge Charger Super Bee 2027 (seis cilindros), Lexus LFA Concept (elétrico), Mercedes-AMG GT 4-Door 2027 (elétrico) e Porsche Macan GTS 2026 (elétrico). Os outros vêm do conhecimento geral dos modelos.

**Carga de 06/10/2026:** mais 15 carros, os que têm arquivo 3D (ver "Carros de verdade nas vagas e na pista"). A biblioteca passou a 58. Todos com `disponivel: false`. Em 20/10, três deles saíram do projeto a pedido e entrou o Cayenne, sem arquivo: a biblioteca mostra 56.

**Vagas de exposição.** Dez: duas na loja (`l1`, `l2`), sete no showroom (`s1` a `s7`; até a versão 21 eram quatro) e o palco do lançamento, no espaço de eventos (`ev`, desde a versão 23). Perto de um carro exposto, a tecla E abre o menu da vaga mais perto (só no térreo). O documento `recepcao/expo` guarda qual carro da biblioteca está em cada vaga (`vagas: { l1: "<id do carro>" }`), e quem edita a página escolhe ali mesmo. A chave `pista`, no mesmo documento, diz qual carro dá a volta na pista.

**Câmera da vaga (V12).** A câmera procura em volta do carro um ponto livre de onde o carro aparece inteiro, de preferência em três quartos, do lado em que o visitante já está e dentro do mesmo ambiente. Confere que não há pilar, móvel alto ou outro carro na frente e que o menu cabe ao lado sem cobrir o carro. Se a janela for estreita demais para os dois, o menu vira folha na base e o carro fica na faixa de cima.

## Carros no holograma (V13)
- Na sala de reunião, o botão "Ver os carros" muda o painel para a biblioteca: uma tela por carro, com marca, modelo, ano, motor, categoria e a posição na lista. Passa sozinho a cada 8 s; as setas e os botões Anterior e Próximo trocam de carro; há filtro por motor.
- Chega-se lá também pela biblioteca da recepção ("Ver os carros em holograma") e pelo menu de uma vaga ("Ver em holograma").
- O modelo 3D aparece girando dentro do painel, em holograma azul. Durante a apresentação, ele aparece pequeno sobre a mesa, onde antes ficava um carro genérico em arame. Esse carro genérico foi retirado.
- O modelo vem de um arquivo por carro, publicado junto da página. O documento do carro tem o campo `modelo3d` com o caminho `modelos/<id>.gltf.json` (a página aceita também `modelos/<id>.glb`). Só caminhos nesse formato são aceitos.
- Sem arquivo, a tela mostra os dados do carro e o aviso "Modelo 3D ainda não enviado". Não há silhueta no lugar.
- A página usa só a geometria do arquivo: tira texturas e materiais, junta as peças numa malha, põe o comprimento em 450 unidades no eixo x, centra e apoia no chão. Recusa arquivo com compressão Draco ou meshopt e modelo acima de 600 mil triângulos.
- Quem edita a página tem o botão "Testar arquivo .glb neste carro": abre um arquivo do computador e mostra a prévia só para quem abriu, até recarregar. Serve para conferir um modelo antes de publicar.
- Desde a versão 20, 15 carros tinham arquivo; desde a versão 22, 12 (três saíram do projeto a pedido); desde a versão 24, 20 (oito do Altera Garage). Os 43 da primeira carga e o Cayenne continuam sem.

## Aba Apresentação (V14, substituída na V26)
Desde a versão 26 a aba Apresentação é a apresentação da maquete (seção seguinte). O que vem abaixo continua valendo para o motor do roteiro Comercial: rolagem, enquadramento, marcação e cartões projetados.

O projeto inteiro, lugar por lugar, em 22 paradas: visão geral, pista, fachadas, torre, os ambientes do 1º piso, showroom, espaço de eventos, os ambientes do 2º pavimento, a loja à noite e o que falta decidir.

- **Rolagem.** Um gesto de roda ou de trackpad, uma seta ou um toque levam a um lugar por vez; a cauda da inércia do trackpad não conta como gesto novo. No celular, a rolagem é a do dedo, com encaixe. Salto para um lugar distante (índice lateral, Home, End) passa por um escurecimento rápido.
- **Lugar inteiro no quadro.** Cada parada tem uma direção de câmera (azimute e elevação) e uma caixa do lugar. A distância é a menor em que os oito cantos da caixa cabem na área da tela que o cartão deixa livre: à direita do cartão em tela larga, acima dele em tela estreita. As direções foram escolhidas com uma busca de visibilidade (raios da câmera até o piso do lugar) e conferidas em imagem.
- **Marcação do lugar.** O piso do lugar acende em degradê amarelo e azul que pisca e volta, com uma faixa de luz que corre, uma cerca de luz no contorno e postes de luz nos cantos. Uma segunda passada, mais fraca e sem teste de profundidade, faz a marcação aparecer também atrás de parede e de móvel. Na pista a marcação é um anel. Uma etiqueta com o nome fica presa ao ponto mais alto.
- **Cartão em projeção 3D.** Cada cartão é um painel de vidro escuro preso à cena, à frente da câmera da parada: inclinado, com flutuação leve. Ele existe enquanto a câmera está na parada: some quando ela parte e entra, com os blocos em sequência, quando ela chega. A conta é a mesma do CSS3DRenderer do three.js; 1 px do cartão equivale a 1 px da tela, então o texto fica nítido.
- **Conteúdo do cartão.** Nome, descrição curta, números em destaque (área e medidas), o que tem no lugar, pontos de decisão com o estado, origem da informação e dois botões: ir ao mesmo lugar dentro do modelo e próximo lugar. Os cartões acompanham o banco: nomes dos ambientes, escolhas, biblioteca e vagas.
- **Camadas por parada.** Telhado, brises, 2º pavimento e noite trocam conforme a parada e voltam ao que estavam ao fechar. O showroom abre a laje para mostrar os carros e o bar; o espaço de eventos abre só a cobertura.
- **Cartão alto demais.** Sai primeiro o que é acessório (origem, subtítulo), depois o rótulo da lista e os itens além do terceiro; por fim o cartão encolhe até 60%.
- **Índice lateral** em tela larga, com um traço por lugar; some em tela baixa.

## Apresentação da maquete (V26)
Pedido de 05/11/2026, às 14:40: "Eu quero os botões ali onde a pessoa possa clicar e visualizar, né, cada parte da loja. Parte de cima, de baixo. [...] com um layout mais dinâmico para poder apresentar para outras pessoas o projeto 3D da loja". Às 14:46: "Que era algo mais minimalista, mais para apresentar a loja, entendeu? A maquete da loja em si." Cores escolhidas pelo Eduardo: as da GOX, preto e amarelo.

- **A tela.** A maquete ocupa a tela inteira, sem a doca nem os painéis do modelo. No alto ficam a marca, a dica "Arraste para girar", Recentrar (só quando a câmera saiu do roteiro), tela cheia e Sair. Embaixo, à esquerda, a legenda do lugar; na barra, as partes da loja e os lugares de cada parte; à direita, anterior, Apresentar e próximo.
- **Partes e lugares.** Seis partes: Visão geral, Fachada e torre, 1º piso, Showroom, 2º pavimento e Fechamento. Cada parte abre a fila dos lugares dela. São 23 paradas: as 22 de antes, mais a planta de cada pavimento, menos "O que falta decidir", que saiu a pedido em 05/11, às 17:35 ("isso pode tirar"). Com ela saiu a linha "Projeto criado por Videomaker do Futuro" do fim da apresentação. A última parada é "À noite".
- **Plantas dos pavimentos.** "Planta do 1º piso" e "Planta do 2º pavimento" mostram o andar inteiro, aberto, visto do alto e pelos fundos (assim a torre fica atrás e não cobre nada), com a etiqueta de cada ambiente. É a resposta ao "parte de cima, de baixo". As etiquetas seguem o nome salvo no banco.
- **Câmera em voo.** Cada clique leva a câmera num arco em volta da loja, de 1 a 2,3 s. Quando os dois lugares ficam longe um do outro, ela se afasta e sobe no meio do caminho e mostra onde um fica em relação ao outro. No meio do voo trocam as camadas (telhado, brises, 2º pavimento, noite) e acendem a marcação e as etiquetas do destino. Parada no lugar, a câmera gira devagar, 3° para cada lado, num ciclo de 23 s.
- **A maquete na mão.** Arrastar gira a maquete e a roda (ou a pinça) aproxima. O roteiro pausa e aparece Recentrar; clicar num lugar, ou a tecla C, devolve a câmera ao enquadramento. Um clique sem arrastar não tira do roteiro.
- **Apresentar.** Passa sozinho de um lugar ao outro e recomeça no fim. Cada lugar fica de 6,5 a 11 s, conforme o tamanho do texto. A linha amarela sob o lugar mostra quanto falta para o próximo; a do alto da barra, o avanço no roteiro inteiro. Arrastar a maquete pausa.
- **Legenda.** A parte e a posição (05 / 23), o nome, uma frase e até três medidas. No espaço de eventos, as cinco configurações ficam na legenda e trocam o salão na hora. "Detalhes" abre o resto: o que tem ali, os ambientes com área, os pontos de decisão e a origem da informação; a escolha fica guardada no navegador. "Andar por aqui" ou "Ver no modelo" leva ao mesmo lugar dentro do modelo.
- **Tamanhos de tela.** Em tela larga, a legenda fica numa coluna à esquerda e o lugar é enquadrado à direita dela, acima da barra. Em tela estreita (celular e tablet em pé), a legenda fica acima da barra e o lugar acima da legenda; anterior e próximo vão para as pontas da barra, Apresentar sobe para o alto e os detalhes abrem por cima da cena. No celular deitado, a legenda mostra só o nome. Legenda que não cabe perde primeiro as medidas e depois a frase. As filas de partes e de lugares rolam de lado quando não cabem.
- **O que saiu da aba.** Os cartões projetados em 3D, a rolagem, o índice lateral e o seletor "Projeto · Comercial". No celular, o botão Comercial voltou para a doca.

## Carros em alta definição (V26)
Pedido de 05/11/2026, às 14:46: "tem carros ali que tá mostrando o interior todo bugado. [...] Não sei porque tu precisa recriar se já tem eles já criados em 3D. É só tu renderizar eles melhor e ponto".

- **O que estava errado.** Desde a V20, cada carro entrava por uma redução feita para a página: as texturas viravam cor nos vértices, os materiais caíam para poucas classes, o que não se via de fora saía e a malha descia para perto de 38 mil triângulos (16 mil na versão leve). Por isso os carros pareciam refeitos, e por dentro faltavam peças: o interior visto pelo vidro parecia quebrado.
- **O que mudou.** Os 20 carros com arquivo saem agora do próprio arquivo original: os da biblioteca do Altera Garage e, no caso do Corvette C7, o arquivo recebido. Ficam as texturas (em WebP de 1024 px), os materiais e o interior do arquivo. A malha é reduzida pelo método que respeita as normais (meshoptimizer, simplificação com atributos) e só até onde o desenho não muda: perto de 230 mil triângulos na versão de perto (de 102 mil a 330 mil) e perto de 90 mil na leve, com texturas de 512 px (o Range Rover Sport 2016, 250 mil). O Cybertruck, que tem 7,7 mil triângulos no original, vai inteiro.
- **Cada arquivo, por dentro.** Em metros, na medida real do carro (a do modelo anterior), com a frente em +X. Saem placas, sombras de chão, o vidro rachado e a segunda carroceria do Cybertruck que vinha no arquivo. No Taycan, as normais da carroceria são refeitas com quina de 32°: o arquivo trazia um vinco na porta traseira. Peças com o mesmo material viram uma malha só, para a página desenhar rápido. O vidro de transmissão vira vidro escuro transparente (até 42% de opacidade); peça que não é vidro mas vinha marcada como transparente passa a ser recortada, para não sumir atrás de outra.
- **Perto e longe.** A página carrega primeiro a versão leve e, na mesa, depois a de perto, que vale até 12 m da câmera. No celular entra só a leve. Se o arquivo novo faltar, volta o modelo anterior (`modelos/`).
- **Os arquivos.** `modelos-hd/<id>.p1.txt` (perto) e `modelos-hd/<id>-l.p1.txt` (leve), publicados junto da página: o `.glb` compactado (meshopt e WebP) em texto base64. São 40 arquivos e 127 MB. Os `.glb` vão para o cofre.

## Sala de reunião desligada (V26)
Pedido de 05/11/2026, às 14:40: "Eu quero uma versão sem o botão de apresentação na sala de reunião. [...] Isso a gente implementa depois, lá na frente". Na pergunta seguinte, o Eduardo escolheu tirar "a experiência inteira".

- Saíram o pino da reunião, a cadeira marcada, a entrada pela tecla E, a apresentação do modelo em holograma, o modo "Ver os carros" e os botões que levavam a eles: nos menus da recepção e do Comercial, na biblioteca e no menu das vagas. A sala continua no modelo, com o vidro, a mesa e a porta.
- Na Apresentação, a parada "Reunião" leva à sala na órbita ("Ver no modelo"). No Comercial e na visita a pé, a última parada fica diante do vidro da sala e o botão vira "Rever a visita".
- Para religar: `SALA_REU = true` no começo do `p6`. O código da experiência ficou inteiro.

## Resolução no celular (V26)
Pedido de 05/11/2026, às 14:41: "Aqui no mobile, pelo menos, né? Na vertical não ficou muito bom a qualidade da renderização da parada".

- **Por que borrava.** Até a V25, a página começava com 1,75 pixel por ponto da tela e só descia: bastava um trecho lento, como o carregamento dos carros, para ela cair até 0,75 e não voltar mais.
- **Agora.** Começa em 1,75 e se ajusta nos dois sentidos, de 0,25 em 0,25: desce depois de 24 quadros lentos (mais de 36 ms no celular, 28 ms na mesa) e sobe depois de 120 quadros rápidos seguidos (menos de 22 ms no celular, 19 ms na mesa). Fica entre 1 e 2.
- **Parada.** Quando nada se mexe por 220 ms, a página desenha um quadro com 2,5 (ou com a densidade da tela, se for menor), mais nítido para olhar e fotografar. Ao mexer, volta à densidade do movimento.
- Na Apresentação a cena nunca para de todo (a marcação pulsa e a câmera gira devagar): ali vale o ajuste dos dois sentidos.

## Versão para site (V26)
Pergunta de 05/11/2026, às 18:05: "Consigo subir esse projeto no html pra rodar no navegador?". Sim: a página já é um HTML só; fora do Claude, ela precisa das pastas que lê ao lado.

- **O pacote.** `gox-loja-3d-site.zip` (85 MB; 130 MB aberto): `index.html` (a mesma página, com o documento completo), `modelos-hd/` (os 40 arquivos dos carros), `personagem/`, `CREDITOS.md` e `LEIA-ME.txt`. Os modelos anteriores (`modelos/`) e o kit ficam fora: a página não precisa deles.
- **Como sobe.** A pasta inteira, como está, em qualquer hospedagem de site estático, na raiz ou numa subpasta (os caminhos são relativos). Precisa de internet para o three.js e as fontes.
- **No computador.** Com dois cliques no `index.html` a loja abre sem os carros e sem o personagem novo, porque o navegador não deixa a página ler arquivos do disco. Servindo a pasta (`python3 -m http.server 8000`), abre completa.
- **O que muda fora do Claude.** Sem o banco: biblioteca vazia, nomes originais dos ambientes, escolhas dos pontos de decisão guardadas só no navegador, pedidos da recepção não gravados. Os carros das vagas são os da escolha de 20/10, que vai dentro da página. "Ler com o Claude" não aparece. Exportar salva pelo download comum do navegador (antes, fora do Claude, avisava que não dava para salvar).
- **Conferido** como site comum, sem o Claude: carros em alta definição nas dez vagas e na pista, personagem novo, Apresentação, Exportar com download do navegador e nenhum arquivo faltando.

## Espaço de eventos sobre o showroom (V15)
Segundo nível sobre o showroom, pedido para a marca receber franqueados em palestras, apresentações e premiações. **É proposta de volume e de arranjo: não há planta.**

- **Volume.** A cobertura do showroom virou laje. Piso a 3,62 m, pé-direito de 3,40 m, mesma projeção do showroom (8,10 × 22,30 m, 181 m²). Chapa preta por fora, frente de vidro voltada para a loja com os pilares em corten subindo até a cobertura. Na ponta sul, voltada para a rua, o ícone GOX vazado (só o contorno, em branco, aceso à noite), com 5,90 m de largura: ocupa a parede inteira, que tem quase a mesma proporção do ícone. Até a versão 17 ali ficava o logotipo.
- **Por dentro, o que é fixo.** Palco de 6,74 × 3,50 m, 40 cm acima do piso, com telão, púlpito, caixas de som e vara de luz, diante de uma parede de tela amarela. Foyer com painel de fotos com a marca e balcão de café. Piso de carpete e forro de madeira. O resto do salão muda com a configuração (seção seguinte).
- **Acesso.** Por fora, na ponta sul, ao lado do vão do portão: escada em U com 20 espelhos de 18,1 cm e lances de 1,50 m, e a caixa de um elevador ou de uma plataforma encostada na parede do fundo. O personagem sobe a escada e entra pela porta dupla.
- **Camadas.** O nível acompanha a chave "2º pavimento" e a cobertura dele, a chave "Telhado". Sem o 2º pavimento, o showroom aparece por cima, o que antes não era possível.
- **Falta definir, e depende de arquiteto e de projeto de segurança:** altura, estrutura, acesso (por fora, por dentro ou por passarela vinda do 2º pavimento da loja, que fica 62 cm abaixo), lotação e saídas de emergência.

## Configurações do espaço de eventos (V16)
Pedido de 02/10, 14:09: variações de como o espaço pode ficar, uma configuração para cada tipo de evento. O salão é o mesmo; troca o que está dentro dele.

| Chave | Nome | O que monta | Número do cartão |
|---|---|---|---|
| `palestra` | Palestra e convenção | Plateia em 11 fileiras de 8, corredor central de 1,50 m, mesa de som atrás e três mesas altas no foyer | 88 lugares |
| `premiacao` | Jantar de premiação | Oito mesas redondas de 8 lugares, passarela amarela pelo corredor, pódio de três degraus no centro do palco, mesa de troféus e duas mesas altas | 64 lugares à mesa |
| `treinamento` | Treinamento e workshop | Doze mesas de três lugares viradas para o telão, cavalete de anotações ao lado do palco, mesa de som e mesa de apoio com café | 36 lugares |
| `coquetel` | Coquetel e networking | Salão livre com doze mesas altas, três lounges junto ao vidro e mesa de som no palco | 12 mesas altas |
| `lancamento` | Lançamento de carro | Um carro sobre praticável redondo no centro, dez pedestais com cordão e sete mesas altas em volta | 1 carro no centro |

- **Onde troca.** Nos botões do cartão "Espaço de eventos" da aba Apresentação e do cartão "Um espaço para a rede." da aba Comercial, e no holograma do totem dentro do salão (tecla E, a pé). A troca muda as peças e os obstáculos do personagem na hora.
- **Como fica gravado.** É o mesmo mecanismo dos pontos de decisão, com a marca `cfg`: documento `decisoes/eventos-uso`, campo `opcao`. Não conta como decisão em aberto, não tem "deixar em aberto" e não aparece na lista do que falta decidir. Sem documento, vale `palestra`. Quem abrir a página depois vê a última configuração escolhida.
- **Os números são a contagem do arranjo desenhado**, não lotação aprovada. Lotação e saídas dependem do projeto de segurança.
- **O lançamento de carro depende de um elevador de carros ou de içamento**, que o projeto não tem: o piso fica a 3,62 m. O carro da cena é a silhueta própria, sem emblema.
- Para criar outra configuração: uma entrada em `opts` do ponto `eventos-uso` (p4) e um grupo de peças com a mesma chave na seção "ESPAÇO DE EVENTOS" (p3).

## Aba Comercial (V15)
A visita para quem pode virar franqueado. Usa o mesmo motor da Apresentação, com outro roteiro e outra tela: sem a barra de navegação, sem medidas, sem pontos de decisão e sem origem da informação.

| Parada | Lugar marcado | Frase |
|---|---|---|
| 1 | Loja, de frente | A loja GOX, por dentro. |
| 2 | Fachada | Uma marca que se vê da rua. |
| 3 | Exposição | Você não vende carro. Vende acesso. |
| 4 | Recepção | O cliente chega. A GOX atende. |
| 5 | Showroom | A frota, de perto. |
| 6 | Espaço de eventos, com os botões de configuração | Um espaço para a rede. |
| 7 | Marketing, Comercial, Administração e sala do CIO | O time fica aqui. Não na sua agenda. |
| 8 | Sala de reunião | Agora, os números. |

A ordem é a de quem percorre a loja a pé: de fora para dentro, 1º piso, showroom, nível de eventos, 2º pavimento e, por fim, a sala de reunião.

- O botão da última parada, "Entrar na reunião", senta o visitante na sala e abre o holograma com a apresentação do modelo e a simulação da proposta. Ao levantar, a visita reabre na última parada.
- Entradas: tecla 5, botão "Comercial" na barra (em tela larga), seletor "Projeto · Comercial" no topo da Apresentação e o endereço terminado em `#comercial`.
- A mesma visita tem uma segunda versão, a pé (seção seguinte).
- **A validar com a GOX:** a frase "a loja que a GOX está construindo", o papel de cada espaço na operação e a lista de marcas da frota (a mesma do holograma).

## Visita a pé (V17)
Pedido de 02/10, 13:45: uma segunda versão da apresentação, guiada e gamificada, indo a cada bloco. É o roteiro Comercial, com as mesmas oito paradas e os mesmos cartões, percorrido pelo personagem.

- **Como entra.** Seletor "Câmera · A pé" no topo da aba Comercial, botão "Fazer a visita a pé" no primeiro cartão ou o endereço terminado em `#a-pe`. Trocar de versão mantém a parada.
- **O trajeto.** A rota até o próximo lugar fica acesa no piso, com setas que correm para a frente e se apagam atrás do personagem. Um facho de luz marca o ponto de chegada. O lugar de destino aparece marcado de longe, mesmo atrás de parede.
- **Quem anda.** "Continuar" faz o personagem ir sozinho: corre nos trechos longos e anda na escada e perto de chegar. W A S D, as setas ou o direcional (no celular) passam o controle a quem assiste; "Ir sozinho" devolve ao piloto. A um passo do ponto, o personagem termina de chegar por conta própria, para a câmera parar sempre no mesmo enquadramento. "Pular a caminhada" corta direto para a chegada.
- **O que aparece na tela.** No topo: o próximo lugar, a seta do rumo e a distância em metros. Embaixo: um traço por lugar (feito, atual, por vir), que também leva direto a qualquer parada, o botão principal e a dica de teclas. Ao chegar, o aviso "Lugar 3 de 8"; no fim, "Visita completa".
- **O cartão.** Abre quando o personagem chega e a câmera assenta, preso à cena ao lado do olhar: à direita em tela larga, embaixo em tela estreita. Se quem assiste gira a câmera ou anda, o cartão sai e renasce ao lado do olhar quando a câmera sossega. No espaço de eventos, os botões de configuração trocam o salão em volta do personagem.
- **O fim.** Na oitava parada, diante do vidro da sala de reunião, o botão vira "Entrar na reunião": o visitante senta e o holograma abre. Ao levantar, a visita a pé reabre na mesma parada. "Rever a visita" volta ao começo.
- **Fechar** (ou Esc) deixa o personagem onde está, no modo personagem. Durante a visita, o carro da pista some, porque atravessaria o caminho, e volta ao sair.
- **Em tela estreita** a câmera de cada parada olha mais para baixo e direto para o assunto, porque o cartão cobre a metade de baixo e a lente é mais fechada.

| Parada | Onde o personagem para | Trecho desde a anterior |
|---|---|---|
| 1 Chegada | no estacionamento, de frente para a loja | — |
| 2 Fachada | na pista, diante do letreiro | 5 m |
| 3 Exposição | no salão, com o carro da vitrine à esquerda e o lounge à frente | 10 m |
| 4 Recepção | ao lado do balcão, com quem atende à vista | 2 m |
| 5 Showroom | na entrada, de frente para o bar | 16 m |
| 6 Espaço de eventos | no foyer, de frente para o palco | 35 m, pela escada externa |
| 7 2º pavimento | na passarela ao lado do vazio, olhando o corredor das salas | 54 m, pela escada da loja |
| 8 Sala de reunião | no corredor, diante do vidro da sala | 5 m |

Tempo com o piloto: de 1 a 5 s nos trechos curtos, 10 s até o espaço de eventos e 16 s até o 2º pavimento.

**A validar com o Eduardo:** se os dois trechos longos ficam bons numa call ou se devem virar corte; se a ordem das paradas é a que o comercial quer percorrer.

## Movimentação de RPG (V19)
Pedido de 03/10, 15:01: "eu clico onde eu quero e posicionar a câmera, ou clico na rua e aí movimento". É uma terceira câmera do modo personagem, ao lado da 3ª e da 1ª pessoa.

- **Como entra.** Botão "RPG" na barra de navegação, tecla 6, tecla V (que passa por 3ª pessoa, 1ª pessoa e RPG) ou o endereço terminado em `#rpg`. O botão "Personagem", a tecla 3 ou a tecla 6 de novo voltam à 3ª pessoa.
- **A câmera.** Fica no alto, a 12 m, com o personagem no centro. Arrastar gira e inclina. A roda, ou a pinça no celular, aproxima e afasta (de 4 a 34 m).
- **O clique.** Um clique (ou toque) em qualquer ponto da cena manda o personagem para lá. A rota fica acesa no piso e um facho marca o destino, com o mesmo desenho da visita a pé. De longe ele corre; na escada, em passagem apertada e perto de chegar, anda. Clicar de novo troca o destino na hora. W A S D, as setas ou o direcional cancelam o caminho e devolvem o controle.
- **O caminho.** Desvia de parede, vidro, móvel e carro, passa pelas portas, sobe e desce as escadas e atravessa a porta do elevador quando a cabine está no piso. É calculado na hora do clique, a partir dos mesmos obstáculos do modo personagem. Por isso vale para qualquer opção dos pontos de decisão e qualquer configuração do espaço de eventos.
- **Quando o ponto clicado não é piso livre.** Num móvel, num carro, numa mesa ou atrás de um balcão: o personagem vai até o ponto livre mais próximo, do mesmo lado da parede. Num telhado ou numa cobertura: entra pelo piso de baixo. Num lugar fechado (a cabine do elevador parada em outro piso): para diante da porta. Quando o ponto mais perto fica longe do clique, ou do outro lado de uma parede, a tela avisa: "Não dá para chegar aí. Vou até o ponto mais perto."
- **O que some para o personagem aparecer.** No 1º piso saem o telhado, os brises e o 2º pavimento. No 2º pavimento, o telhado e os brises. No showroom, a laje e o nível de eventos. No nível de eventos, a cobertura dele. A torre do elevador é cortada na mesma altura. Do lado de fora volta tudo. Quando ainda assim uma parede fica na frente, a silhueta do personagem aparece em azul por cima dela.
- **Carro da pista.** Ele freia diante do personagem. Se parar em cima do caminho, a rota é refeita por fora dele.
- **Atendimentos.** Perto da recepção, de um ponto de decisão ou de um carro exposto, o botão de ação aparece como no modo personagem (tecla E). Durante o atendimento o clique não anda. Ao sair, a câmera volta para o alto.
- **Elevador.** Clique dentro da cabine e o personagem entra; a tecla E sobe ou desce. Com a cabine em outro piso, ele para diante da porta e a tecla E chama o elevador.

Dois ajustes no modelo feitos por causa do caminho:
- A mesa baixa da boca do contêiner do Marketing andou 10 cm e ficou com 30 cm de raio (era 34). Passou a haver 64 cm de passagem até a lousa; antes eram 51 cm, e só se passava raspando.
- A torre do elevador é montada em três fatias de altura (até o piso do 2º pavimento, daí ao forro, e acima), para a câmera de RPG poder tirar as de cima. Por fora ela continua igual.

**A validar com o Eduardo:** a distância e o ângulo da câmera ao entrar (12 m, do alto); se o clique num telhado deve levar ao 1º piso (como está) ou ao pavimento de cima.

## Carros de verdade nas vagas e na pista (V20)
Pedido de 05/10, 22:07, com 18 arquivos `.glb`: "ADICIONE ESSES CARROS AO PROJETO".

- **O que entrou.** 15 carros, todos com licença que permite uso comercial (13 CC BY 4.0 e 2 CC BY-SA 4.0): Land Rover Defender 90, Defender 110 e Range Rover Sport 2016; Ferrari SF90 XX Stradale 2023 e F40; Tesla Cybertruck, Model 3 2018 e Roadster 2020; BMW M4 (F82) e M3 (E30); Chevrolet Corvette Stingray (C7) e Corvette (C7); Porsche 911 GT3 RS, 911 Turbo (930) 1975 e 911 Carrera 4S.
- **O que ficou de fora.** Três arquivos têm licença CC BY-NC 4.0, que não permite uso comercial: Porsche 911 (Outlaw Games), BMW M3 GTR E46 e Ferrari 550 Barchetta (os dois de ᗩᒪE᙭. Kᗩ.). Não entraram.
- **Preparo de cada arquivo.** Sai o que não se vê de fora (nem pelos vidros), as texturas viram cor nos vértices, os materiais caem em poucas classes (pintura, vidro, luz, metal, fosco), a malha é reduzida e o carro fica no chão, de frente para +X e na medida real. Duas versões: completa (≈ 38 mil triângulos) e leve (≈ 16 mil). O Cybertruck, que já era leve, mantém as texturas. O crédito e a licença vão dentro de cada arquivo.
- **Como são publicados.** O artifact não serve arquivo `.glb`. Cada modelo vai junto da página em `.gltf.json`: o mesmo glTF, em texto, com os dados em base64 dentro do arquivo. São 30 arquivos em `modelos/` (`<id>.gltf.json` e `<id>-l.gltf.json`), 39 MB ao todo. A página lê os dois formatos.
- **Na biblioteca.** 15 documentos novos na coleção `carros`, com `modelo3d`, `credito` e `fonte`. A biblioteca passou de 43 para 58 carros.
- **Nas vagas.** Cada vaga de exposição mostra o modelo do carro escolhido para ela, com as cores do arquivo. Em celular vale a versão leve. Vaga sem carro, ou carro sem arquivo, continua com a silhueta. O colisor da vaga passa a ter a medida do carro.
- **Na pista.** O carro que dá a volta também pode ser um carro da biblioteca: quem edita escolhe em Recepção › Biblioteca de carros › "Equipe · carro da pista".
- **Escolha inicial** (gravada em `recepcao/expo`, trocável na página): loja 1, Porsche 911 GT3 RS · loja 2, BMW M4 (F82) · showroom 1, Land Rover Defender 110 · showroom 2, Ferrari SF90 XX Stradale · showroom 3, Porsche 911 Turbo (930) 1975 · showroom 4, BMW M3 (E30) · pista, Chevrolet Corvette Stingray (C7). Os sete têm licença CC BY.
- **Crédito.** Aparece no painel da vaga, no holograma e no bloco do carro da pista. Vai também dentro do `.glb` exportado e no `LEIA-ME` do pacote. Quem publicar algo com um desses carros dá o crédito do modelo.
- Os 43 carros da primeira carga continuam sem arquivo 3D.

## Exportação e kit de cena (V20)
Pedidos de 06/10, 01:41 e 01:44: "preciso gerar uma conexão sua com o projeto [Menu game car] para ele usar esse cenário como skill/mapa de game ou cenário para modo filmmaker" e "quero alguma forma de subir esse projeto 3D completo em ferramentas externas [...] motion institucional, cenário gamer, cenário para fotografia para carrosséis, modelo 3D glb completo".

- **Botão Exportar** (tecla 7, só em tela de mesa). Abre um painel com cinco blocos. Tudo sai em metros, com Y para cima e a fachada do letreiro em +Z.
  - **Modelo 3D:** a loja completa, sem coberturas ou sem carros. É um `.glb` dentro de um `.zip` (o aviso de download do Claude não aceita `.glb` solto). Sai o que está escolhido na página: pontos de decisão, configuração de eventos, carros das vagas.
  - **Mapa de game:** as caixas de colisão em `.glb`, o mapa em `.json` e o módulo `gox-mapa.js` para three.js.
  - **Câmeras e movimentos:** 59 câmeras paradas (mais os ângulos guardados, desde a versão 21) e 12 movimentos de câmera, em `.glb` (câmeras animadas) e em `.json`.
  - **Movimentos prontos:** cada um abre no cartão do modo cinema, com vídeo, mapa de profundidade, quadros e prompt Seedance, em 16:9 ou 9:16.
  - **Foto do que está na tela:** 4:5, 1:1, 9:16 ou 16:9, sem a interface, com ou sem as pessoas (até a versão 24, também com ou sem a placa de crédito). No 4:5 são 2160 × 2700 pixels.
  - **Kit completo:** tudo num `.zip`.
- **Como o modelo é exportado.** As peças da cena são reagrupadas por camada e por material, já em metros: `terreno`, `paisagismo`, `loja_piso1`, `loja_piso2`, `loja_cobertura`, `loja_brises_letreiro`, `loja_torre`, `loja_conteineres`, `showroom`, `showroom_laje`, `eventos`, `eventos_cobertura`, `carros`, `assinatura` (e `pessoas`, que só sai se pedida). Materiais com nome em português (`gox_chapa_amarela`…). Texturas embutidas. Totens dos pontos de decisão, hologramas, anéis e o personagem ficam de fora.
- **Placa de crédito.** Até a versão 24, o totem "Projeto criado por Videomaker do Futuro", ao lado da entrada, saía numa camada só dele (`assinatura`), e as fotos tinham a chave "Placa de crédito: dentro / fora". Na versão 25 o totem saiu da loja, a pedido, e a chave saiu das fotos. O modelo do kit, tirado na versão 24, ainda tem a camada.
- **As 32 fotos.** Câmeras escolhidas ambiente por ambiente, na altura do olho: fachadas, torre, letreiro, entrada, pista, aérea, loja, recepção, lounge, carro exposto, sala de espera, circulação, reunião, CIO, Marketing, contêiner, Comercial, ADM, showroom, bar, eventos e três à noite.
- **Os 12 movimentos.** Aproximação da fachada, do alto até a porta, órbita aérea, subida pela torre, travelling pela fachada, entrada na loja, passeio pela loja, circulação do 2º pavimento, travelling pela vitrine do showroom, showroom até o bar, do foyer ao palco e volta com o carro. Nenhum atravessa parede, móvel ou carro (conferido contra os colisores, com 20 cm de folga).
- **Kit de cena.** Junto da página ficam publicados, em `kit/`: a loja sem carros (`gox-loja-sem-carros.gltf.json`), o mapa, as câmeras em `.json`, o módulo `gox-mapa.js` e o céu de dia e de noite. É por eles, e pelos carros de `modelos/`, que outro artifact usa a loja. O mesmo kit, em `.glb` e com fotos, fica no cofre (`gox-loja-3d-kit/`). O contrato está em `gox-loja-3d-kit-de-cena.md`.
- **Ponte com o Altera Garage (o "menu game car").** O outro chat carrega `kit/gox-loja-sem-carros.gltf.json` no lugar da loja simplificada dele. As vagas do mapa viram os locais dele; a conta de levar a loja até o carro é a mesma. Este chat não mexe no artifact nem nas notas do Altera Garage.
- **Skill.** Proposta a skill `gox-loja-cenario-3d`, que ensina qualquer chat a usar o kit. Fica valendo quando o Eduardo salvar.

## Ângulos de foto e câmera por referência (V21)
Pedido de 06/10, 16:53: "adiciona a funcao salvar angulo de foto, e outra funcao de criar um posicionamento e angulo por referencia".

- **Painel Ângulos.** Tecla 8, botão "Ângulos" na doca e, no celular, o chip "Ângulos" da linha do voo. Tem quatro blocos: guardar a câmera, ângulos guardados, fotografar e criar por referência.
- **Guardar a câmera.** Um nome e o botão "Salvar este ângulo". Fica guardado: posição, direção, lente, proporção do quadro, telhado, brises, 2º pavimento e dia ou noite. Sem nome, o ângulo recebe o do lugar. Salvar com um nome que já existe atualiza o ângulo. No voo livre, a tecla G guarda sem abrir o painel.
- **Voltar.** Um clique no ângulo leva a câmera de volta, no voo livre, com a mesma lente e as mesmas camadas. Apagar pede dois cliques.
- **Onde ficam.** Na coleção `angulos` do banco: valem para todos que abrem a página. Quem abre sem permissão de gravar guarda só no próprio navegador (aparecem com a borda tracejada). O limite é de 80 ângulos.
- **Lente.** O voo livre ganhou lente: teclas − e =, botões no painel e predefinições de 16, 24, 35, 50 e 85 mm. Com a lente fechada o giro do mouse fica mais fino. A roda desce até 0,5 m/s, para o ajuste fino. Ao sair do voo, a lente volta ao padrão.
- **Fotografar.** O painel repete os formatos da exportação (4:5, 1:1, 9:16 e 16:9) para a foto do que está na tela. "Todos os ângulos" fotografa cada ângulo guardado, com as camadas e a luz de cada um, e entrega um `.zip` de imagens `.jpg` no formato escolhido.
- **Na exportação.** Os ângulos guardados entram nas câmeras exportadas, no grupo `salvo` (`CAM_salvo_…` no `.glb`).

**Criar por referência: quatro caminhos**

| Caminho | Para quê | Como |
|---|---|---|
| Por imagem | Repetir no olho o enquadramento de uma foto | "Por imagem", arrastar o arquivo para a página ou colar (Ctrl+V ou ⌘V). A foto fica por cima da cena, meio transparente, e a câmera é levada até bater |
| Alinhar por pontos | Referência que mostra esta loja (render do projeto, foto da obra) | Com a imagem aberta: um clique num ponto da foto e outro no mesmo ponto do modelo. Com 4 pares ou mais, "Alinhar" calcula posição, direção e lente |
| Ler com o Claude | Referência de outro lugar (um anúncio, um frame de vídeo) | Com a imagem aberta: o Claude olha a foto e preenche assunto, lado, altura, distância e lente; a câmera vai para lá |
| Por assunto | Sem imagem nenhuma | Escolhe-se o assunto e o plano; a página calcula a câmera |

- **A imagem de referência.** O quadro tem a proporção da foto e fica no centro da tela. A doca e o cabeçalho saem; fica uma barra com: trocar imagem, opacidade (teclas , e .), Comparar (segurar, ou tecla H, esconde a foto), lente, assunto e plano, alinhar por pontos, ler com o Claude, nome, salvar, "Foto neste quadro" e fechar. A imagem fica só na memória da página: não é enviada nem guardada. Só vai ao Claude se o botão "Ler com o Claude" for apertado.
- **Foto neste quadro.** Sai na proporção da referência, com até 2880 pixels no lado maior.
- **Alinhar por pontos.** As marcas da foto são amarelas e redondas; as do modelo, azuis e quadradas, com um traço entre as duas. "Desfazer" tira o último par. A chave "Lente: ajustar / manter" diz se a lente entra na conta (mantendo a lente, bastam 3 pares). Se os pontos estão quase todos à mesma distância da câmera (só a fachada, por exemplo), a página avisa que a lente e o recuo ficam incertos e pede um ponto mais perto ou mais longe.
- **Ler com o Claude.** Usa o Claude da conta de quem está vendo, e a primeira leitura pede autorização. A resposta vem como sugestão: os campos ficam abertos na barra para ajustar. O botão só aparece onde a página consegue enviar imagem ao Claude.
- **Por assunto.** 40 assuntos (versão 24): os carros que estão nas vagas de exposição (oito em 20/10; vaga vazia fica fora, e o do palco só entra com o lançamento no salão), sete vistas da loja por fora (fachada do letreiro, fachada oposta, torre, loja inteira, showroom, loja e showroom, loja e pista) e os 25 ambientes. Plano: oito lados (de frente, 3/4, de lado, 3/4 de trás, de trás, pela esquerda e pela direita de quem olha o assunto de frente), quatro alturas (do chão, do olho, do alto, de cima), três distâncias e três lentes.
- **O que a conta garante.** O assunto fica dentro do quadro 4:5. Por dentro, a câmera não atravessa parede, vidro nem outro carro e não nasce dentro de móvel: chega até onde dá e abre a lente, no máximo até 84°. Do alto e de cima, as coberturas saem e, se uma parede esconde o assunto, a câmera sobe mais. Quando o lado pedido não tem espaço, a câmera vai para o lado livre mais próximo e a página diz isso. Ao escolher um assunto, a página já começa pelo lado que melhor cabe.
- Depois de qualquer um dos caminhos, o ajuste fino é no voo livre, e o ângulo se guarda como os outros.

## Showroom para sete carros, setas retiradas e faces sobrepostas (V22)

Pedidos de 20/10/2026 (citados em "Decisões do Eduardo"): sete carros no showroom, a lista dos carros, a retirada das setas e dos letreiros OUT! e o contêiner amarelo que "buga".

**Showroom.** O bar ficou no eixo da porta. Três carros de cada lado, lado a lado e de frente para a vitrine, com passo de 2,70 m. No centro, logo atrás da porta, um carro em destaque, de lado para quem entra, com a frente um pouco voltada para o vidro. O lounge de pufes saiu para dar lugar a ele. As vagas 1 a 4 ficaram perto de onde estavam; as novas são a 5 e a 6, nas pontas, e a 7, o destaque.

| Vaga | Centro (x, z em cm) | Frente | Carro gravado no banco em 20/10 |
|---|---|---|---|
| `s5` | 2770, −440 | para a vitrine | Land Rover Range Rover Sport 2016 |
| `s1` | 2770, −170 | para a vitrine | Porsche Taycan Turbo S 2024 (sem arquivo 3D: vaga vazia) |
| `s2` | 2770, 100 | para a vitrine | BMW M3 (E30) |
| `s7` | 2715, 545 | para −Z, girada 0,2 rad para o vidro | Tesla Model 3 2018 (destaque) |
| `s3` | 2770, 990 | para a vitrine | Tesla Cybertruck |
| `s4` | 2770, 1260 | para a vitrine | Porsche Cayenne (cadastrado em 20/10, sem arquivo 3D: vaga vazia) |
| `s6` | 2770, 1530 | para a vitrine | Chevrolet Corvette Stingray (C7) |

- A ordem da tabela é a da esquerda para a direita, olhando da vitrine: a mesma em que o Eduardo listou os carros.
- Passagens: ≈ 1 m entre o carro em destaque e os grupos dos lados; ≈ 1,2 m entre o vidro e a frente dos carros; entre carros vizinhos, de 0,5 a 0,9 m, conforme a largura de cada um.
- BMW: ficou o M3 (E30), que já estava no showroom. O M4 (F82) continua na vaga 2 da loja. Tesla: o Model 3; o Roadster 2020 também tem arquivo.
- Na pista continua o Corvette Stingray (C7), o mesmo modelo do carro da vaga 6.
- A tecla E abre a vaga mais perto do personagem (antes, a primeira da lista num raio de 3,45 m; com carros a 2,70 m um do outro, isso abria a vaga errada).
- Câmera pronta "Showroom" (fotos e kit): passou a ser do fundo, atrás dos carros da esquerda. Da porta, o carro em destaque tapava tudo.
- Movimento "Showroom até o bar": entra pela porta, sobe por cima do carro em destaque e chega ao bar (três pontos em vez de dois).
- Portas do showroom: o banco tem `laterais` (portão nas pontas), gravado em 02/10, às 16:00. Com sete carros de frente para o vidro, nenhum sai direto pelo portão, porque o carro da ponta fica atravessado diante dele. O texto da opção foi corrigido, e a seta pintada no piso começa na soleira.

**Câmera por assunto (painel Ângulos).** "Showroom por fora · de frente" punha a câmera atrás da loja: para caber a fachada inteira, ela recuava até atravessar o prédio, porque paredes finas e vidro não contavam como obstáculo. Agora, por fora, parede e vidro de outro prédio tapam a vista, e a câmera procura lugar até a borda do assunto. Nesse caso, ela fica entre os dois prédios e avisa que o showroom não cabe inteiro desse lado.

**Carros tirados do projeto.** A pedido (20/10, 16:02), saíram o Land Rover Defender 110, o Land Rover Defender 90 e o Porsche 911 Turbo (930). Os documentos ficam no banco com `removido: true`: a página não mostra, e o carro volta se o campo for apagado. Os arquivos 3D dos três saíram da página publicada (as cópias ficam no cofre e na pasta de trabalho). Restam 12 carros com arquivo 3D. A biblioteca passou a ter 56 carros: 58, menos os 3, mais o Cayenne.

**Tesla Model 3 ao contrário.** O arquivo do Model 3 tinha a frente para o lado oposto ao dos outros carros; como ele nunca tinha ido para uma vaga, isso não tinha aparecido. Foi girado 180° no próprio arquivo. Os outros carros foram conferidos um a um, fotografados sozinhos do mesmo lado, e estão certos.

**Setas e letreiros OUT!.** A pedido, saíram os dois letreiros OUT! do fundo do showroom, com as setas. Seguindo o mesmo pedido, saíram também o painel OUT! do fim da circulação do 2º pavimento e todas as setas de LED: forro de tela amarela do 1º piso, forro amarelo do contêiner, forro de madeira escura do 2º pavimento, painéis amarelos do biombo do lounge e parede preta das salas de ADM. Ficou só a seta do mostrador do elevador.

**O contêiner amarelo que "bugava".** Era z-fighting: duas superfícies no mesmo plano disputam o mesmo pixel e piscam quando a câmera se move. A platibanda da cobertura (35 cm de altura) tinha ficado dentro do contêiner amarelo, com a face exatamente no plano da chapa. Ela saiu. Depois, uma varredura do modelo inteiro achou e corrigiu mais 15 pontos do mesmo tipo:
- os dois contêineres em balanço (Marketing e Sala 02): as paredes laterais e a cobertura tinham faces no mesmo plano; agora a cobertura assenta sobre as paredes;
- os cantos do fundo do showroom (parede do fundo e paredes de topo);
- os montantes das pontas das frentes de vidro do showroom e do nível de eventos, que entravam nas paredes de topo;
- a porta dupla do nível de eventos (batentes e verga) e o patamar da escada externa, que ficava dentro da laje do showroom;
- os batentes das portas dos sanitários;
- o biombo do lounge do 1º piso (telas e travessa);
- a tela preta da escada e o pilar; uma parede da circulação do 2º pavimento; a face amarela da torre e a vitrine; o montante amarelo da recepção e a viga; a persiana do contêiner do Marketing;
- os panos de vidro em geral: o vidro termina dentro dos perfis, e os montantes das pontas ficam dentro do vão, encostados na parede vizinha. Nas emendas entre dois panos, fica um montante só, centrado.

No estado padrão da página, a varredura não acha mais nenhuma face no mesmo plano com a mesma orientação. Ficaram pares pequenos dentro das opções não escolhidas das portas do showroom (trilho e folhas, de 4 a 180 cm²) e telas pretas vazadas encostadas em perfis, que só aparecem pelos furos da tela.

## Nenhum carro genérico (V23)

Pedido de 20/10/2026, às 16:24: "eu nao quero carro generico no projeto".

- **Vagas.** A silhueta genérica não aparece mais em lugar nenhum. Vaga cujo carro não tem arquivo 3D fica vazia, e sem obstáculo para o personagem: hoje, as vagas 1 (Taycan) e 4 (Cayenne) do showroom. Enquanto o arquivo de um carro carrega, a vaga também fica vazia por um instante.
- **Pista.** O carro que dá a volta é sempre um carro da biblioteca, com o modelo 3D (hoje, o Corvette Stingray). Sem carro escolhido, a pista fica vazia. As placas GO-X e FUTURO, que eram da silhueta, saíram com ela.
- **Estacionamento.** Os oito carros genéricos saíram. As oito vagas continuam no mapa da exportação (`e1` a `e8`), nos mesmos lugares.
- **2º pavimento.** Saiu o carro de corrida genérico, de pé na parede do lounge da ala dos fundos.
- **Palco do lançamento.** Na configuração "Lançamento de carro" do espaço de eventos, o carro sobre o praticável virou uma vaga (`ev`, "Eventos · carro do lançamento"), com o Tesla Roadster 2020. Ela troca de carro no documento `recepcao/expo`, como as outras.
- **Quem abre sem estar logado.** Sem o banco, a página não sabia que carro pôr em cada vaga e mostrava silhuetas. Agora ela usa a escolha de carros de 20/10, embutida na página, com os créditos dos modelos. A biblioteca, para essas pessoas, continua vazia. Se a escolha mudar no banco, a cópia embutida só muda numa versão nova da página.

## Carros do Altera Garage (V24)

Pedido de 20/10/2026, às 17:05: "pode adicionar os carros dessa biblioteca ao projeto.", com uma imagem da biblioteca de modelos do Altera Garage.

A biblioteca do Altera Garage tem 27 carros. Quinze são os mesmos recebidos aqui em 05/10. Dos doze outros, entraram os oito com licença CC BY 4.0, que permite uso comercial. Cada um ganhou um documento novo em `carros`, com `modelo3d`, `credito` e `fonte`, e passou pela mesma preparação dos outros carros: o que não se vê de fora sai, a malha é reduzida, as cores vão para os vértices e o carro fica na medida real, com versão completa e versão leve.

| Carro (id) | Autor no Sketchfab | Medidas na página (c × a × l, m) | Triângulos (completo · leve) |
|---|---|---|---|
| Land Rover Range Rover Sport 2018 (`land-rover-range-rover-sport-2018`) | diw3d | 4,87 × 1,81 × 2,17 | 38.643 · 15.923 |
| Porsche Taycan (`porsche-taycan`) | Mikhail Hamanovich | 4,96 × 1,44 × 2,18 | 36.642 · 15.523 |
| Porsche 718 Spyder RS (`porsche-718-spyder-rs`) | Mona x Supercars | 4,42 × 1,27 × 2,00 | 38.687 · 16.482 |
| Porsche Macan 2020 (`porsche-macan-2020`) | tonielpro520 | 4,70 × 1,57 × 2,04 | 38.379 · 16.068 |
| Audi R8 V10 GT RWD 2023 (`audi-r8-v10-gt-rwd-2023`) | 007 | 4,49 × 1,25 × 2,04 | 37.175 · 15.683 |
| Audi R8 (carroceria alargada) (`audi-r8`) | wallon | 4,43 × 1,24 × 2,31 | 37.002 · 15.705 |
| BMW Série 3 2023 (`bmw-serie-3-2023`) | solid3DDD | 4,71 × 1,45 × 2,05 | 36.644 · 15.440 |
| BMW M2 (G87) ADRO 2023 (`bmw-m2-g87-adro`) | Ddiaz Design | 4,69 × 1,42 × 2,08 | 37.672 · 15.779 |

- **Vaga 1 do showroom.** Ficou com o Taycan. O arquivo não diz a versão nem o ano, então o documento novo é "Porsche Taycan" (`porsche-taycan`), sem ano. O documento "Taycan Turbo S 2024" continua na biblioteca, sem arquivo.
- **Vaga 4 do showroom.** Continua vazia. O Cayenne do Altera Garage (Turbo GT 2022) tem licença CC BY-NC-SA 4.0, que não permite uso comercial.
- **Ficaram de fora**, pela mesma licença não comercial: 718 Boxster T 2019, Cayenne Turbo GT 2022, Jeep Grand Commander 2021 e Ferrari Purosangue 2023. Os três tirados do projeto em 20/10 (Defender 110, Defender 90 e 911 Turbo 930), que também estão no Altera Garage, continuam fora.
- **Biblioteca.** Passou de 56 para 64 carros; 20 têm modelo 3D. Os oito novos ficam disponíveis no menu de cada vaga e no carro da pista.
- **Medidas.** Três arquivos vêm em centímetros lidos como metros (R8 V10 GT RWD, 718 Spyder RS e M2): com escala 100, largura e altura batem com as do carro de verdade. O Taycan e o Range Rover 2018 já vêm em metros. Os outros foram levados ao comprimento real (Macan 4,696 m; R8 4,43 m; Série 3 4,713 m). O Série 3 vinha de frente para o lado oposto e foi girado.
- **Ajustes.** Saíram as placas (Macan, R8, R8 V10 GT, 718 e M2): carro de vitrine fica sem placa. O vidro do 718 vinha verde-água claro e ficou escuro, como o dos outros carros. O Macan vinha com todos os materiais foscos: cromados, espelhos e rodas ganharam metal. No M2, o interior e o motor vinham marcados como luz e voltaram a ser material comum.
- **Origem dos arquivos.** Quatro arquivos têm, por dentro, nomes de material típicos de modelo tirado de jogo de corrida: R8 V10 GT RWD, 718 Spyder RS, M2 ADRO e o Ferrari SF90 XX Stradale, que está no projeto desde a versão 20. A licença CC BY é a que quem publicou declarou no Sketchfab. Para usar em peça paga, vale confirmar a origem.
- **Ângulos no showroom.** Com o Taycan na vaga 1, os carros das vagas 1, 5 e 6 não cabem inteiros na altura do olho de nenhum lado: os vizinhos e as paredes ficam perto demais. O painel Ângulos avisa e sobe a câmera sozinho; do alto, cada um cabe de vários lados. Na loja (vagas `l1` e `l2`), os carros cabem do olho.
- **Quem abre sem estar logado.** A escolha embutida na página passou a ter os 20 carros com modelo 3D e o Taycan na vaga 1.

## Personagem de verdade (V25)

Pedido de 05/11/2026, às 10:53: "quero melhorar o personagem, ele ta muito triangular. pega algum corpo 3d gratuito mais real".

- **O corpo.** Business_Male_06, do Microsoft Rocketbox: homem adulto de camisa branca de manga comprida, calça preta, cinto e sapato preto. Tem 1,81 m de altura, 6.950 triângulos e 81 ossos, com dedos e rosto. O Rocketbox é a biblioteca de avatares da Microsoft Research, publicada no GitHub sob licença MIT: uso livre, inclusive comercial, com o aviso de direitos junto do arquivo.
- **As animações.** Cinco capturas de movimento da mesma biblioteca: parado (respira, troca o peso de perna e pisca), andar rápido, trote, corrida e disparada. A página mistura as quatro do passo pela velocidade real do personagem. A 2,4 m/s, a velocidade de andar da página, o corpo trota. A 4,8 m/s (Shift, ou o piloto nos trechos longos do RPG e da visita a pé) ele fica entre a corrida e a disparada. Abaixo de 0,7 m/s ele volta aos poucos para a pose parada.
- **Pé no chão.** As animações vêm sem o deslocamento da raiz: quem leva o corpo é a página, e o ciclo do passo avança pela distância andada. Por isso o pé de apoio não escorrega, em qualquer velocidade.
- **Borrão de movimento.** Pedido de 05/11, às 11:43: "motion blur cinemático suave no movimento do personagem". Funciona como uma câmera com obturador de 180°: o corpo é a média de vários instantes dentro de uma exposição de meio quadro, 1/120 s a 60 quadros por segundo. Braços, pernas e pés que passam ficam macios e transparentes ao longo do caminho, sem contorno duplicado; o tronco fica nítido. O movimento é medido em relação ao próprio personagem, como se a câmera o acompanhasse: a câmera que gira ou se aproxima de uma parede não borra o corpo, porque o fundo também não borra. O vidro na frente continua por cima do corpo, e as marcações e a silhueta do RPG continuam sem pintar por cima dele, como no desenho sem borrão. Parado, ou com rastro de menos de 1,5 px, a página desenha direto. Fica desligado com movimento reduzido, em aparelho leve, sem WebGL 2, em 1ª pessoa e nas transições de câmera. Como chegou aqui: a primeira versão eram cópias do corpo com a pose de instantes atrás, cada vez mais transparentes. O Eduardo achou forte pelas fotos (12:31), e a força caiu pela metade. Depois achou que não parecia natural nem cinematográfico (12:32). A técnica virou a média de instantes, e a exposição caiu de 1/48 s (180° a 24 quadros) para 1/120 s (180° a 60 quadros, o ritmo da página): com 1/48 s, o rastro de um quadro encostava no do seguinte e as pernas ficavam com degraus. Medido em relação à câmera, a aproximação da câmera perto de uma grade (40 cm num passo) borrava o corpo inteiro; por isso a medida passou a ser em relação ao personagem.
- **Sem logo.** A pedido, o corpo fica como o original, sem o X da GOX nas costas que o boneco antigo tinha.
- **Onde aparece.** No modo personagem, em 3ª pessoa e na câmera de RPG, com a silhueta azul quando uma parede fica na frente. A silhueta usa os mesmos ossos, então tem a mesma pose do corpo. Em 1ª pessoa e com a câmera colada, o corpo some, como antes. Parado e à vista, ele respira: a página desenha 16 quadros por segundo mesmo com a câmera parada.
- **O arquivo.** `personagem/rocketbox-business-male-06.gltf.json` (1,5 MB), publicado junto da página. Ele chega logo depois de a página abrir. Se faltar, volta o boneco antigo, de formas simples e sem o logo.
- **Crédito.** No painel "O que é medido e o que é estimado" e dentro do arquivo: `asset.copyright` e o texto inteiro da licença MIT em `asset.extras`.
- **A velocidade de andar não mudou** (2,4 m/s, um trote), para a visita a pé e o RPG continuarem com os mesmos tempos. Para o personagem andar de verdade, a velocidade normal passaria para perto de 1,5 m/s, e o Shift trotaria ou correria.

## Modelos 3D dos carros
- Desde a versão 23 não há carro genérico no projeto: o estacionamento ficou vazio, e vaga ou pista sem modelo 3D fica sem carro. Nas vagas, na pista e no palco do lançamento entra o modelo do carro escolhido (versão 20). O Eduardo não quer silhuetas genéricas: quer os carros reais em 3D.
- O Claude não recria o desenho de carros reais, nem modelando, nem gerando a partir das imagens, nem escrevendo o prompt para outra ferramenta gerar. Vale mesmo com a liberação de design que o marketing da GOX tem.
- As imagens do zip são renders de vitrine de modelos 3D prontos: trazem a malha em arame, e numa delas a placa mostra "W MODELS". O arquivo de cada carro existe na origem dessas imagens.
- Caminho combinado: o marketing consegue os arquivos com a licença de uso, e eles entram no modelo. A planilha `gox-carros-arquivos-3d.csv` lista os 43 com o nome de arquivo esperado.
- Ficha do arquivo: `.glb` (glTF 2.0), um por carro, com o id do carro no nome; sem compressão Draco ou meshopt; em metros, tamanho real, eixo Y para cima, rodas no chão, centrado na origem; o exterior basta. Pode vir pesado: a redução para a web (perto de 150 mil triângulos e 10 MB) é feita na entrada. `.fbx` e `.obj` são convertidos. A licença precisa cobrir uso em página web em tempo real.
- Em 05/10/2026 chegaram 18 arquivos do Sketchfab. São outros carros, não os 43 da primeira carga. A licença vem escrita dentro de cada arquivo: 13 CC BY 4.0, 2 CC BY-SA 4.0 e 3 CC BY-NC 4.0. Os 3 últimos não permitem uso comercial e ficaram de fora.
- A licença é do modelo 3D. Nomes e emblemas dos fabricantes continuam sendo das marcas.
- Para os 43 da primeira carga, continuam faltando o arquivo de cada um e o site de origem das imagens.
- Desde a V26, a página usa o arquivo original de cada carro, sem refazer nada: ver "Carros em alta definição". A redução para 38 mil triângulos continua só nos modelos anteriores (`modelos/`), que ficam como reserva e no kit.

## Interiores pelas imagens do projeto
Não há planta do 1º piso nem do showroom. As posições abaixo foram estimadas a partir dos eixos do 2º pavimento e das imagens.

**Fachadas**
- Letreiro GOX nas duas fachadas longas, sobre o brise: letra-caixa em LED com 14 cm de profundidade, afastada 7 cm por pinos. Face de acrílico branco acesa, laterais em grafite e um halo de luz atrás, que aparece no modo noturno. O contorno das letras foi traçado sobre o logotipo oficial enviado pelo cliente. Largura do conjunto: 5,83 m.
- Ícone da torre: plano, como pintura ou adesivo.

**1º piso (loja)**
- Salão de 11,90 × 9,00 m: três vãos de ~3 m sob o módulo esquerdo e o vazio no centro. A vitrine fica alinhada à face da torre e ao topo do contêiner preto (z 120 e z 1020).
- Piso de tábuas, forro de painéis de tela amarela (as luminárias em seta saíram na versão 22), pilares e vigas com linhas de LED.
- Lado da torre: biombo com a TV no centro, abas em tela preta e um painel de tela amarela de cada lado (sem as setas, desde a versão 22). Pelas duas passagens chega-se ao corredor de trás.
- No corredor de trás, parede amarela com três portas em sequência: elevador, sanitário feminino e sanitário masculino.
- Lounge com quatro poltronas de couro e mesa de centro; sofá junto à vitrine; divã perto das portas.
- Recepção do lado da escada: painel de tela amarela com a marca GOX e balcão de tela preta com moldura amarela.
- Atrás do painel da recepção: espaço de 2,95 × 3,85 m, ponto de decisão.
- Escada aberta para a loja, atrás de uma tela preta. Hall da escada com porta lateral, de frente para a entrada do showroom.
- Portas: fachada do letreiro (x 862–1002), fachada oposta (x 1100–1240) e lateral (z 560–680).
- **Dois carros expostos**, ao lado do lounge: cupê grafite e superesportivo laranja. O centro do salão, em frente à recepção, fica livre.

**Showroom**
- Prédio ao lado da loja, 8,10 × 22,30 m pela vista aérea, frente de vidro com pilares em corten.
- Bar no eixo da porta: ilha de granito com cuba, cooktop e grelha, banquetas e pendentes; bancada de fundo com adega e armários; forro de madeira.
- Os letreiros OUT! com setas, dos dois lados do bar, saíram na versão 22, a pedido.
- Sete carros expostos (versão 22): três de cada lado do bar e um em destaque no centro. Os pufes e a mesa redonda saíram.

**Sala do CIO (Gerência)**
- Parede da mesa com painel de madeira em diagonal, marca GOX em letra-caixa, ar-condicionado e aparador.
- Mesa de madeira, dois sofás junto ao vidro, copa com fundo amarelo no fim da sala, persiana no vidro da circulação.
- Lounge na ala dos fundos: pufes, TV em coluna, persianas e um carro de corrida decorativo genérico na parede.

**Salas de ADM (Atendimento 01 e 02)**
- Parede esquerda em chapa preta (as três setas de LED saíram na versão 22); parede direita de madeira com a marca GOX.
- Mesa de madeira, computador, cadeiras, pendente linear, poltrona, mesinha e carrinho de café.
- A ADM 2 foi montada igual à ADM 1, à espera das imagens próprias.

**Marketing (Sala 01 + contêiner)**
- Bancada em "L" com três postos e um na ponta; lounge na faixa do contêiner, com forro amarelo e a frase "Confiança para decisões de alto valor.".
- Lousa com rabiscos genéricos, a assinatura do Videomaker do Futuro e "nós temos o Hulk.".
- A porta do elevador do 2º pavimento abre para esta sala.

**Comercial (Sala 03 ampliada)**
- Tomou o antigo hall do elevador. Tem o vendedor que atende e o menu de agendamento.

**Centro do 2º pavimento**
- Forro mais alto sobre a circulação (≈ 3,80 m), com faixa de vidro dos dois lados. Corredores ao lado do vazio com forro de madeira mais baixo.
- Paredes de chapa preta com os números 01 e 02; no fim da circulação, painel amarelo, porta de vidro de duas folhas e painel de chapa preta diante da escada (o OUT! e as setas saíram na versão 22).
- O painel amarelo tem plaquetas em branco: o modelo não reproduz logotipos de outras empresas.

**Ainda provisórias:** Reunião (só mesa e pessoas; o holograma está desligado desde a V26), Sala 02 e o interior da Sala 03 fora do que foi descrito.

## Ambientes renomeáveis
- Clicar no nome do ambiente → "Renomear ambiente". Os nomes ficam na coleção `ambientes`, um documento por ambiente com o campo `nome`.
- Ids do 2º pavimento: sala01, reuniao, circulacao, sala03, gerencia, vazio, atend01, atend02, banho, wc, pne, escada, sala02, passarela, apoio, torre.
- Ids do 1º piso: recepcao, lounge, loja, wcf, wcm, fundo, hall. Mais showroom.
- Nomes gravados pelo Eduardo: Sala 01 → MARKETING · contêiner da Sala 01 → MARKETING STUDIO · Sala 02 → COPA + DESCOMPRESSÃO · Sala 03 → COMERCIAL · Atendimento 01 → ADM 1 · Atendimento 02 → ADM 2.

## Banco do artifact
Capacidades publicadas: `db` (com regras), `user`, `downloads` e, desde a versão 21, `sample` (o Claude da conta de quem vê, usado só no botão "Ler com o Claude").

| Coleção ou documento | O que guarda | Quem lê | Quem grava |
|---|---|---|---|
| `decisoes/<id do ponto>` | `opcao`, `nota` | quem abre a página | quem pode interagir |
| `decisoes/eventos-uso` | `opcao`: configuração do espaço de eventos em exibição | quem abre a página | quem pode interagir |
| `ambientes/<id do ambiente>` | `nome` | quem abre a página | quem pode interagir |
| `carros/<id do carro>` | marca, modelo, ano, motor, categoria, cor, detalhe, disponivel; nos que têm arquivo 3D, também modelo3d, credito e fonte | quem abre a página | quem edita a página |
| `recepcao/config` | `site`, `whatsAssinaturas`, `whatsExpansao` | quem abre a página | quem edita a página |
| `recepcao/expo` | `vagas: { vaga: id do carro }`; a chave `pista` é o carro que dá a volta | quem abre a página | quem edita a página |
| `pedidos/<id do visitante>` | `itens` (até 30 pedidos), `atualizado` | o próprio visitante e quem edita a página | o próprio visitante e quem edita a página |
| `angulos/<id do ângulo>` | `nome`, `p` (posição em metros), `yaw`, `pitch`, `fov` (campo vertical do quadro), `asp` (proporção do quadro), `roof`, `screens`, `upper`, `noite`, `em` | quem abre a página | quem pode interagir |

Estado em 02/10/2026: `carros` com 43 documentos; `ambientes` com 6 nomes (ADM 1, ADM 2, MARKETING STUDIO, MARKETING, COPA + DESCOMPRESSÃO, COMERCIAL); `decisoes` com 2 escolhas, alteradas às 13:00: `showroom-portas` = `laterais` e `elevador-acessos` = `interno`; `pedidos` e `recepcao` vazios. `decisoes/eventos-uso` ainda não existe (conferido em 03/10, às 14:35): o salão abre em `palestra`.

Estado em 20/10/2026: `carros` com 67 documentos, 3 deles com `removido: true` (a página mostra 64); `recepcao/expo` com as dez vagas (a do palco desde a versão 23) e a pista, o Taycan na vaga 1; `decisoes/showroom-portas` = `laterais`.

Estado em 06/10/2026: `carros` com 58 documentos (os 43 da primeira carga e os 15 com arquivo 3D); `recepcao/expo` com as seis vagas e a pista; `decisoes` com `showroom-portas` = `laterais`, `elevador-acessos` = `interno` e `eventos-uso` = `coquetel`; `ambientes` com os mesmos 6 nomes.

## Otimização, texturas e luz
- As peças fixas são fundidas por camada e por material antes do primeiro quadro. Móveis, carros e palmeiras também, depois de medidos os colisores.
- A sombra é calculada uma vez e só refeita quando uma camada, o modo noturno ou uma opção muda.
- A página só redesenha quando algo se move: câmera, personagem, carro da pista, quem atende, elevador ou holograma. Desde a versão 25, o personagem parado também conta, a 16 quadros por segundo, por causa da respiração.
- Resolução com teto de 1,75× e redução automática quando os quadros demoram.
- Medida da versão 10 no teste do elevador: 288 chamadas de desenho, 108 mil triângulos, 1.029 colisores.
- Carros de verdade (versão 20): cada modelo soma perto de 38 mil triângulos à cena, ou 16 mil na versão leve, usada em celular. A loja inteira, sem eles, tem perto de 60 mil. Com as sete posições ocupadas, os carros passam a ser a maior parte da cena.
- Texturas geradas no código, com relevo: chapa de contêiner, cobertura metálica, asfalto, concreto, grama, tábuas, carpete, tela metálica, persiana, granito, madeira.
- Dia: sol de fim de tarde com sombras suaves e céu pintado. Noite: lua grande com halo, luz e sombras vindas da lua, letreiros e LEDs mais fortes.

## Como foi testado
Navegador sem placa de vídeo, com o relógio simulado e um banco de mentira.
- Passeio roteirizado pelos dois pavimentos, escada, elevador, sanitários, showroom e salas.
- Teste aleatório de 251 mil passos alternando as opções: nenhuma altura inválida, nenhuma saída do terreno, câmera nunca dentro de parede. Houve 22 sobreposições passageiras no sofá da sala de espera.
- Pinos por lugar, chave de interações, menus de decisão (opções, ficha, observação) e acessos do elevador a pé.
- Sessões da recepção, do Comercial e da reunião; pedidos, canais e lista da equipe.
- Modo cinema: drones, colisão, gravação, exportação (VP9, 720 × 1280, 30 quadros por segundo), profundidade, quadros, replay, pacote .zip e tela do celular.
- Biblioteca: contagens por motor e por marca, filtro, disponível, pedido, remoção com confirmação, cadastro, visitante sem controles da equipe, celular e biblioteca vazia.
- Vagas: abrir pela tecla E, trocar o carro da vaga, ir à biblioteca, 2º pavimento sem vaga.
- Câmera da vaga: as seis vagas em tela larga, quadrada, 4:3 e celular.
- Carros no holograma: troca de modo, lista, filtro, avanço sozinho, setas, carregamento de um arquivo `.glb` de teste (medidas e posição conferidas), prévia local, recusa de arquivo errado e de arquivo compactado, caminho de fora ignorado, entrada pela recepção e celular.
- Letreiro: fachada principal e oposta, de dia e de noite, de frente, rasante e de perto.
- Aba Apresentação: as 22 paradas em tela larga; amostras em celular, tablet, tela quadrada e celular deitado. Teclas, roda (um gesto, um lugar; cauda de inércia; dois cliques seguidos), clique de verdade no botão do cartão projetado, índice lateral, fechar e restaurar camadas, botões que levam ao modelo, atualização pelo banco e mudança de tamanho da tela.
- Espaço de eventos: vistas de fora e de dentro, subida e descida a pé pela escada, travessia da plateia, ponto de partida e nome do lugar.
- Configurações do espaço de eventos: as cinco, vistas de cima e por dentro; contagem das peças e dos obstáculos que entram e saem; números e botões do cartão; clique de verdade no botão do cartão projetado e gravação no banco de mentira; os mesmos botões na aba Comercial; seletor no holograma do salão; celular.
- Visita a pé: os sete trechos com o piloto (todos chegam, sem nenhum tranco), chegada, aviso e cartão em tela larga, celular, tablet e celular deitado; olhar em volta e renascer do cartão; entrar na reunião e voltar; rever, pular a caminhada e ir direto por um traço; W devolve o controle e Enter religa o piloto; chegar andando por conta própria; as cinco configurações do espaço de eventos com o personagem dentro do salão; afastar-se da parada e continuar; mudança de tamanho da tela; 1ª pessoa; movimento reduzido; teclas 4 e 5; volta à versão de câmera e Esc.
- Aba Comercial: as 8 paradas em tela larga e amostras nas outras telas; tecla 5, entrada na reunião e volta para a visita, troca de roteiro, saída por conta própria sem volta, endereços `#comercial` e `#apresentacao`.
- Movimentação de RPG:
  - Da entrada até o ponto do rótulo de cada um dos 25 ambientes: em 21 o caminho chega; em 4 para ao lado, porque o ponto não é piso livre (centro da mesa de reunião, vazio da loja, vão da escada, atrás do balcão da recepção).
  - 16 caminhadas roteirizadas, com o passo do modelo simulado: dois pavimentos, sanitários, salas, as passagens de 57 e 64 cm, showroom, nível de eventos, pista, estacionamento e cabine do elevador. Todas chegam a menos de 6 cm do destino, sem refazer o caminho.
  - 460 viagens ao acaso, a 20, 30, 45 e 60 quadros por segundo, somando 15 km: todas chegam. Em 13 o caminho foi refeito uma vez, por causa do carro da pista parado na frente.
  - Clique de verdade no chão, num carro, atrás do balcão, numa parede ao fundo e no telhado; arrastar, botão direito e roda; W cancela; teclas V, 3 e 6 e os botões; sair para a órbita com o caminho ligado; atendimento da recepção a partir do RPG e a volta; abrir a Apresentação com o caminho ligado; endereço `#rpg`.
  - No toque: tocar para andar, pinça para aproximar e afastar, arrastar com um dedo, direcional cancelando o caminho.
  - Elevador: entrar na cabine pelo clique, subir, sair no Marketing, descer pela escada, clicar na cabine com ela em cima (para diante da porta) e chamar.
  - Fotos em tela larga (dez cenas), celular em pé e celular deitado; aviso de ponto fora de alcance; torre comparada de fora, antes e depois das fatias.
  - Tempos no ambiente de teste: o mapa de alcance leva 0,2 s e é feito aos poucos, em segundo plano; cada caminho leva de 1 a 75 ms.
  - Os 13 roteiros de teste das versões anteriores foram repetidos, em 18 rodadas (pontos de decisão, Apresentação, Comercial, espaço de eventos e configurações, sessões, biblioteca, modo cinema, visita a pé em tela larga, celular e celular deitado, ícone vazado): nenhum erro, e as saídas batem com as da versão 18, a menos de 1 px na posição de dois cartões.
- Carros de verdade nas vagas e na pista (V20): as sete posições, com o banco de mentira igual ao real; triângulos de cada modelo; colisor da vaga com a medida do carro; troca do carro de uma vaga; carro com textura (Cybertruck), com as imagens entrando por `<img>`; versão leve no celular; o mesmo arquivo em texto e em `.glb` dando a mesma malha no holograma; recusa de arquivo errado; nenhuma busca fora dos arquivos da página.
- Exportação (V20):
  - O `.glb` exportado comparado com a página em 15 câmeras. Validador oficial do glTF (Khronos): nenhum erro; ficam 22 avisos de tangente, que não afetam a leitura.
  - Aberto no Blender 5.2: hierarquia por camada, texturas, câmeras e um render de conferência igual à foto da página. `.blend`, `.fbx` e `.usdz` reabertos com a mesma contagem de triângulos.
  - Os 12 movimentos conferidos contra os colisores, com 20 cm de folga, e vistos em folha de contato.
  - As 32 fotos em 4:5 e em 16:9, os mapas de profundidade, as maquetes e as fotos sem a placa de crédito, vistas em folha de contato.
  - O painel Exportar de ponta a ponta, com um salvamento de mentira: mapa, três pacotes, dois modelos, fotos em 4:5 e 16:9, recusa do arquivo, chave da placa de crédito, movimento pronto e volta ao painel. No celular o botão não aparece.
- Kit de cena (V20):
  - O piso calculado pelo `gox-mapa.js` contra o da página em 4 000 pontos: igual em 3 999. O que difere cai exatamente na borda de um degrau.
  - A página de exemplo entra pela porta, sobe ao 2º pavimento e diz o nome dos ambientes.
  - Uma página de teste usa só os arquivos publicados (`kit/` e `modelos/`, em `.gltf.json`), como outro artifact usaria: monta a loja com as 109 texturas, põe dois carros nas vagas, aplica as câmeras, esconde a placa de crédito e leva a loja até o carro.
- Regressão da versão 20: os 24 roteiros das versões anteriores rodaram de novo, sem falha e sem erro de página (m0, v4b, r9, r6, r13, t1, a2, b1, e3, l1, m1, c1, h2, w9, l6, ls1, t3, r14, e2, b2, r9db, v4bdb, x15 e t1 no celular). Em a2 ficaram duas diferenças de menos de um pixel. Os quatro últimos já rodaram sobre o arquivo da versão 21.
- Ângulos de foto (V21):
  - Painel: abrir pela tecla 8, pela doca e pelo chip do voo; guardar com nome; voltar ao ângulo com a mesma lente; lente pelas teclas e pela predefinição de 50 mm; tecla G; atualizar pelo nome; telhado e noite que voltam com o ângulo; ângulos prontos; câmeras exportadas em `.json` e em `.glb`; foto 4:5 do ângulo (2160 × 2700); todos os ângulos num `.zip`; apagar em dois cliques; ficar só no navegador quando o banco recusa a gravação; Esc no campo do nome.
  - Referência por imagem, com uma foto do próprio modelo tirada de uma câmera conhecida. O alinhamento por pontos recupera a câmera partindo de 2,5 m e de 14 m do lugar certo, com erro de milímetros; com 4 pares, de 1 cm; com a lente mantida e 3 pares, de 2 cm. Os cliques de verdade marcam os pares e alinham. Com pontos só da fachada, a página avisa que a lente fica incerta. A foto tirada no quadro bate com a referência (diferença média de 2,3 em 255, por canal). Colar, arrastar, arquivo que não é imagem, sair do voo, celular em pé e deitado.
  - Câmera por assunto: as 10 944 combinações de assunto, lado, altura, distância e lente. Todas dão câmera válida; nenhuma nasce dentro de parede, vidro, móvel ou carro; o centro do assunto fica no quadro; carro e prédio cabem inteiros quando não há aviso; por dentro, nada fica entre a câmera e o assunto; do alto, nenhuma parede do pavimento esconde o assunto. Vinte e sete enquadramentos vistos em folha de contato.
  - Leitura pelo Claude, com uma resposta de mentira no lugar do Claude: o pedido leva a imagem e a lista de assuntos; a resposta preenche os campos e leva a câmera; valores fora da lista são ignorados; limite de uso, parar no meio e falta de autorização viram aviso; sem a capacidade, ou sem envio de imagem, o botão não aparece.
  - A doca com o oitavo botão em 20 larguras de tela, na órbita e no voo.
- Regressão da versão 21: m0, x13, ls1, x10, c1, l1, r6 e h2 rodaram sem falha e sem erro na página.
- Showroom de sete carros (V22):
  - Fotos de conferência com os carros gravados no banco: de cima, duas oblíquas, a vista do botão Showroom, as câmeras prontas e quatro quadros do movimento até o bar. Os carros cabem, sem encostar uns nos outros nem nas paredes.
  - Cada carro com arquivo foi fotografado sozinho, visto de +X: só o Tesla Model 3 estava ao contrário. Depois do giro no arquivo, a frente aparece certa.
  - A tecla E abre a vaga mais perto (s2 diante dele; s7 logo depois da porta). O menu da vaga em s7, s1, s3 e s5 acha lugar para a câmera e para o painel.
  - Movimentação de RPG até o bar, contornando o carro em destaque; exportação com 24 vagas; câmera por assunto com os nove carros.
- Faces sobrepostas: a varredura do modelo inteiro achou 279 pares de faces no mesmo plano à vista; depois da correção, nenhum com a mesma orientação no estado padrão da página. A vista do relato foi refeita sem as manchas na base do contêiner.
- Câmera por assunto, "Showroom por fora · de frente": a câmera ia parar atrás da loja (e depois dentro dela), porque paredes finas e vidro não contavam como obstáculo. Agora ela fica entre os dois prédios e avisa que o showroom não cabe inteiro desse lado.
- Regressão das versões 22 e 23, rodada na 23: a21, a22, a24, l1, r0, x13, t1, d21, r7, ls1, m0, c1, h2, r6 e e3 sem falha e sem erro na página. x10 parou por tempo esgotado numa foto, com a máquina carregada (três navegadores de teste ao mesmo tempo), e foi refeito na versão 24. x11 acusou falhas de expectativa antiga (esperava os carros das vagas da versão 20); passou a tirar o esperado do banco de teste e dos próprios arquivos e foi refeito na versão 24, junto com a23 e x15.
- Carros do Altera Garage (V24):
  - Antes de entrar, cada arquivo foi lido por dentro: licença, autor, materiais, medidas e para que lado aponta a frente. Os oito com CC BY 4.0 entraram; os quatro com CC BY-NC-SA ficaram de fora.
  - Cada carro foi fotografado sozinho, de três lados, na versão completa e na leve. Na versão completa, o Série 3 saía amassado: para caber no orçamento de triângulos, a carroceria ficava com 1,9 mil. Foi refeito com a redução que passa por cima das costuras de cor (`permissive`), e o mesmo ajuste melhorou o Range Rover 2018 e o Taycan. Erro da redução na versão completa: Série 3 de 53,9 para 4,9 mm; Range Rover 2018 de 8,9 para 4,0 mm; Taycan de 16,3 para 3,0 mm.
  - `v24`: sem banco (quem abre sem login) e com banco, o Taycan na vaga 1 e a vaga 4 vazia, sem silhueta e sem obstáculo; os oito carros novos na lista das vagas, com modelo 3D e crédito CC BY 4.0; 20 carros com modelo 3D; nos Ângulos, os oito carros que estão na cena. Com banco, cada carro novo entrou na vaga 1 pela troca em `recepcao/expo` e carregou na página (de 36,6 mil a 38,7 mil triângulos), com foto; depois a vaga voltou ao Taycan e a biblioteca mostrou 64 carros. Sem erro de página.
  - `x15`: biblioteca com 64 carros (12 elétricos, 5 híbridos, 47 a combustão); seletor do carro da pista com 20 carros e a opção sem carro; painel da vaga com carro e crédito; sem erro de página.
  - `x11` (modelos publicados em texto, versão leve no celular, holograma, arquivos ruins recusados): sem falha. O esperado passou a sair do banco de teste e dos próprios arquivos.
  - `x10` (movimentos de câmera, vídeo e prompt): sem falha, com a máquina livre.
  - `a23` (Ângulos por assunto): com o Taycan na vaga 1, os carros das vagas 1, 5 e 6 só cabem inteiros do alto. O roteiro passou a aceitar isso no showroom (pelo menos dois lados do alto) e continua exigindo um lado do olho na loja. Sem falha e sem erro de página.
  - Kit da V24 gerado do estado do banco: oito colisores de carro no mapa (o Taycan entrou), 25 vagas, 59 câmeras, créditos dos carros das vagas; sem erro de página.
- Personagem de verdade (V25):
  - `v25`: o arquivo chega com uma busca só, sem endereço `data:` nem `blob:`. São 2 malhas com pele, 81 ossos e os materiais marcando o estêncil; 1,81 m de altura. A 2,4 m/s, o peso é 99% do trote; a 4,8 m/s, 38% da corrida e 62% da disparada; os pesos somam 1. Ao parar, volta à pose parada em 1 s. O pé de apoio anda no máximo 6,6 cm por apoio no trote e 2,3 cm na corrida. Nessa medida, as capturas originais, com a raiz andando, dão de 4 a 8 cm: é o pé rolando do calcanhar para a ponta. Em 1ª pessoa o corpo some; no RPG o corpo e a silhueta aparecem, presos aos mesmos ossos; na órbita o personagem some. O mesmo arquivo abre pelo `gox-mapa.js` do kit, com as cinco animações. Sem o arquivo, volta o boneco simples, com a silhueta, sem erro.
  - Borrão de movimento (`v25`, `mb` e `mbv`), no mesmo quadro com e sem o borrão: de lado trotando, 6 instantes; de lado correndo, 11; de costas correndo, 5; do alto (RPG) correndo, 4; parado, nenhum (desenho direto); em 1ª pessoa, nenhum; com movimento reduzido, nenhum, e parado o personagem não pede quadros. Custo enquanto ele se move, em 3ª pessoa e no RPG: de 95 a 149 chamadas de desenho e de 88 a 182 mil triângulos a mais (a profundidade da cena na região do corpo e cada instante do corpo em duas passadas); parado, nada. Conferência (`mbv`): a pose parada desenhada direto e pelo caminho do borrão bate sem nada na frente, com vidro na frente e com uma marcação por cima; só a borda do corpo muda (de 1 a 12 pixels com diferença acima de 60 numa tela de 1280 × 760). Fotos com e sem o borrão: de lado trotando e correndo, de costas e do alto.
  - Fotos na página: entrada de costas e de frente, andando, correndo, showroom de costas e de frente, recepção na câmera de RPG e 2º pavimento.
  - Regressão da versão 25 com o corpo novo, antes do borrão: r0, r6, r8, r13, r14, t1, t3, ls1, w7, r5, r9 (40 viagens ao acaso), w12, e1, d21, c1 e h1 sem falha e sem erro de página. Com o borrão por média, no fim: v25, mbv, x10, r0, r6, r13, t3, ls1, e1 e w7 sem falha e sem erro de página. `x11`, `v24` e `a23` dependem dos arquivos dos carros (`modelos/`), que não estavam na pasta de trabalho restaurada em 05/11: falharam só nos itens dos carros (vagas vazias). Na página publicada os arquivos estão lá.
- Versão 26:
  - Apresentação: `pz1` fotografa as paradas em seis tamanhos de tela (mesa, notebook pequeno, televisão, tablet em pé, celular em pé e deitado), com a legenda e as filas medidas; `pz2` cobre Apresentar sozinho (passa de lugar no tempo certo), arrastar (pausa e mostra Recentrar), roda, tecla C, clique simples (não tira do roteiro), setas, Home, End, P, I, as partes e os lugares pelos botões, as configurações do espaço de eventos pela legenda, Esc, troca com o Comercial (teclas 4 e 5) e o botão Sair; `pz3` tira quadros no meio de três voos (planta do 1º para a do 2º pavimento, recepção para o espaço de eventos, Comercial para o showroom) para conferir o arco e a troca de camadas; `pz4` confere a legenda que não cabe e os detalhes abertos.
  - Carros em alta definição (`hd26`): as vagas com o banco igual ao real, na mesa e no celular, com a versão leve e depois a de perto, triângulos, tempos de carga e fotos de cada carro de três lados, comparadas com o modelo anterior.
  - Regressão da versão 26: pz1 (celular), pz2, b1, b2, e3, t1, t3, r0, r6, r13, ls1, x10, v25, mbv, e1, w7, w12, l2, a1 (roteiro Comercial), hd26 (mesa e celular) e dock26 (a doca do celular com o botão Comercial, de 320 a 430 px em pé e deitado) sem falha e sem erro de página. Três roteiros mudaram: o `mbv` desliga o carro da pista, porque o Corvette em alta definição parava atrás do corpo e aumentava a diferença de borda; o `b1` troca de roteiro pela tecla 5, porque a Apresentação não tem mais o seletor; `b2` e `e3` acham as paradas pelo id e leem a legenda nova. O `w10` ficou de fora: procura uma opção de menu que não existe mais ("Carros disponíveis") e depois entra na reunião, que está desligada. No Exportar, a loja completa com os carros em alta definição sai com 39,7 MB.

Não foi testado em aparelho real: a resolução nova no celular, os carros de perto com GPU, a Apresentação numa televisão e com passador de slides, exportação em H.264 e o aviso de download no Chrome, taxa de quadros com GPU, captura do mouse e tela cheia dentro do app do Claude, toque e pinça da movimentação de RPG num celular de verdade, e a gravação no banco feita pela própria página (as leituras e as cargas de carros foram conferidas pelo banco). Da versão 20, também não foi testado em aparelho real: a taxa de quadros com os carros de verdade, o aviso de download dos pacotes do botão Exportar e o uso do kit por outro artifact. No Chrome do Eduardo a versão 20 abriu sem erro, mas a aba estava em segundo plano e a cena não foi desenhada: os carros e a exportação não foram vistos na página publicada. Da versão 21: a leitura da referência pelo Claude só foi testada com uma resposta de mentira (na página publicada, a autorização é de quem vê); o toque na marcação dos pontos e a barra da referência num celular de verdade também não. A página publicada também não foi aberta num navegador de verdade: os testes rodam num Chromium sem tela, com o banco simulado. Da versão 25: o personagem não foi visto com GPU nem em celular de verdade.

## Histórico de versões
| Versão | Data | O que entrou |
|---|---|---|
| 1 a 3 | 01/10/2026 | Modelo da loja a partir da planta e dos renders; releitura da planta em alta resolução; colisão, pisos e escada |
| 4 | 01/10/2026 | Texturas, luz e otimização |
| 5 | 01/10/2026 | Voo livre e personagem; interiores do 1º piso, do showroom e da sala do CIO |
| 6 | 01/10/2026 | Salas de ADM, Marketing e centro do 2º pavimento |
| 7 | 01/10/2026 | Lua e noite mais clara; pontos de decisão do showroom e do fundo da recepção; dois sanitários |
| 8 | 02/10/2026 | Recepção, Comercial, sala de reunião em holograma, elevador com porta no Marketing, crédito do Videomaker do Futuro, pinos por lugar |
| 9 | 02/10/2026 | Menus de decisão em holograma; pontos de decisão do elevador com ficha de orçamento; chave de interações na órbita |
| 10 | 02/10/2026 | Modo cinema |
| 11 | 02/10/2026 | Biblioteca de carros com os 43 modelos; vagas de exposição; carro amarelo retirado |
| 12 | 02/10/2026 | Câmera da vaga mostra o carro inteiro |
| 13 | 02/10/2026 | Carros da biblioteca no holograma da sala de reunião, com entrada para o arquivo 3D de cada carro; letreiro das fachadas em LED 3D |
| 14 | 02/10/2026 | Aba Apresentação: cartões projetados em 3D, marcação animada do lugar, lugar inteiro no quadro; o showroom abre a cobertura |
| 15 | 02/10/2026 | Espaço de eventos sobre o showroom; aba Comercial com o roteiro de venda |
| 16 | 02/10/2026 | Espaço de eventos com cinco configurações, uma por tipo de evento |
| 17 | 03/10/2026 | Visita a pé: versão guiada e gamificada do roteiro Comercial (feita e testada em 02/10, publicada em 03/10) |
| 18 | 03/10/2026 | Ponta sul do nível de eventos: ícone vazado no lugar do logotipo |
| 19 | 05/10/2026 | Movimentação de RPG: câmera do alto, clique para andar, caminho que desvia dos obstáculos, corte das camadas e silhueta do personagem. Layout compacto no celular deitado e cabeçalho do celular sem sobreposição (feita e testada em 03/10, publicada em 05/10) |
| 20 | 06/10/2026 | Carros de verdade nas seis vagas de exposição e na pista: 15 modelos recebidos em arquivo com licença, com o crédito do autor. Botão Exportar: modelo `.glb` por camadas, mapa de game, câmeras, movimentos e fotos. Kit de cena publicado junto da página, para outros projetos. Placa de crédito numa camada própria da exportação |
| 21 | 06/10/2026 | Painel Ângulos: guardar a câmera de uma foto e voltar a ela, lente no voo livre, foto de todos os ângulos num `.zip`. Câmera por referência: imagem por cima da cena, alinhamento por pontos, leitura da imagem pelo Claude e câmera por assunto e plano |
| 22 | 20/10/2026 | Showroom para sete carros (três de cada lado do bar e um em destaque), com Range Rover, Taycan, BMW, Tesla, Cybertruck, Cayenne e Corvette. Letreiros OUT! e setas de LED retirados. Defender 90, Defender 110 e 911 Turbo (930) fora do projeto. Tesla Model 3 com a frente certa. Faces sobrepostas corrigidas: o contêiner amarelo que piscava e mais 15 pontos |
| 23 | 20/10/2026 | Nenhum carro genérico: vaga sem arquivo 3D fica vazia, estacionamento sem carros, carro de corrida da parede retirado, Tesla Roadster no palco do lançamento, carros de verdade também para quem abre sem login. Ângulos: câmera de prédio por fora não fica mais atrás de outro prédio |
| 24 | 20/10/2026 | Oito carros da biblioteca do Altera Garage (CC BY 4.0) entram com modelo 3D: Range Rover Sport 2018, Taycan, 718 Spyder RS, Macan 2020, R8 V10 GT RWD 2023, R8, Série 3 2023 e M2 (G87) ADRO. O Taycan vai para a vaga 1 do showroom. A biblioteca passa a 64 carros, 20 com modelo 3D |
| 25 | 05/11/2026 | Personagem de verdade: o Business_Male_06 do Microsoft Rocketbox (MIT), sem logo, com captura de movimento para ficar parado, andar, trotar, correr e disparar, misturadas pela velocidade. O pé de apoio não escorrega. A silhueta do RPG passa a ser a do corpo novo. Borrão de movimento suave no corpo (meio quadro, 1/120 s). O totem de crédito da entrada sai da loja |
| 26 | 05/11/2026 | Apresentação da maquete: a loja na tela inteira, seis partes com os lugares de cada uma, planta de cada pavimento, sem a parada "O que falta decidir", câmera em voo, maquete que gira com o dedo, Apresentar sozinho, legenda com Detalhes, cores da GOX. Carros em alta definição: os 20 carros saem do arquivo original (texturas, materiais e interior), com versão de perto e leve. Sala de reunião desligada por inteiro (volta com `SALA_REU`). Resolução do celular nos dois sentidos e quadro mais nítido com a cena parada |

## Premissas (sem cota nos arquivos)
1º piso, showroom, altura da torre (≈ 12,5 m), altura do forro central e implantação do terreno vêm dos renders. Faltam para fechar: planta do 1º piso, planta do showroom, cortes A e B e elevações.

## Em aberto
- Personagem (versão 25): a velocidade de andar da página (2,4 m/s) é um trote no corpo de verdade. Se o Eduardo quiser andar de verdade, passar para perto de 1,5 m/s; os tempos da visita a pé e do RPG mudam junto.
- Pessoas da cena (recepcionista, vendedor, quem está na reunião): continuam de formas simples. Dá para trocar pelos corpos do Rocketbox, com animações de sentar, falar e gesticular.
- Movimentação de RPG: validar a distância e o ângulo da câmera ao entrar e o destino do clique num telhado (hoje, o 1º piso). Não foi testada em aparelho real: fluidez com GPU, toque e pinça.
- Apresentação (V26): validar com o Eduardo as seis partes, a ordem dos lugares e o tempo de cada lugar no Apresentar (de 6,5 a 11 s). As plantas são vistas pelos fundos, para a torre não cobrir nada.
- Sala de reunião: a experiência inteira (sentar à mesa, apresentação em holograma e carros no holograma) está desligada desde a V26. Volta quando o Eduardo pedir.
- Celular (V26): conferir num aparelho de verdade a nitidez nova e a fluidez da Apresentação; os carros entram só na versão leve.
- Ícone da ponta sul: está inteiro; na recepção ele é cortado pelo quadro. Trocar se o Eduardo preferir cortado.
- Visita a pé: validar os dois trechos longos (até o espaço de eventos e até o 2º pavimento) e a ordem das paradas. Não foi testada em aparelho real: fluidez com GPU e o direcional no toque.
- Espaço de eventos: altura, estrutura, acesso, lotação e saídas. Hoje é proposta. Os números das configurações são contagem do arranjo. O lançamento de carro pede elevador de carros ou içamento.
- Outros tipos de evento, se a GOX quiser (por exemplo, gravação de conteúdo ou reunião de diretoria).
- Aba Comercial: validar as frases com a GOX e decidir se algum número entra nos cartões (hoje, nenhum).
- A equipe poder editar os textos do roteiro comercial pela própria página (hoje estão no código).
- Arquivos 3D dos 43 carros da primeira carga e o site de origem das imagens. O caminho de publicação está pronto e descrito na nota do código.
- Carros das vagas e da pista: a escolha inicial é minha. Validar com o Eduardo; troca-se pela página, no menu da vaga ou na biblioteca.
- Sete arquivos de carro com licença não comercial ficaram de fora: Porsche 911 da Outlaw Games, BMW M3 GTR E46 e Ferrari 550 Barchetta (05/10), e, do Altera Garage (20/10), 718 Boxster T 2019, Cayenne Turbo GT 2022, Jeep Grand Commander 2021 e Ferrari Purosangue 2023. Entram se vier autorização do autor ou outra versão com licença comercial.
- Corvette (C7) e Range Rover Sport, os dois modelos menos fiéis até a V25, saem do arquivo original desde a V26, como os outros.
- Ponte com o Altera Garage: a troca da loja simplificada dele pelo kit é feita no chat dele, com a nota `gox-loja-3d-kit-de-cena`. Falta fazer.
- Kit de cena: é uma cópia tirada na versão 20, com as escolhas daquele dia (elevador só por dentro, portões do showroom pelas pontas, eventos em coquetel). Regenerar quando a loja mudar.
- Exportar: não aparece em tela estreita (celular). Os movimentos prontos são todos de dia.
- Ângulos: a leitura da referência pelo Claude não foi testada na página publicada. Falta o Eduardo usar e dizer se a sugestão ajuda.
- Ângulos: os carros das vagas ficam em lugares apertados; do olho, com a lente normal, poucos lados cabem sem abrir a lente. Vale conferir os enquadramentos por assunto e dizer o que ajustar.
- Ângulos: a lista não tem miniaturas, e não dá para renomear nem ordenar (apaga-se e salva-se de novo, ou salva-se com o mesmo nome para atualizar).
- Quais carros estão de fato disponíveis.
- Site e números oficiais de WhatsApp para `recepcao/config`.
- Taxa a mostrar na simulação: a proposta de referência dá 2,36% ao mês; a página `goxfranquias.framer.website` fala em "até 3,7% ao mês". Confirmar com a GOX.
- Pontos de decisão: o banco tem hoje portas do showroom pelas pontas e elevador só por dentro; faltam o equipamento do elevador e o espaço atrás da recepção. Sobre a entrada pela rua, a recomendação continua sendo a opção `fachada` (uma porta de vidro comum no fim do corredor).
- Confirmar o painel com a marca atrás do balcão da recepção.
- Texto do contêiner amarelo da cobertura (no render antigo, "TH LOC"). Está sem texto.
- Showroom (versão 22): com os sete carros de frente para o vidro, a saída pelas pontas (opção gravada nas portas) não funciona. Decidir se a frente abre (portas de correr ou portão seccional) ou se os carros só saem com manobra.
- Cayenne: falta o arquivo 3D com licença de uso comercial (o do Altera Garage, Turbo GT 2022, é CC BY-NC-SA). Até lá, a vaga 4 do showroom fica vazia.
- Origem de quatro arquivos: R8 V10 GT RWD, 718 Spyder RS, M2 ADRO e Ferrari SF90 XX Stradale têm nomes internos de modelo tirado de jogo de corrida. A licença CC BY é a declarada no Sketchfab. Confirmar antes de usar em peça paga.
- Com os carros novos, há BMW e Range Rover mais recentes que os do showroom (Série 3 2023 e M2; Range Rover Sport 2018). Trocar pelo menu da vaga, se o Eduardo quiser.
- Estacionamento vazio desde a versão 23 (nenhum carro genérico). Se o Eduardo quiser carros ali, só modelos de verdade, de preferência na versão leve (pesa na página).
- Na pista e na vaga 6 está o mesmo carro (Corvette Stingray C7). Trocar um dos dois, se o Eduardo quiser.
- Imagens da Reunião, da Sala 02 e da Sala 03.
- Cartão do nome do ambiente em holograma.
- Existe uma cópia do artifact criada por engano em 02/10/2026 (`claude.ai/artifact/BABc3GwHM1MJg84VkNBJs7`, sem banco). Pode ser apagada.
- Existem dois modelos 3D da loja: este e o "GoX Loja Externa 3D" (terreno real, ruas, posto; ver `gox-modelo-3d-loja`). Decidir se viram um só. O terreno deste modelo é genérico.
