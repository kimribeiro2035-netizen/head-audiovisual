# Legenda do "beta" (criativo investidor GOX, 52 s, 9:16) · composição por take + track no prédio e no carro (11/11/2026)

Pedido do Eduardo: "faz a legenda desse vídeo trabalhando composição nos takes". No meio do trabalho ele acrescentou: "nos takes do prédio, a legenda fica traqueada na perspectiva 3D do prédio (a legenda é 2D, mas fica no plano da fachada); quando ele fala 'é um carro de luxo', a legenda fica traqueada no carro".

## Estilo
- Inspirado no Finch/Manchete: contexto pequeno (Inter SemiBold, 50 px) + palavra-chave grande (Inter Display Bold, 94 px). Números e valores em dourado #D6BF72 ("30 mil reais", "64", "85", "30 dias", "Saiba Mais"). Entrada palavra por palavra: sai do desfoque e sobe 14 px em 0,22 s.
- Grafia oficial: "GOX" (o Whisper ouviu "Goex").
- Tinta por take: branca com sombra escura nos fundos escuros e médios; **tinta escura** (#10161C, dourado #96701E, brilho branco) nos takes com fundo claro: Valor, grade, emblema, moça no céu, interior, moça de vermelho, volante.
- Um cartão não atravessa corte. A palavra falada pouco antes do corte já entra junto com o cartão do take seguinte.

## Composição por take (y = centro do bloco)
| Take | Onde a legenda fica |
|---|---|
| Thiago (0–4,9 / 8–11,2 / 41,2–fim) | centralizada no peito, entre o queixo e as mãos (y 0,47 e 0,505) |
| Prédio 4,9–8,0 | **track planar** na fachada das varandas (aprovado) |
| Prédio → carro 11,2–13,9 | **traqueada, mas solta da parede** (v3): segue um ponto do prédio, fica quase de frente para a câmera com perspectiva leve e encolhe pouco. "Só que aqui, / o que está / **alugado**" e "não é um / **apartamento,**" |
| Carro 13,9–16,8 | **presa ao carro** (segue a placa GO-X), em duas linhas logo acima do teto. Branco com sombra forte, sem dourado |
| Capô Cayenne | à esquerda, no preto vazio ("é a **GOX,**") |
| Valor | uma linha entre o logo e a matéria, tinta escura |
| Grade / emblema / céu | nos espaços de céu branco, tinta escura |
| Fachada da loja, teto escuro | branca, centralizada no terço de cima |
| Thiago no notebook | entre o queixo e o notebook ("é **real,**") |

## Retornos do Eduardo (11/11) e o que virou regra
- **Texto grudado na parede, quando a câmera se afasta muito, não serve.** No take 11,2–13,9 o prédio encolhe ~4×. Com a legenda no plano da fachada, ela ficou "torta, pequena demais, ilegível". Ele pediu "traqueada numa posição diferente, em vez de grudada na parede".
  - **Solução (modo `float`):** a posição segue a homografia do prédio, a escala segue só λ^0,15 e a perspectiva é leve e fixa (fuga horizontal a 3600 px, 8°).
  - A palavra-chave fica com cerca de 80% da largura da tela; o contexto, a 1,4–1,6× do tamanho normal; a sombra é forte.
- **O primeiro teste em pilha de 3 linhas grandes sobre o carro "piorou":** ficou pesado e brigou com a fachada iluminada. Ficou assim: duas linhas, contexto + frase, colada no teto.
- **"Diminua o espaço entre as linhas":** nos cartões traqueados, o vão entre linhas caiu de 0,42 para 0,12 da altura de maiúscula.
- **Dourado sobre fachada iluminada some:** nos cartões traqueados o texto é todo branco, com sombra forte.
- **A entrada com desfoque deixa palavra grande borrada no meio da animação.** Fica de observação para as próximas legendas grandes.

## Como foi feito o track
- **Prédio:** LK optical flow quadro a quadro (metade da resolução) dentro de uma máscara levada pela própria homografia; RANSAC na homografia, encadeada a partir do quadro de referência; o carro é excluído da máscara.
  - A perspectiva do take 4,9 vem dos **pontos de fuga** da fachada, medidos com LSD: horizontal em (2029, 1237) e vertical em (740, −10694).
- **Carro:** o LK com similaridade escorregava porque a lataria preta tem pouca textura. Resolveu com **template matching da placa GO-X** com busca de escala (score de 0,90 a 0,97). O carro quase não muda de escala, só de posição.
- Código: `render.py` (cartões, TAKES, TRACKS; modos `plane`, `float` e `offset`), `track.py` e `plate.py`. O render sai por pipe RGBA → ffmpeg, em cerca de 2 min.

## Atenção no material
- **Take 34,4–36,0 (carros parados):** tem uma barra azul com texto de interface queimada no vídeo, em y ≈ 49% ("Clique em Analisar para começar… {{COMMENT}}…"). Ela vem da fonte e precisa ser trocada ou limpa antes de subir.
