---
tags: [imobiliario, cliente/gox, projeto, ficha]
criado: 2026-10-01
atualizado: 2026-10-07
fonte: claude-project-vmf
tipo: projeto-imobiliario
status: em-andamento
---

# GoX — loja Raja Gabáglia · ficha do projeto

Estado consolidado do primeiro caso do [[nucleo-imobiliario]]: a loja física da GoX, em dois modelos 3D e um conjunto de prompts de vídeo. Esta ficha junta o que está nas notas dos dois chats de produção e diz onde eles divergem. Fotografia de 01/10/2026, por volta das 22h50; os dois chats ainda estavam trabalhando. O que diz respeito à página do terreno foi atualizado em 02/10/2026, por volta de 04h50, com a versão 12 dela no ar. Na coluna da outra página, só a versão no ar, a nota e o código foram atualizados, pela nota do chat dono lida em 02/10 às 04h50; o resto dessa coluna continua como estava às 22h50 de 01/10 e precisa ser revisto pelo núcleo. Em 06/10/2026, por volta de 21h, o chat IMOBILIARIO - VFX atualizou de novo o que é da página do terreno, com a versão 17 no ar: carros reais, modo Fotos e mapa para jogo.

## Identificação

| | |
|---|---|
| Cliente | GoX (TH Loc Franquias), franquia de carro de luxo por assinatura |
| Imóvel | Loja de dois pavimentos em arquitetura de contêiner, com torre, showrooms, pista em anel, eletroposto e Chopum |
| Local | Lote em cunha de 2.500 m², na esquina da R. Musas com a Av. Raja Gabáglia |
| Quem decide | Eduardo |
| Crédito | Projeto criado por Videomaker do Futuro |
| Marca | GoX em todo o modelo, mesmo onde os renders originais mostram TH |

## As duas páginas

| | GOX Loja 3D | GoX Loja Externa 3D |
|---|---|---|
| Link | https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP | https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg |
| Chat dono | Projeto 3D loja Gox | IMOBILIARIO - VFX |
| Nota | [[gox-loja-modelo-3d]] · código e continuidade: nota `gox-loja-3d-codigo-e-continuidade`, no projeto | [[gox-modelo-3d-loja]] · como é feita e como retomar: [[gox-loja-externa-3d-como-foi-feito]] · carros: [[gox-loja-externa-3d-carros]] · fotos: [[gox-loja-externa-3d-fotos]] · mapa para jogo: [[gox-loja-externa-3d-mapa-de-jogo]] · kit para o menu game car: [[altera-garage-terreno-gox]] · estudo de vídeo com os guias do terreno: [[imobiliario-estudo-vfx-unificado]] |
| Foco | A loja por dentro | A loja no terreno |
| Última versão no ar | Versão 13 (02/10), pela nota do chat dono: recepção, Comercial e sala de reunião interativas, menus em holograma, modo cinema, biblioteca de 43 carros (também no holograma da reunião), câmera da vaga de exposição, letreiro das fachadas em LED 3D | Versão 17 (06/10, 20h04): modo Fotos, com 17 pontos no terreno, 25 cenas da biblioteca de referências, imagem e prompt. Antes dela, as versões 13 a 16 (03 e 06/10) puseram os carros reais; a 12 (02/10) tinha a entrega com o assinante, o drift e a correção das faces que tremiam |
| Interiores | 37 imagens aplicadas: 1º piso, showroom, Sala do CIO, ADM 1, Marketing, centro do 2º pavimento | Pelos 25 renders, com térreo provisório |
| Andar pelo prédio | Órbita, voo livre e personagem em 1ª e 3ª pessoa | Órbita, vistas prontas e câmera que segue qualquer carro, por trás ou da cabine |
| Pontos de decisão | Portas do showroom, fundo da recepção | Não tem |
| Carros | Biblioteca de 43 carros, pela nota do chat dono (02/10) | 19 carros reais parados, de arquivos de terceiros mandados pelo Eduardo, cada um com a licença do autor; mais o 911 da entrega e o da pista. Vista Carros, que passa por todos |
| Imagens para o gerador | Não tem, pela nota de 02/10 | Modo Fotos: o carro e o personagem postos num dos 17 pontos do terreno, com pose e ângulo da biblioteca de referências. Sai a imagem enquadrada e o prompt |
| Terreno | Genérico | Lote real, ruas, alças, viaduto, casas, três acessos, rotatória e canteiro central entre o posto e a loja |
| Trânsito | Só o carro da pista | 20 rotas, 147 carros; cinco trajetos prontos (dois de cliente, recarga, entrega e pista); quem entra na rotatória dá a preferência; carro da pista normal ou em drift, com fumaça |
| Noite | — | Lua, estrelas, Via Láctea, aurora, estrelas cadentes, postes, faróis |
| Montagem animada, maquete e depth map | Não tem | Tem. Montagem de 11,5 s na ordem pedida pelo Eduardo |
| GLB para Blender e para jogo | Não tem | Três arquivos da versão 17, de 06/10: `gox-mapa.glb` (62 mil triângulos), o mesmo com os 19 carros e a casca de colisão. Em metros, com as portas da loja soltas e o entorno separado. Validados e abertos no Blender; em nenhum jogo ainda |
| Código-fonte no Obsidian | Pasta `gox-loja-3d-codigo`, no cofre VIDEOMAKER DO FUTURO | Pasta `gox-loja-externa-3d-codigo`, nos dois cofres, com página, partes, montador, testes e capturas: [[gox-loja-externa-3d-codigo]] |
| Nota atualizada até | Versão 13 | Versão 17 |

A página do terreno usa a loja da versão 4 da outra página. Tudo o que entrou na loja depois disso (versões 5 a 13) não está nela.

## Onde os dois modelos divergem

| Item | GOX Loja 3D | GoX Loja Externa 3D |
|---|---|---|
| Pista em anel | Raio interno 10,86 m, faixa 2,60 m: 26,9 m de diâmetro externo | Raio interno 10,74 m, faixa 2,60 m: 26,7 m de diâmetro externo. Funciona como rotatória |
| Altura da torre | Cerca de 12,5 m | Cerca de 12,6 m |
| Showroom | Um prédio de 8,10 × 22,30 m ao lado da loja | Dois: 27,8 × 5,5 m no fundo e 15,5 × 5,2 m na avenida |
| Atendimento 01 e 02 | ADM 1 e ADM 2, pelas imagens | Móveis genéricos; os nomes ADM 1 e ADM 2 já aparecem |
| Sanitários do 1º piso | Dois, feminino e masculino | Um, com parede amarela |
| Atrás da recepção | Espaço de 2,95 × 3,85 m, ponto de decisão: sala de espera aberta (padrão) ou copa | Sala de espera aberta, com sofá e vidro para os fundos (versão 12). Sem a opção de copa |
| Porta lateral | z de 5,60 a 6,80 m da planta | De correr, z de 5,20 a 6,40 m da planta, no eixo do corredor da recepção |
| Faces no mesmo plano, que tremem na placa de vídeo | Sem registro de auditoria na nota do chat | Auditada e corrigida na versão 10 |

Comparação feita pelas notas dos dois chats. Nenhuma dessas medidas vem de planta: as alturas de torre e os showrooms são leituras de render e de vista aérea.

## Decisões já tomadas (01 e 02/10/2026)

**Implantação**
- Loja no centro da pista, com a pista em anel completo ao redor, centrada no prédio.
- A lateral com a torre e o contêiner em balanço fica virada para o posto.
- Duas fachadas longas, as duas com vidro, brise amarelo e letreiro. Uma para a avenida, outra para a R. Musas.
- Logo X nas quatro faces da torre.
- Dois showrooms: um do lado da avenida, outro no fundo.
- O posto é um eletroposto. O quiosque amarelo sob a cobertura é do posto. O Chopum é a metade esquerda da cobertura.
- Três acessos:
  - Saída única na esquina, por trás do posto. A segunda saída da ponta não existe (02/10).
  - Entrada (posto + loja) pela alça, com portão largo e mais para cima, sem curva fechada (02/10).
  - Entrada da loja pela R. Musas.
- Divisão entre o posto e a loja, com marcação, calçada ou arborização (02/10). No modelo virou um canteiro central com travessia.
- A pista é rotatória de verdade: quem entra reage ao carro que já está nela (02/10).
- Quem recarrega deve dar a volta na loja e ver os showrooms antes de sair.
- **Entrega do carro ao assinante (02/10, 02h12 e 02h19):** o carro contratado sai do showroom do lado da avenida, passa ao lado do canteiro central, entra na rotatória e para embaixo do contêiner amarelo dos fundos da loja. O assinante espera na sala de espera, atrás da recepção; quando o carro para, ele sai, entra no carro e o carro vai embora.
- **Carro da pista com dois modos, normal e drift,** escolhidos por botão. O drift tem de ser realista e soltar fumaça (02/10, 02h35).

**Interiores**
- Gerência é a Sala do CIO. Atendimento 01 é a ADM 1. Sala 01 é o Marketing.
- Nomes gravados nas duas páginas: Marketing, Marketing Studio, Copa + Descompressão, Comercial, ADM 1, ADM 2.
- Marketing sem as setas de saída. Centro do 2º pavimento sem as setas do forro.
- Dois sanitários no 1º piso, com as portas em sequência: elevador, feminino, masculino.
- Atrás da recepção: sala de espera aberta ou copa. Virou ponto de decisão. Em 02/10, ao descrever a entrega do carro, o Eduardo tratou esse lugar como a sala de espera do assinante.
- Portas do showroom viraram ponto de decisão.
- Na sala de reunião não se agenda nada; ela serve para entender a franquia.
- No 2º pavimento, o hall do elevador deixa de existir e vira parte do Comercial; a porta do elevador fica dentro do Marketing (22h25, ainda não publicado).

**Vídeo**
- Sem terra na montagem: o terreno já aparece asfaltado.
- Na montagem, os carros e móveis do térreo entram antes do 2º piso. O impacto final é só para elementos de fora.

**Carros e imagens (03 e 06/10)**
- O 911 Carrera S que o Eduardo comprou entra no projeto (03/10). Os outros 18 carros que ele mandou também, "na renderização real deles", na qualidade máxima (06/10, 12h11).
- Ferramenta para gerar imagens com o terreno da GoX de cenário: vários pontos no mapa onde o carro fica, em ângulos diferentes, usando as poses e os carros da biblioteca de referências (06/10, 15h37).
- O projeto completo em GLB, para importar como mapa num jogo (06/10, 18h27). O jogo ainda não foi dito.

**Acabamento**
- O projeto é premium. O modo noite tem de estar nesse nível: lua grande, céu estrelado sem exagero, aurora discreta, estrelas cadentes, noite não tão escura, faróis fortes.
- Em 02/10 o Eduardo mandou duas capturas do computador dele com defeitos de desenho: risco tremendo no contêiner do telhado, borda do telhado do posto piscando e ponta do pilar acima do telhado. Foram corrigidos na versão 10 da página do terreno.

## Insumos

**Recebidos:** planta do 2º pavimento em PDF; vídeos "LOJA EXTERNA - CONSTRUINDO" e "take aéreo"; vídeo de drone da obra; renders de fachada dos dois lados; vista aérea; foto aérea anotada; croqui à mão; mapa de satélite com o lote marcado; render do posto; dois renders do eletroposto e foto aérea limpa do posto; ícone e logo; 37 imagens de interiores num chat e 25 no outro; duas capturas de tela do computador do Eduardo com defeitos de desenho (02/10); o 911 Carrera S em arquivo do Blender, comprado no 3DExport (03/10); 18 carros em GLB, de autores do Sketchfab (06/10).

**Faltam:**
- Planta do 1º piso e planta do showroom.
- Cortes A e B e elevações, para as alturas.
- Levantamento do lote, para as divisas exatas.
- Imagens da Reunião, da Sala 02 (Copa + Descompressão), da Sala 03 (Comercial) e da ADM 2.
- Frame inicial do prompt de vídeo v2.
- Foto ou risco da via nova "de frente do portão" de entrada do posto. Ela não aparece no satélite do Google.

## Em aberto

**Para decidir**
- [ ] Os dois modelos viram um só? Hoje um tem o interior e o personagem, o outro tem o terreno e o trânsito.
- [ ] Qual opção fica em cada ponto de decisão. Nenhuma escolha estava gravada.
- [ ] O painel com a marca atrás do balcão da recepção existe?
- [ ] Texto do contêiner amarelo da cobertura. No render antigo era "TH LOC"; está sem texto.
- [ ] "OUT!" continua no showroom e no 2º pavimento?
- [ ] O que funciona na metade do Chopum. No modelo ela está só coberta, com a faixa de saída passando por baixo.
- [ ] Onde se paga a recarga. Os renders do posto não mostram caixa nem cancela.
- [ ] Para que serve a sala atrás das portas de vidro do quiosque do posto.
- [ ] R. Musas: só entrada, como no croqui, ou entrada e saída.
- [ ] Posição do estacionamento. A palavra está riscada no croqui.
- [ ] Na entrega, entra o funcionário que traz o carro do showroom e entrega a chave? Hoje o carro chega sozinho.
- [ ] Alargar a pista de 2,60 m para cerca de 3,6 m? É o que o drift precisa para andar mais de lado: hoje não passa de 14°.
- [ ] Em qual jogo o mapa em GLB vai entrar. Conforme o jogo, o arquivo pode precisar de outro formato, de textura em todo material ou de nomes especiais na colisão.
- [ ] Primeiro teste de geração de imagem com o modo Fotos. Gasta créditos: só com o ok do Eduardo.
- [ ] Três dos carros são de licença não comercial (Ferrari 550 Barchetta, BMW M3 GTR e Porsche 911 Targa 4S). Ficam ou saem das peças de divulgação?
- [ ] Qual elevador e de qual fornecedor; projeto da estrutura da torre para orçamento.
- [ ] Frase de assinatura do Videomaker do Futuro para o crédito.
- [ ] Primeira das palavras pedidas para o modelo, que saiu como "milhão" na transcrição. As outras são posicionamento, estratégia, exclusividade, experiência.
- [ ] A loja do vídeo de drone de 29/09 (chapa preta, vidro fumê) é a mesma unidade dos renders de contêiner amarelo? Ver [[imobiliario-prompt-drone-loja-pronta]].

**Para fazer:** a fila está em [[imobiliario-demandas]].

**Teste em aparelho de verdade**
- O Eduardo abriu a página do terreno no computador dele em 02/10 e apontou defeitos de desenho. As correções saíram nas versões 10 e 11, e a cena do assinante na 12. Nada disso foi conferido por ele ainda: o navegador de teste não tem placa de vídeo e não mostra esse tipo de defeito.
- Versões 13 a 17 da página do terreno (carros reais e modo Fotos): nada foi conferido num aparelho com placa de vídeo nem na página de verdade. Faltam os quadros por segundo com os carros de perto, o tempo de uma imagem do modo Fotos e o pedido de confirmação do download.
- O GLB foi aberto no Blender em 06/10 (como módulo, sem tela) e passou no validador oficial. Não foi importado em nenhum jogo.
- Continuam sem teste: a página da loja em computador com placa de vídeo, as duas páginas em celular de verdade e os prompts de vídeo rodados no Seedance.

## Notas do projeto

- [[gox-loja-modelo-3d]] — leitura da planta, interiores, navegação, pontos de decisão.
- [[gox-modelo-3d-loja]] — lote, implantação, circulação, trânsito, entrega, medidas e áreas.
- [[gox-loja-externa-3d-como-foi-feito]] — como a página do terreno é feita, montada, testada e retomada por outro Claude ou outra IA.
- [[gox-loja-externa-3d-carros]] — os 19 carros reais: lista, autores, licenças, conversão.
- [[gox-loja-externa-3d-fotos]] — o modo Fotos: pontos, cenas, prompt, como funciona.
- [[gox-loja-externa-3d-mapa-de-jogo]] — o projeto em GLB para jogo: arquivos, grupos, portas, colisão.
- [[gox-loja-externa-do-chao-ao-ceu]] — decupagem dos takes e prompts v1 e v2.
- [[imobiliario-prompt-drone-loja-pronta]] — obra para loja pronta com o vídeo de drone.
- [[sala-pronta-moveis-surgindo]] — interiores com móveis surgindo.

## Relacionadas
- [[nucleo-imobiliario]]
- [[imobiliario-demandas]]
- [[imobiliario-checklist-novo-local]]
- [[_GoX]]
- [[gox-memoria]]
