---
tags: [imobiliario, metodo, checklist, franquia]
criado: 2026-10-01
atualizado: 2026-10-01
fonte: claude-project-vmf
---

# Checklist — levar o projeto para outro local

Roteiro para repetir o que foi feito na loja GoX em outro terreno, ou em outro tipo de imóvel. Junta o que os dois chats de produção aprenderam em 01/10/2026.

Volta para [[nucleo-imobiliario]]. Projeto novo começa duplicando [[template-projeto-imobiliario]].

## 1. O que pedir antes de começar

| Insumo | Se faltar |
|---|---|
| Endereço e captura de satélite com o lote marcado | A implantação vira chute. Na GoX foi refeita pelo croqui e de novo pelo mapa |
| Área oficial do lote; levantamento topográfico, se houver | Sem área não há escala. Sem levantamento, divisas ficam aproximadas |
| Croqui de distribuição: onde fica o prédio, para onde ele vira, entradas e saídas, vagas, usos vizinhos | Prédio no lugar errado e virado para o lado errado |
| Plantas cotadas de todos os pavimentos, em PDF vetorial | O pavimento sem planta é montado por render e fica provisório |
| Cortes e elevações | Alturas estimadas pelo render |
| Renders externos de todos os lados e uma vista de cima | Fachada faltando |
| Renders internos por ambiente, com o nome do ambiente | Interiores provisórios |
| Logo e ícone em arquivo limpo | Marca redesenhada à mão, e errada |
| Nomes de uso dos ambientes | Nomes da planta, que raramente são os de uso |
| Lista do que ainda está indeciso | Sem pontos de decisão no modelo |
| Vídeo de referência de câmera, quadro inicial e quadro final | Vídeo com IA sem controle de câmera |
| Quem publica, quem edita, quem só vê | Duas sessões publicando na mesma página |

## 2. Etapas

Cada etapa termina com uma conferência do cliente antes da próxima. Foi a falta dessas paradas que gerou retrabalho.

| Etapa | O que se faz | Conferir antes de seguir | Método |
|---|---|---|---|
| 0. Abertura | Ficha do projeto, página de destino única, nota do projeto criada | Link da página anotado na ficha | [[template-projeto-imobiliario]] |
| 1. Lote em escala | Polígono sobre o mapa, escala pela área oficial, grade métrica | Medidas dos lados fazem sentido para o cliente | [[imobiliario-metodo-terreno-e-entorno]] |
| 2. Prédio pela planta | Leitura em 700 dpi, soma das cotas, modelo do que é medido | Lista de dúvidas da planta respondida | [[imobiliario-metodo-projeto-3d]] |
| 3. Implantação | Prédio no lote com posição e giro, acessos | Posição, orientação das fachadas e acessos aprovados | [[imobiliario-metodo-terreno-e-entorno]] |
| 4. Entorno | Vias, vizinhança, estacionamento, usos que dividem o lote | Vias sobrepostas ao mapa | [[imobiliario-metodo-terreno-e-entorno]] |
| 5. Interiores | Ambientes pelas imagens, marca do cliente | Captura em 1ª pessoa comparada ao render | [[imobiliario-metodo-projeto-3d]] |
| 6. Navegação e decisões | Três modos de andar, pontos de decisão, ambientes renomeáveis | Passeio por todas as portas sem falha | [[imobiliario-metodo-projeto-3d]] |
| 7. Montagem e depth map | Ordem da montagem combinada, modos maquete e depth | Ordem aprovada antes de animar | [[imobiliario-metodo-terreno-e-entorno]] |
| 8. Vídeo com IA | Câmera medida, prompt, teste em 720p, versão final | Quatro pontos de conferência do vídeo | [[imobiliario-metodo-video-ia]] |
| 9. Entrega | Página publicada, GLB regerado, nota e ficha atualizadas, cópia no Obsidian | O que não foi testado está escrito | [[nucleo-imobiliario]] |

## 3. A loja GoX como modelo de franquia

A loja é um conjunto que se repete; o terreno é o que muda. O modelo 3D já separa as duas coisas: o prédio é um grupo com posição e giro, o terreno é outro.

**O que vai junto com a loja**

| Elemento | Medida | De onde vem |
|---|---|---|
| Corpo do prédio | Frente de 17,42 m; 11,40 m de profundidade no módulo central e cerca de 13,2 m contando a ala que avança nos fundos; dois pavimentos | Planta cotada do 2º pavimento |
| Piso a piso | 3,00 m | Planta |
| Torre preta com o X nas quatro faces | Cerca de 12,5 m de altura | Estimada pelo render |
| Contêineres amarelos em balanço | 3,05 m livres, 2,22 a 2,42 m de largura | Planta |
| Brises amarelos com letreiro, nas duas fachadas longas | Cerca de 11,9 m | Vista aérea |
| Pista em anel com zebra vermelha e branca, centrada no prédio | Faixa de 2,60 m, raio interno de 10,74 a 10,86 m, cerca de 27 m de diâmetro externo | Decisão do cliente; medida do modelo |
| Programa do 2º pavimento | Marketing, Reunião, Comercial, Sala do CIO, ADM 1 e 2, Copa e descompressão | Planta e nomes dados pelo cliente |
| 1º piso | Recepção, lounge, carros expostos, dois sanitários, elevador, escada | Renders; sem planta |

**Quanto espaço a loja pede:** o anel da pista é o que manda. Nas duas páginas no ar ele tem cerca de 27 m de diâmetro externo: 26,9 m na "GOX Loja 3D" (raio interno 10,86 m) e 26,7 m na "GoX Loja Externa 3D" (raio interno 10,74 m), as duas com faixa de 2,60 m. A nota do terreno ainda traz 31,8 m, de uma versão anterior. Para a loja com a pista, considerar um quadrado livre de cerca de 27 m de lado, mais o que a circulação de entrada e saída pedir. O lote atual tem 38,5 m no fundo.

**O que muda a cada terreno**

- Forma, área e inclinação do lote.
- Para qual via cada fachada vira e de onde a torre é vista.
- Número e posição dos acessos de carro.
- Quantos showrooms cabem e onde (no lote atual, dois).
- Usos que dividem o lote (no atual, eletroposto e Chopum com drive-thru).
- Posição e número de vagas.
- Regras da cidade: recuos, ocupação, vagas obrigatórias. Vêm do arquiteto e da prefeitura, não do modelo.

**Para testar um terreno candidato:** fazer só as etapas 1, 3 e 4 com o prédio que já existe. É o caminho curto para responder "a loja cabe aqui e fica bem virada para onde?" antes de qualquer outra coisa.

## 4. Outros tipos de imóvel

Só a loja foi feita até agora. O que segue é como o mesmo método se adapta, ainda sem teste.

| Tipo | O que muda no modelo | O que muda no vídeo |
|---|---|---|
| Loja ou galpão | Nada de estrutural: é o caso da GoX | Receitas A, C e D |
| Prédio de vários andares | Pavimento-tipo modelado uma vez e repetido por instância; fachada por módulo; elevador com vários níveis | Na receita A, o prompt nunca cita o número de andares e a ordem da obra é fundação, estrutura, lajes, fachada, cobertura, paisagismo |
| Condomínio de casas ou lotes | Unidade-tipo repetida por instância; vias internas pelo método das ruas; áreas comuns como camadas | Receita B, com depth map de um voo sobre o conjunto |
| Reforma ou interior | Só as etapas 2, 5 e 6 | Receita D |

## 5. O que cada projeto entrega

- Página do modelo 3D navegável, com vistas, camadas, modos e pontos de decisão.
- Arquivo GLB com objetos nomeados e câmera.
- Nota de leitura da planta: o que é medido, o que é estimado, decisões do cliente, pendências.
- Prompts de vídeo adaptados ao prédio.
- Vídeos gerados e aprovados.
- Ficha do projeto atualizada no núcleo.

## 6. Pronto quando

- [ ] Tudo o que é estimado está marcado como estimado, na página e na nota.
- [ ] O cliente aprovou a implantação e a ordem da montagem.
- [ ] O passeio roteirizado passa por todas as portas.
- [ ] A página foi aberta num computador com placa de vídeo e num celular de verdade.
- [ ] O GLB é da mesma versão da página.
- [ ] Os pontos de decisão têm escolha gravada ou estão declarados em aberto.
- [ ] A ficha do projeto diz o que não foi testado.

## Relacionadas
- [[nucleo-imobiliario]]
- [[gox-loja-ficha-do-projeto]]
- [[imobiliario-metodo-projeto-3d]]
- [[imobiliario-metodo-terreno-e-entorno]]
- [[imobiliario-metodo-video-ia]]
