# Podcast Thiago · cenários vazios em 4K (13/11/2026)

Página: https://claude.ai/artifact/JfvUpFm62hdU6gsJCpTXWD. Mostra os 13 ângulos aprovados (A02–A09, A11–A15) sem quem fala, com o original ao passar o mouse. Para cada um: onde o Thiago entra, luz, primeiro plano e para que usar. Os 13 em 4K (3832×2160) foram entregues no chat, um por um, e em `cenarios_4k_podcast_v2.zip`.

## Como foi feito (só Magnific, a partir dos prints originais aprovados)
Projeto Magnific "Podcast Thiago · Cenários".
1. Retoque, modo editar, qualidade alta (270 créditos): tira quem fala, as legendas e o logo do estúdio de referência. O ouvinte do primeiro plano fica.
2. Quando sobra rastro ou sombra de quem estava sentado:
   - monta-se uma máscara com a silhueta da pessoa, menos o microfone, a cadeira e o copo (segmentação SAM do Magnific, um objeto por vez);
   - a máscara precisa ser preta e branca pura, em RGB 0/255;
   - roda-se o modo substituir com o modelo retouch-precise-nano-banana-pro (75 créditos) e prompt de parede vazia.
3. Restos pequenos saem no modo apagar com caixa pequena (30 créditos).
4. Upscale ultra-photo 2x com o preset balanced (180 créditos): 1916×1080 vira 3832×2160.

Gasto aproximado da rodada: 3.510 créditos em retoque, 2.340 em upscale e cerca de 700 em máscaras e correções.

Não usar: inpaint local (OpenCV/LaMa). O LaMa apaga a cadeira e o microfone junto.

## IDs no Magnific
| Ângulo | 4K final | Base limpa 1080 | Original |
|---|---|---|---|
| A02 | KLMRrNrkqp | JNaMJupOq4 | 4RuNGfN9Aa |
| A03 | JNaMJktOq4 | jUXGrtYLD0 | SytwNonUb8 |
| A04 | ksDRkfz16B | KLM3boYkqp | eIOXvwOdqL |
| A05 | yiCpyLlPW9 | 3zbI3WWREY | 8aNtuPMIrU |
| A06 | ksDZjOo16B | mE3SaxFhJQ | UPm76I4wny |
| A07 | 3zbI3OOREY | XmPrV1pBfo | YMLcdxuWeC |
| A08 | 1lpZ1Hqr4r | EbzOm4WuuO | rgej7D8xtc |
| A09 | KLM3KHBkqp | 0egFGkiTfW | vQZfb3ma47 |
| A11 | fHA7ffrCDY | vQZUo99a47 | tCihF6FmZJ |
| A12 | s7oYgSMl8e | LwBzKpyswO | SytwNIVUb8 |
| A13 | aF27CHEfSh | SytcxojUb8 | ksDrUM816B |
| A14 | s7oYgOXl8e | 79vVU1EJAL | gOIU98kSXO |
| A15 | TdSqM8iVNR | aF2w8GYfSh | 4RuNGu39Aa |

## Observações
- Quem ouve nos planos sobre o ombro (A02, A07, A08, A09, A14, A15) é do estúdio original, de costas e desfocado. Pode ser trocado pelo entrevistador da GO-X.
- Seedance gera no máximo 1080p. O 4K do vídeo final sai de upscale de vídeo; o cenário 4K serve de referência nítida.
- Figurino (prancha do Thiago, blazer navy): Magnific EbzOELJuuO.

## Cenários novos gerados (16/11/2026, rodada de teste)
Pedido do Eduardo: "use os existentes como referência para criar novos".

**Como foram feitos**
- Modelo: Nano Banana Pro (`imagen-nano-banana-2`), em 4K e 16:9.
- Referências: 3 cenários aprovados por pedido (A13, A05, A11, A04, A03 ou A06, conforme o ângulo).
- O prompt mantém os elementos do estúdio:
  - madeira ripada escura e concreto;
  - fita de LED branca;
  - mesa de madeira rústica;
  - SM7B no braço articulado;
  - cadeira de couro verde;
  - copo com água com gás no porta-copos de cortiça.
- O set é vazio, sem gente, sem texto e sem logo.

**Resultado**
- 4 ângulos × 2 variações = 8 imagens, 150 créditos cada, 1.200 no total.
- Exportados em 3840×2160.
- Estão no Mac em `CLONE THIAGO/podcast/cenarios_novos/`.

| Nome | Ângulo | Magnific |
|---|---|---|
| N1a / N1b | plano aberto da mesa, duas cadeiras, telão com lago | P3EPqWg42C / 0eg0JvKTfW |
| N2a / N2b | médio lateral: cadeira vazia, microfone e copo, parede ripada | mE3mGSKhJQ / ksDkBZ516B |
| N3a / N3b | ângulo baixo, microfone grande desfocado em primeiro plano | fHAfWiWCDY / p8Jp9S1ehw |
| N4a / N4b | 3/4 da cadeira com telão azul e abajur quente atrás | MBwMPJfDCm / 6AH6kb7iJO |

O N2 não saiu em perfil exato de 90°.

## Cenário 2 nos 13 ângulos (16/11/2026)
Pedido do Eduardo: "quero os cenários nos mesmos ângulos". Ele escolheu o visual dos N1–N4.

**O que não funcionou**
- Gerar com 3 referências (o ângulo original, mais N1a e N4b) e pedir "mesmo ângulo".
- O modelo recompôs e abriu o plano em 9 dos 13 ângulos.
- No A15, o ouvinte de costas virou um homem de frente.
- Os IDs dessa tentativa (reprovada) estão no projeto Magnific, com o prompt "Keep the exact camera angle…".

**O que funcionou: edição com uma referência só**
- A referência é apenas o 4K original do ângulo, com o prompt "Edit this photo…".
- O prompt manda manter câmera, corte, zoom, foco e todos os objetos do primeiro plano. Só troca o fundo:
  - concreto e fita de LED;
  - ripado escuro;
  - telão com o lago azul;
  - abajur quente.
- E pede o fundo escuro e desfocado.
- Custo: 150 créditos por ângulo, cerca de 2.700 na rodada com os testes.

**Arquivos:** `CLONE THIAGO/podcast/cenario2_angulos/podcast_cenario2_AXX_4k.jpg` (3840×2160).

| Ângulo | Magnific |
|---|---|
| A02 | MB7pBMvDCm |
| A03 | vQ2fFQ6a47 |
| A04 | IfimFLStvE |
| A05 | lJISOA3gv9 |
| A06 | 1lexgZ1r4r |
| A07 | yiE4384PW9 |
| A08 | iGbRzq63uK |
| A09 | bxVKjpW5Y2 |
| A11 | O6CPiLLynm |
| A12 | cpgTeG40eP |
| A13 | aFACqFRfSh |
| A14 | 9ZF6AzSNYZ |
| A15 | jUBs72mLD0 |

**Pendências**
- O fundo saiu mais claro e mais nítido que o do estúdio atual.
- O A07 ganhou um segundo copo; duas tentativas não tiraram.
- O A04 da 1ª edição tinha um vulto sentado; foi refeito como IfimFLStvE.
