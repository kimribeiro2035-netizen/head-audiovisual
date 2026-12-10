---
tags: [imobiliario, metodo, projeto-3d, gamificacao]
criado: 2026-10-01
atualizado: 2026-10-01
fonte: claude-project-vmf
---

# Método — da planta ao modelo 3D navegável

Como a loja GoX virou um modelo 3D em que se anda, se escolhe opção de projeto e se renomeia ambiente. Extraído do chat "Projeto 3D loja Gox" (01/10/2026, versões 1 a 7 da página "GOX Loja 3D"). Serve para qualquer prédio com planta cotada.

Volta para [[nucleo-imobiliario]]. O terreno e o entorno estão em [[imobiliario-metodo-terreno-e-entorno]].

## 1. Insumos que o modelo usou

| Insumo | Para que serviu |
|---|---|
| Planta "Segundo Pavimento" em PDF (ZWCAD, esc. 1:50) | Única fonte com cotas. Tudo o que é medido saiu dela |
| Vídeo da fachada (9 s) | Volumetria, torre, proporções |
| Render frontal, render antigo do outro lado, vista aérea | Fachadas, extensão dos brises, cobertura, volume do showroom |
| Ícone e logotipo em imagem | Torre, letreiros, cabeçalho |
| 37 imagens de interiores, mandadas por ambiente | Mobiliário, materiais e luz de cada sala |

Não vieram planta do 1º piso, planta do showroom, cortes nem elevações. Por isso o 1º piso, o showroom e as alturas são estimativas.

## 2. Leitura da planta

1. `pdfinfo` e `pdftotext -layout` para ver o que o PDF traz em texto.
2. `pdftoppm -r 700 -png`, com recortes por zona de no máximo 1500 px no lado maior. A leitura em 110 e 300 dpi deixou passar cinco erros (ver seção 12). Começar em 700.
3. Somar as cotas por eixo até fechar o total da prancha. Na loja, os três módulos somam a frente: 842 + 600 + 300 = 1742 cm. Conferir a conta: a cadeia de cotas anotada no código do primeiro modelo somava 1732, por faltar uma parede de 10 cm.
4. Tirar os níveis da própria prancha: 1108,73 − 1105,73 = 3,00 m de piso a piso.
5. Anotar a orientação da prancha em relação às fotos. Na loja, a vista aérea está girada 180° em relação à planta.
6. Listar as dúvidas da prancha e mostrar ao cliente: ambiente sem nome, porta sem folha, o que não tem cota.

A leitura completa das cotas da loja está em [[gox-loja-modelo-3d]].

## 3. Convenções do modelo

- Unidade: centímetros, no sistema da planta. x é a horizontal da prancha, z a vertical, y a altura.
- A raiz da cena tem escala 0,01, então câmera e luz trabalham em metros.
- Constantes de nível: `FL = 300` (piso do 2º pavimento), `CL = 590` (forro), `RT = 620` (topo da laje), `GH = FL − 25` (pé-direito livre do térreo), `TH = 1250` (torre, estimada).
- Escada calculada: `E = FL / 17` = 17,65 cm por espelho.

## 4. Stack e montagem do arquivo

- Three.js 0.160.0 em módulos, por importmap do jsdelivr. Módulos usados: `OrbitControls`, `mergeGeometries`.
- Modelo procedural em código. Nenhuma malha importada.
- Fontes em quatro partes (`p1_head.html`, `p2_scene_a.js`, `p3_scene_b.js`, `p4_app.js`) mais dois arquivos de textura. Um `build.py` junta tudo, embute ícone e logo em base64 e gera uma página única.
- Checagem de sintaxe com `node --check` a cada montagem.
- Página publicada com banco (`capabilities: {db: {}}`) a partir da versão 3.

## 5. Biblioteca de funções

| Função | O que faz |
|---|---|
| `B(x0,x1,y0,y1,z0,z1,mat,parent,o)` | Caixa por limites, com textura em escala real. É a base de tudo e já registra o colisor |
| `wallWin`, `glassWall` | Parede com janelas (peitoril 90, verga 240) e pano de vidro com montantes |
| `slab`, `guard`, `rail`, `tread` | Laje, guarda-corpo, corrimão, degrau |
| `grp(x,y,z,rot,parent,col)` | Grupo local para um móvel ou conjunto |
| Catálogo de móveis | `chair`, `sofa`, `tableRect`, `tableRound`, `armchair`, `beanbag`, `stool`, `pendant`, `plant`, `toilet`, `sink` |
| `container`, `louverScreen` | Contêiner e painel de brises (ripas em instâncias) |
| `car(x,z,rot,color,parent,suv,y)` | Carro por extrusão de três perfis: carroceria, vidros, teto |
| `variant`, `showVariant` | Grupo por opção de projeto (seção 9) |

Grupos do modelo: terreno, térreo, 2º pavimento, telhado, brises e letreiro, torre, contêineres. Chaves na interface: Telhado, Brises e letreiro, 2º pavimento, Nomes dos ambientes, Pontos de decisão, Carro na pista, Noite.

## 6. Materiais, texturas, marca e luz

- Texturas geradas em canvas, com mapa de relevo: chapa trapezoidal de contêiner, cobertura metálica, asfalto, concreto com juntas, grama, tábuas, carpete em placas de 50 cm, tela metálica, persiana, granito, madeira.
- Marca: máscara alfa extraída da imagem enviada (limiar, fechamento morfológico, desfoque, recorte) e aplicada em material emissivo. Onde o projeto original mostrava outra marca, entrou a do cliente.
- Dia: luz hemisférica mais sol direcional de fim de tarde, sombra suave, céu pintado usado como fundo e como ambiente dos reflexos.
- Noite: céu com estrelas, lua grande, luz vindo da lua, letreiros e LEDs mais fortes.
- Uma luz pontual por zona interna, não uma por luminária.

## 7. Interiores a partir das imagens

1. Pedir as imagens por ambiente, com o nome do ambiente em cada lote.
2. Montar uma folha de contato de cada lote.
3. Posicionar peças paramétricas por coordenada, usando os eixos da planta.
4. Capturar o modelo em 1ª pessoa no mesmo ângulo do render e comparar lado a lado. Corrigir.
5. Onde não há planta (1º piso, showroom), posicionar pelos eixos do pavimento de cima e avisar que é estimado.

## 8. Gamificação: três formas de andar

| Modo | Tecla | Como funciona |
|---|---|---|
| Órbita | 1 | Arrastar gira, roda aproxima, vistas prontas |
| Voo livre | 2 | W A S D seguem o olhar, Espaço e Q sobem e descem, Shift acelera, roda muda a velocidade (2 a 30 m/s) |
| Personagem | 3 | Anda a 2,4 m/s e corre a 4,8. 3ª pessoa sobre o ombro; V troca para 1ª pessoa. E interage, R volta à entrada |

Como foi construído:

- **Colisão:** toda caixa criada por `B()` vira colisor (sólido, vidro, moldura, móvel, carro). O personagem é um círculo de 22 cm de raio que desliza pelas caixas.
- **Escada:** cada degrau é uma caixa. Tudo até 40 cm acima do pé conta como degrau, então o personagem sobe sozinho.
- **Elevador:** zona junto à porta. E troca de pavimento com corte rápido em preto.
- **Câmera:** um raio impede que ela atravesse parede, vidro ou carro.
- **Minimapa:** desenhado a partir dos próprios colisores, na faixa de 45 a 130 cm acima do piso. Refaz quando uma opção de projeto muda.
- **Atalhos "Ir para":** Entrada, Recepção, 2º pavimento, Sala do CIO, Showroom, Pista.
- **Celular:** direcional na tela, arrastar olha, campo de visão maior em tela em pé.
- **Mouse:** o clique captura o mouse. Se o navegador recusar, vale arrastar para olhar.

## 9. Variações de projeto: pontos de decisão

É a forma de mostrar ao cliente o que ainda depende de uma escolha, dentro do próprio modelo.

- Cada ponto tem um marcador amarelo clicável e um totem na cena. No modo personagem, E perto do totem abre o cartão.
- Cada opção é um grupo de geometria próprio, com os seus colisores. Escolher uma opção mostra aquele grupo e desliga os colisores das outras, então o personagem passa onde a opção abre e bate onde ela fecha.
- A escolha e uma observação ficam gravadas no banco da página, coleção `decisoes`, um documento por ponto, com `opcao` e `nota`. Sem documento, o ponto está em aberto.
- O cartão tem "Deixar em aberto" e campo de observação para a equipe.

Pontos que existem na loja:

| Ponto | Opções | Padrão |
|---|---|---|
| `showroom-portas` | Vidro fixo · portas de correr de vidro · portão seccional de vidro · portão de enrolar nas duas pontas | Vidro fixo |
| `recepcao-fundo` | Sala de espera aberta · copa fechada | Sala de espera |

As medidas das opções são propostas do modelo, não do projeto de arquitetura.

**Ambientes renomeáveis:** clicar no nome do ambiente, "Renomear ambiente". O nome fica na coleção `ambientes`, um documento por ambiente. Ler essa coleção antes de mexer no interior.

## 10. Desempenho

| Técnica | Efeito |
|---|---|
| Fundir a geometria por camada e por material | 1.235 chamadas de desenho por quadro caíram para 92 na versão 4. Na versão 7, entre cerca de 70 e 240 conforme a vista |
| Instâncias para o que se repete (ripas, zebras, árvores) | Uma chamada por tipo |
| Um material só para todos os carros, cor no vértice | Carros não multiplicam chamadas |
| Sombra calculada uma vez | Só refaz quando muda camada, noite ou opção |
| Desenho sob demanda | Parado, nada é desenhado |
| Resolução adaptativa | Teto de 1,75×, cai em degraus até 0,75× |
| Personagem e carro da pista fora do mapa de sombra | Usam sombra de contato |

## 11. Testes

- Navegador sem placa de vídeo (Chromium com renderização por software), página servida localmente, relógio avançado à mão por um gancho de teste.
- Capturas de cada vista, de noite e de celular.
- Passeio roteirizado por todas as portas: entrada, recepção, escada nos dois sentidos, elevador, sanitários, todas as salas.
- Cada opção de porta testada com resultado esperado: passa ou bloqueia.
- Teste aleatório de 251 mil passos alternando as opções, com cinco verificações: sem sobreposição com colisor, altura válida, dentro do terreno, câmera fora de parede, sem ponto sem saída.
- **Não testado:** taxa de quadros com placa de vídeo real, captura do mouse e tela cheia dentro do app do Claude, gravação da escolha pelo botão da página publicada, aparelho físico.

## 12. Erros e lições

| O que aconteceu | Lição |
|---|---|
| Leitura em baixa resolução errou cinco pontos: a Gerência é em "L", a escada é menor, a porta do elevador abre para o hall, a Sala 02 tem parede e porta, os contêineres têm 3,05 m | Planta em 700 dpi antes de modelar e de novo antes do modo personagem |
| Pista desenhada como elipse solta, depois retângulo arredondado, por fim anel completo centrado no prédio | Perguntar a forma de elementos do piso em vez de deduzir do render |
| Só uma fachada na primeira versão | Pedir render de todos os lados |
| Outra sessão publicou na mesma página no meio do trabalho | Uma página, um chat dono. Ler a versão no ar antes de publicar |
| Mensagens em rajada cortaram várias respostas | Mandar os lotes de imagem e esperar a entrega antes do próximo pedido |
| Colisores girados junto à parede prendiam o personagem | Colisor alinhado aos eixos |
| Teletransporte com transição suave atravessava paredes | Corte em preto |
| Sanitário único e bloco fechado atrás da recepção, interpretados do render | Confirmar programa de ambientes do pavimento sem planta |

## 13. Próxima camada pedida (ainda não construída)

Pedidos de 01/10 entre 22h10 e 22h45, em andamento no chat "Projeto 3D loja Gox". Nenhum estava publicado às 22h48:

- **Recepção interativa:** recepcionista que trabalha no computador, levanta quando alguém chega e pergunta "Posso te ajudar em algo?", insiste com outras perguntas até a pessoa interagir e volta a sentar quando ela sai. Ao interagir, a câmera passa para a visão do personagem e abre um menu: o que é a GoX, marcar reunião, entrar no site, assinar ou solicitar um carro, ver os carros disponíveis, calculador de rentabilidade, perguntas frequentes.
- **Sala Comercial:** ponto de interação para agendar a apresentação do modelo ou uma call com vendedor.
- **Sala de reunião:** não agenda nada. A pessoa senta numa cadeira livre, a câmera vai para a visão do personagem e uma apresentação interativa roda em holograma sobre a mesa, explicando a franquia e como o franqueado ganha.
- **Crédito:** "Projeto criado por Videomaker do Futuro", com elementos espalhados pelo modelo usando a palavra Futuro e a frase de assinatura do Videomaker do Futuro (qual frase, falta confirmar). Palavras pedidas: posicionamento, estratégia, exclusividade, experiência. A primeira da lista saiu como "milhão" na transcrição; o chat perguntou se é "missão".
- **Elevador (22h25 e 22h45):** o hall do elevador no 2º pavimento deixa de existir e vira parte do Comercial; a porta do elevador passa para dentro do Marketing. Entrar no elevador e apertar para subir e para descer. Um ponto de decisão sobre qual elevador instalar e de qual fornecedor, e o projeto da estrutura da torre, para pedir orçamento com base certa.

Esse conjunto transforma o modelo em ferramenta de apresentação para franqueados e assinantes. Ao ficar pronto, o método entra nesta nota.

## Relacionadas
- [[nucleo-imobiliario]]
- [[gox-loja-modelo-3d]]
- [[gox-loja-ficha-do-projeto]]
- [[imobiliario-metodo-terreno-e-entorno]]
- [[imobiliario-checklist-novo-local]]
