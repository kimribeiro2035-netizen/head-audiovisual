---
tags: [imobiliario, cliente/gox, projeto-3d, glb, jogo, retomada]
criado: 2026-10-06
atualizado: 2026-10-07
fonte: claude-project-vmf
chat: IMOBILIARIO - VFX
---

# GoX Loja Externa 3D — mapa para jogo (GLB)

O projeto da página **GoX Loja Externa 3D** (https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg, versão 17) exportado como arquivo 3D comum, para importar como mapa num jogo ou abrir no Blender. Gerado em 06/10/2026. Aqui fica o que foi entregue, como o arquivo é organizado, como ele é gerado de novo e o que foi conferido.

Volta para [[gox-loja-externa-3d-como-foi-feito]] · código: [[gox-loja-externa-3d-codigo]] · carros: [[gox-loja-externa-3d-carros]].

## 1. O pedido

Eduardo, 06/10/2026, 18h27: "gere um arquivo glb do projeto completo para eu importar esse projeto como mapa em um game."

Ele não disse qual jogo. O arquivo saiu no padrão geral (glTF 2.0 binário). Quando o jogo for conhecido, vale adaptar: ver a seção 7.

## 2. O que foi entregue

Três arquivos e um LEIA-ME, mandados pelo chat em 06/10/2026 por volta de 20h40 e de novo perto das 23h, desta vez com o LEIA-ME final (com a ressalva sobre os carros e a tabela de posição de cada um).

| Arquivo | O que é | Triângulos | Tamanho |
|---|---|---|---|
| `gox-mapa.glb` | O mapa: lote, loja por dentro e por fora, pista, eletroposto, showrooms, gradil, paisagismo e entorno. Sem carros | 61.843 | 9,2 MB |
| `gox-mapa-com-carros.glb` | O mesmo, com os 19 carros parados, cada um num nó próprio | 171.792 | 12,8 MB |
| `gox-mapa-colisao.glb` | Só a casca para colisão: um material, sem textura | 38.546 | 1,5 MB |

Os arquivos não estão no Obsidian (os cofres estão com o disco quase cheio): ficaram no chat. O que está guardado é o gerador, na pasta do código, e esta nota. Com a pasta, saem de novo em poucos minutos (seção 6).

Este arquivo substitui o `gox-loja-externa.glb` antigo, que era de antes do trânsito, da nova circulação e do posto atual (IMB-008).

## 3. Medidas e eixos

- Metro, escala 1:1, Y para cima (padrão do glTF).
- +X é a avenida · −X é a R. Musas · −Z é o fundo do lote · +Z é o eletroposto e a esquina da saída.
- A origem fica no asfalto do pátio, entre a loja e o eletroposto. O centro da pista e da loja está em X 2,20 · Z −26,50.
- Lote: X de −20,7 a 23,7 e Z de −52,8 a 37,7; ponto mais alto a 12,6 m. Com o entorno: 690 × 690 m.
- Nenhuma peça do mapa tem escala ou giro no nó. Só as portas e os carros têm posição própria.

## 4. Como o arquivo é organizado

Um nó raiz (`GoX_mapa`) com um grupo por área, e dentro de cada grupo uma malha por material, com o nome `Grupo_material`. Nenhuma malha passa de 15 mil triângulos.

| Grupo | Conteúdo | Triângulos |
|---|---|---|
| `Terreno` | piso do lote, guias, canteiros, pintura de solo | 1.543 |
| `Pista` | pista circular, com as zebras | 2.914 |
| `Loja_terreo` | vitrines, pilares, recepção, sala de espera, escada, móveis | 4.904 |
| `Loja_2pavimento` | lajes, paredes, salas, guarda-corpo, móveis | 7.260 |
| `Loja_telhado` | cobertura | 398 |
| `Loja_brises_e_letreiro` | brises e letreiro GOX | 1.984 |
| `Loja_torre` | torre com o X | 116 |
| `Loja_conteineres` | contêineres-passarela | 1.184 |
| `Posto` | cobertura em V, quiosque, carregadores | 3.714 |
| `Showrooms` · `Showrooms_telhado` | as duas galerias de vidro | 1.204 · 108 |
| `Gradil` | gradil e portões, abertos | 2.244 |
| `Paisagismo` | palmeiras e arbustos de dentro do lote | 12.314 |
| `Postes` | postes de dentro do lote | 432 |
| `Portas` | as três portas da loja, soltas | 204 |
| `Entorno` | tudo o que fica fora do gradil | 21.320 |
| `Carros` | só no arquivo com carros: 19 nós `Carro_…` | 109.949 |

Para encaixar a loja no mundo de um jogo, apaga-se o grupo `Entorno`: o lote fica inteiro.

**Materiais.** 57, com os nomes do projeto, no padrão PBR do glTF. 33 texturas PNG dentro do arquivo (6,7 MB), a maioria de 512 px; o letreiro tem 2048 × 1024. Vidro e gradil são transparentes; letreiro, logo e ícones saem com recorte. Letreiro, logo, LED e painéis de luz têm um pouco de emissão; não há luzes no arquivo. As casas e os telhados do entorno usam cor por vértice. O `gox-mapa.glb` não usa nenhuma extensão; o arquivo com carros usa a de verniz (`KHR_materials_clearcoat`), opcional.

**Portas.** Na página, o vidro das fachadas é contínuo e a porta é só a moldura. No arquivo, o vidro, o rodapé e o montante que caem dentro de cada vão são recortados e viram uma peça solta, que o jogo pode abrir, esconder ou apagar. Na casca de colisão os vãos ficam livres.

| Nó | Onde | Vão |
|---|---|---|
| `Porta_frente` | fachada da avenida (X 7,87 · Z −29,79) | 1,92 × 2,25 m |
| `Porta_fundos` | fachada da R. Musas (X −3,47 · Z −28,79) | 1,92 × 2,25 m |
| `Porta_lateral_folha_1` e `_2` | lado do fundo do lote, onde o carro é entregue | duas folhas de correr de 0,60 m |

O showroom do fundo é uma vitrine fechada: no projeto ele não tem porta. O da avenida tem o portão aberto.

**Fora do arquivo:** trânsito, carro da pista, personagem da entrega, fumaça, céu, noite, montagem animada e nomes dos ambientes.

## 5. O que o gerador faz

O modelo da página é código, e usa truques que arquivo 3D não tem. O gerador (`fontes/parts/p_glb.js`, que só entra na página de teste) transforma tudo em malha comum:

- põe a página no estado final: montagem pronta, todas as camadas, dia, porta lateral fechada;
- aplica a posição nos vértices: a loja é modelada em centímetros e girada 90°, o terreno em outra escala; no arquivo tudo fica em metros, sem giro nem escala no nó;
- desfaz as peças repetidas (zebras, lâminas dos brises, árvores, postes), porque nem todo importador lê instâncias;
- junta uma malha por material em cada área, com vértices compartilhados, e parte as que passariam de 15 mil triângulos;
- separa o que fica fora do gradil para o grupo `Entorno`: árvore e poste inteiros, pelo pé; piso e rua, triângulo a triângulo;
- tira os atributos da montagem animada, as cores por vértice que o material não usa e as coordenadas de textura de material sem textura;
- calcula tangentes (MikkTSpace) para quem tem mapa de relevo;
- redesenha em potência de dois as imagens do letreiro, das logos e das placas;
- inverte o sentido dos triângulos de peça espelhada;
- põe a intensidade da emissão dentro da cor, para não depender de extensão;
- tira triângulo sem área e triângulo repetido;
- recorta as portas;
- na casca de colisão, deixa de fora pintura de solo, folhas, luminárias, letreiros, lâminas dos brises e as copas de árvore que começam a mais de 1,5 m do chão (copa mais baixa que isso fica, porque barra a passagem).

A pintura de solo e os letreiros dependem, na página, de um recurso de desenho (`polygonOffset`) que motor de jogo não tem. Foi medido: a pintura é uma placa de 8 mm com o topo de 10 a 12 mm acima do piso, e logo e letreiro ficam de 20 a 90 mm à frente da parede. Já há folga de verdade, e nada precisou ser afastado.

## 6. Gerar de novo

Na pasta `fontes`, com o servidor local no ar (como nos outros testes):

```
python3 build.py
python3 glb_export.py mapa carros colisao
node tools/glb_valida.mjs glb/bruto-mapa.glb
```

O `glb_export.py` abre a página de teste e chama `window.__gox.glb(opções)`. Opções: `carros` (acrescenta os 19 carros), `colisao` (só a casca), `tex` (tamanho máximo das texturas, 2048), `maxTri` (triângulos por malha, 15.000), `medir` (devolve as folgas da pintura e dos letreiros em vez de exportar). Os arquivos saem em `glb/bruto-<variante>.glb`; os nomes da entrega são só cópias.

| Roteiro | O que faz |
|---|---|
| `glb_export.py` | Exporta as variantes e imprime triângulos, grupos, portas e carros |
| `tools/glb_valida.mjs` | Validador oficial do glTF (Khronos) |
| `tools/glb_ver.mjs` | Lista nós, malhas, materiais e texturas do arquivo |
| `glb/ver.html` + `glb_shots.py`, `glb_cam.py`, `glb_corte.py` | Leitor neutro (three.js puro, nada da página): vistas fixas, câmera livre e planta em corte |
| `glb_faces.py` | Procura faces pelo avesso |
| `glb_vaos.py` | Procura vãos de porta no contorno de um prédio |
| `glb/andar.html` + `glb_andar.py` | Teste de alcance: por onde um personagem ou um carro consegue passar na casca de colisão |
| `glb_blender.py` | Abre o arquivo no Blender (módulo `bpy`) e confere contagem e medidas |
| `glb_medir.py` | Mede a folga da pintura de solo e dos letreiros |

## 7. O que foi conferido e o que não foi

Conferido em 06/10/2026:

- Os três arquivos passam no validador oficial do glTF sem erro, aviso ou observação.
- Abrem no leitor padrão do three.js e no Blender 5.2 com a mesma contagem de triângulos e as mesmas medidas.
- Vistas no leitor neutro: terreno, entorno, fachadas, posto, interior, térreo, showroom. O letreiro GOX sai no sentido certo.
- Faces pelo avesso: nenhuma. Os riscos que o teste acusa são de um pixel, no contorno das peças.
- Teste de alcance na casca de colisão. A pé (personagem de 1,75 m, degrau de até 35 cm): pátio, pista, eletroposto, térreo da loja pelas três portas, escada, salas do 2º pavimento e showroom da avenida pelo portão. De carro (1,9 m de largura): da rua pelos portões até a pista, as vagas, o eletroposto e o pátio dos fundos.

Não conferido:

- **Nenhum motor de jogo.** O arquivo não foi importado em Unreal, Unity, Godot, Roblox nem em jogo nenhum.

Quando o jogo for conhecido, o que pode precisar de adaptação: formato (FBX em vez de GLB), textura em todo material (há jogo que não aceita cor lisa), nomes especiais para a malha de colisão, limite de vértices por malha, níveis de detalhe.

## 8. Carros e licenças

O arquivo com carros leva as versões leves (cerca de 6 mil triângulos cada) dos modelos de terceiros. **De perto elas são grosseiras:** foram feitas para a página mostrar de longe, com a lataria e as rodas bem simplificadas (em alguns carros, pontas do pneu ficam alguns centímetros abaixo do piso). Servem para compor o mapa visto de longe ou como marcação de lugar.

Para um jogo que chega perto dos carros, o caminho é usar os 19 modelos detalhados, um GLB por carro (de 0,6 a 6,7 MB; 77 MB no total), postos nas posições abaixo. Eles foram montados no ambiente do chat (a biblioteca da IMB-042) e **não foram entregues**: é só pedir. Em cada carro, a frente aponta para +X e a origem fica no chão, no meio do carro; o giro é em torno de Y.

| Nó | Onde | X | Y | Z | Giro |
|---|---|---|---|---|---|
| `Carro_Porsche_911_Carrera_S` | loja, no tablado | 2,20 | 0,07 | −29,21 | 118,6° |
| `Carro_Ferrari_SF90_XX_Stradale` | loja | 5,80 | 0,03 | −28,59 | 75,7° |
| `Carro_Ferrari_F40` | loja | 5,00 | 0,03 | −23,39 | 101,5° |
| `Carro_Porsche_911_GT3_RS_992` | loja | −1,60 | 0,03 | −29,59 | −72,8° |
| `Carro_BMW_M3_E30` | showroom da avenida | 17,53 | 0,12 | −7,53 | 178,6° |
| `Carro_Porsche_911_Turbo_930` | showroom da avenida | 17,46 | 0,12 | −4,43 | 178,6° |
| `Carro_Ferrari_550_Barchetta_Pininfarina` | showroom da avenida | 17,30 | 0,12 | 1,77 | 178,6° |
| `Carro_Tesla_Cybertruck` | showroom do fundo | −8,71 | 0,12 | −45,43 | −13,9° |
| `Carro_Chevrolet_Corvette_Stingray_C7` | showroom do fundo | −3,33 | 0,12 | −46,17 | −82,1° |
| `Carro_Porsche_911_Carrera_4S_991` | showroom do fundo | 0,47 | 0,12 | −46,70 | −82,1° |
| `Carro_Porsche_911_Targa_4S_992` | showroom do fundo | 4,29 | 0,12 | −47,23 | −82,1° |
| `Carro_Chevrolet_Corvette_C7` | showroom do fundo | 8,12 | 0,12 | −47,76 | −82,1° |
| `Carro_BMW_M3_GTR_E46_Street` | showroom do fundo | 11,92 | 0,12 | −48,29 | −82,1° |
| `Carro_Land_Rover_Range_Rover_Sport` | vagas | −8,17 | 0,00 | −8,25 | 0,0° |
| `Carro_Land_Rover_Defender_90` | vagas | −7,66 | 0,00 | −5,75 | 0,0° |
| `Carro_Land_Rover_Defender_110` | vagas | −7,16 | 0,00 | −3,25 | 0,0° |
| `Carro_BMW_M4_F82` | vagas | −6,66 | 0,00 | −0,75 | 0,0° |
| `Carro_Tesla_Model_3` | eletroposto | 6,20 | 0,00 | 18,65 | 0,0° |
| `Carro_Tesla_Roadster` | eletroposto | 6,20 | 0,00 | 16,35 | 0,0° |

As licenças são as de [[gox-loja-externa-3d-carros]]: 13 em CC BY 4.0, 2 em CC BY-SA 4.0, 3 em CC BY-NC 4.0 (Ferrari 550 Barchetta, BMW M3 GTR e Porsche 911 Targa 4S, sem uso comercial) e o 911 Carrera S, comprado no 3DExport, cuja licença é de uso do comprador e não deixa redistribuir o arquivo. Antes de publicar um mapa com esses carros, conferir a licença de cada um. O `gox-mapa.glb`, sem carros, não tem nada de terceiros.

## 9. O que já deu errado

- **Loja fechada para o jogador.** A primeira casca de colisão não tinha entrada: o vidro das fachadas é contínuo na página. Entraram o recorte das portas e o grupo `Portas`.
- **Emissão dependente de extensão.** A intensidade ia numa extensão que nem todo motor lê; a luminária dos postes, apagada de dia, sairia acesa. A intensidade passou para dentro da cor.
- **Lataria do 911 com furos.** A carroceria é uma casca aberta: por baixo e nas caixas de roda aparecia o avesso. Todos os carros saem com material dos dois lados.
- **Triângulos repetidos.** Peças criadas em dobro (uma caixa por poste, uma moldura da loja) e pares frente e verso nos carros. O Blender descartava na importação e a contagem não batia. Passaram a sair uma vez só.
- **Copas de árvore na colisão.** Esferas a 4 m do chão que não servem para nada e pesam. Saíram; ficou o tronco.
- **Corte da porta picotando a moldura inteira.** O recorte dividia todo triângulo que cruzava o plano do vão, mesmo longe dele. Passou a mexer só no que toca o vão.
- **Pacotes de teste apagados.** Instalar um pacote novo na pasta das ferramentas apagou os que já estavam lá. O `package.json` da pasta agora lista todos.

## 10. O mapa no menu game car (07/10/2026)

Em 07/10, à 01h04, o Eduardo pediu para levar este material para o chat do menu game car (o Altera Garage), junto com os ângulos e a ferramenta de foto, o modo noturno e um modelo de luz de pôr do sol, usando os carros do próprio menu. O que saiu daqui foi um kit: o `gox-mapa.glb` e a casca de colisão (os mesmos arquivos desta nota, sem mudança), um arquivo de dados com os 17 pontos de foto, as 19 vagas, os prédios e as três luzes já nas contas do motor do Altera, a planta com os pontos e as prévias. O guia para a outra conversa é a nota [[altera-garage-terreno-gox]]. Os arquivos estão na página **Kit do Terreno GoX** (https://claude.ai/artifact/BKG9MGzvLEYFTycJdNxcUn), com os `.glb` em partes de texto base64, porque o servidor das páginas não entrega `.glb`.

Para montar o kit de novo, na pasta de trabalho: `python3 kit_extrai.py` (dados da página), `python3 kit_pontos.py 540 960` (os 17 pontos, um a um), `python3 luz_fotos.py luz/v2` (as três luzes de cinco câmeras), `python3 kit_monta.py v2`, `python3 kit_empacota.py v2 <url>` e `python3 kit_pagina.py`.

## Relacionadas
- [[altera-garage-terreno-gox]]
- [[gox-loja-externa-3d-como-foi-feito]]
- [[gox-loja-externa-3d-codigo]]
- [[gox-loja-externa-3d-carros]]
- [[gox-loja-externa-3d-fotos]]
- [[gox-modelo-3d-loja]]
- [[imobiliario-metodo-terreno-e-entorno]]
- [[imobiliario-demandas]]
- [[nucleo-imobiliario]]
