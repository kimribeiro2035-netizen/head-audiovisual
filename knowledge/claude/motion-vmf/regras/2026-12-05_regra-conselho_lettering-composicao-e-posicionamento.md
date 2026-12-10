# Regra do Conselho · lettering: composição e posicionamento

Data: 05/12/2026. Pedido do Kim. Fonte: o tutorial de 28,8 s que ele mandou (arquivo `2ed9a7a68e5341da9c5573bb85d1ef19.MP4` no projeto). Eu assisti os 115 quadros, 4 por segundo.
Vale para todos os motores de lettering da bolha de motions: o trio da base, a legenda do mecanismo ao vivo, o kinetic type, o text fx e os title intros do Agentic Motion Designer, a tipografia cinética do Motion SaaS e as cenas em Liquid Glass.

## As 3 dicas do tutorial

### 1. A palavra que a voz acentua ganha destaque (0,0 a 7,0 s)
- Só a palavra acentuada pela voz muda. As outras da frase ficam pequenas e neutras ("when you **stress** a word").
- Há três formas de destacar, e o vídeo mostra as três em sequência:
  - a palavra fica **maior** que as vizinhas (cerca de 2,5 vezes);
  - ganha **uma caixa de cor** atrás (marca-texto);
  - ganha **outra fonte**, uma serifada em itálico ("*three* simple tricks", "*stress*").
- Use uma forma por vez, no máximo duas juntas. Nunca destaque duas palavras da mesma frase.

### 2. Linhas encostadas, sem buraco entre elas (7,0 a 15,7 s)
- Quando a frase tem duas linhas, aproxime as linhas: a entrelinha fica perto de 0,9 do tamanho da letra. O vão grande foi riscado como erro.
- Deixe só o espaço para ler fácil, sem as letras se tocarem.
- **Não faça isso com fonte script.** Script encostada fica errada. Ela só entra numa linha sozinha, com ar em volta.

### 3. Animação simples, curta e no tempo da voz (15,7 a 21,0 s)
- Só três entradas: **fade rápido**, **pop** ou **slide in**.
- O movimento é curto, de 0,15 a 0,3 s, e cada palavra entra quando a voz diz a palavra.
- Nada de efeito longo enquanto a pessoa precisa ler.

## O que o vídeo faz sem dizer (composição observada nos quadros)
- **Lugar fixo:** o letreiro principal mora no terço de cima, acima da cabeça, sempre no mesmo lugar. A legenda falada, pequena, fica no peito. As duas nunca disputam a mesma área.
- **Par pequeno sobre grande:** uma palavra pequena em cima e a palavra forte grande embaixo, encostadas ("boring / **captions**", "comment / **cap**", "use very / ***simple*** / animation"). A pequena alinha pela borda esquerda da grande.
- **Tamanho dentro da mesma linha:** a frase pode ter tamanhos misturados numa linha só, com a base das letras alinhada.
- **Marcador fixo:** o número da dica ("1.", "2.", "3.") fica pequeno, na cor de destaque, sempre no mesmo ponto acima do letreiro.
- **Uma cor de destaque só** (o amarelo dele, o lima nosso). Branco para o resto.
- **Selo de informação:** quando o texto é aviso e não fala ("For full breakdown", "in CapCut"), ele vem numa etiqueta de cor chapada, menor.
- **Final:** o fundo escurece, a palavra do comentário fica apagada atrás e a marca vem na frente.
- Margem lateral larga e o letreiro nunca encosta na borda nem no ícone do canto.

## Como fica na Luna (regra para os motores)
1. Cada cena tem **uma zona de letreiro fixa**. Com cartão ou janela na tela, o letreiro fica acima dele e nunca por cima do conteúdo.
2. Frase com voz: só a palavra acentuada ganha destaque, que pode ser maior, ter caixa lima ou vir em serifada itálica. Uma por frase.
3. Duas linhas: par pequeno sobre grande, entrelinha 0,9, alinhadas pela esquerda. Script nunca empilhada.
4. Entrada: fade rápido, pop ou slide, de 0,15 a 0,3 s, palavra por palavra no tempo da fala.
5. Cor: branco e lima. Lima só na palavra destacada, no marcador ou no selo.
6. Aviso que não é fala vai em etiqueta lima chapada, com texto escuro e pequeno.
7. Antes de mandar ao Kim, cada folha de prévia é conferida contra estes 7 pontos.

## Ata da reunião da bolha (o que muda em cada motor)
- **Trio da base (Retenção):** já segue o par pequeno sobre grande e o destaque em outra fonte. Falta respeitar a zona fixa quando há cartão na tela.
- **Legenda do mecanismo ao vivo:** frase inteira do mesmo tamanho, sem palavra destacada. Precisa da regra 2.
- **Cenas em Liquid Glass (peça única v1):** erro principal. O letreiro ficou por cima do cartão, sem hierarquia e sem zona. Refazer com as regras 1 a 4.
- **Kinetic type, text fx e title intros (Agentic Motion Designer):** as animações são boas, mas saem só em 16:9. Para 9:16 precisam da zona fixa e da entrada curta.
- **Tipografia cinética (Motion SaaS):** usar só nas viradas, porque é longa demais para frase falada (regra 4).

## Decisão do Kim (05/12, 20h20): misturar o tutorial e o sistema da Luna
- **Posição:** com tela, cartão ou janela na cena, o letreiro vai na zona fixa acima do conteúdo (terço de cima, alinhado pela esquerda). Em capa e em cena só com personagem, segue o sistema da Luna: centralizado em volta do personagem.
- **Entrada:** frase falada entra palavra por palavra, no tempo da voz (pop ou fade de 0,15 a 0,3 s). Na virada (revelação, frase de impacto, nome Luna), a frase inteira entra junta.
- **Entrelinha:** 0,85 a 0,9. Entreletra -0,035em na linha grande.
- **Destaque:** maior, caixa lima ou serifa itálica, sempre uma por frase.
- O sistema de design da Luna (seção Vídeo, motion e reels) deve ser atualizado com esta decisão para não ficarem duas regras.
