# Fotos de IA da GOX: realismo × hiper-realismo × cinematográfico (11/11/2026)

Aprendido no C1 ("aluguel sem imóvel"), planos 10 (fachada) e 22 (saída da loja), depois de várias reprovações do Eduardo.

## As três coisas que ele separa
- **Realista:** parece foto comum. Não basta.
- **Hiper-realista / "cara de render":** tudo nítido, superfície limpa demais, luz chapada, céu perfeito. Reprovado ("tá meio 3D", "o carro lá dentro tá 3D").
- **Cinematográfico:** parece frame de comercial filmado com câmera profissional. É isso que ele quer. Não é escurecer a imagem (reprovado: "você simplesmente deixou escuro").

## O que reprovou
- Sujeira, buraco, fio de poste, roda suja, "imperfeições" postas de propósito (fica feio, não premium).
- Loja inventada pela IA quando o 3D é usado só como referência solta (letreiro e arquitetura errados).
- Noite azul escura com chão molhado.
- Retoque de céu com emenda visível.
- Plano 24 de frente para o monitor: tem de ser **sobre o ombro**, com a tela em 3/4.

## O que funcionou
1. **Forma da loja sai do projeto 3D**, renderizado em alta (1080×1920) no ângulo do diretor de fotografia. O prompt diz que a imagem é referência 3D da cena.
2. **Composição de cinema:** câmera baixa (40–80 cm), 24 mm olhando para cima, primeiro plano desfocado perto da lente (meio-fio), sol baixo atrás da torre.
3. **Modelo: Seedream 5 Pro** (`seedream-5-pro`, ~100 créditos por imagem 2k) deu o resultado mais fotográfico, mantendo o letreiro GOX e os X. Nano Banana Pro e Ideogram (edição precisa) mantêm a geometria, mas ficam com cara de 3D.
4. **Prompt do Seedream:** layout da imagem 1, câmera e lente nomeadas (ARRI Alexa 35, Cooke 24 mm f/2.8), materiais nomeados (aço corrugado pintado, acrílico das letras, vidro com reflexo), luz com direção e cor (sol baixo quente + céu frio de preenchimento), névoa leve, flare natural, grão leve, "no CGI look, no plastic surfaces, no other text".
5. **Tela do painel (plano 24):** print real do GOX Partner (início do investidor, "Patrimônio investido R$ 150.000"), com nome e avatar desfocados, encaixado em perspectiva no monitor.

## Método de vídeo por plano (Eduardo, 11/11)
- **Plano com carro (20, 22):** cenário + referência do carro em fundo branco (foto de estúdio da frota) + prompt. Não usar a foto pronta como quadro inicial.
- **Plano sem carro com ação (04+06):** cenário + prompt do que acontece.
- **Fachada (10):** quadro inicial = foto aprovada; um movimento só (grua subindo devagar). Teste em 720p aprovado tecnicamente (5 s, 2.200 créditos).

## Pendências
- A placa real dos carros é **GO-X** em letra vazada (b-roll em `CLONE THIAGO/fase4_video/_refs_broll`). As fotos do C1 usaram a logo GOX, como ele pediu; confirmar.

Fontes: guias de prompt do Seedream 5 Pro (atlascloud.ai, fal.ai).
