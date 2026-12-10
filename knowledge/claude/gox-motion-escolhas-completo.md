# GoX Franquias · motion do vídeo completo "escolhas" (68,8 s)

Criado em 16/10/2026, às 18:20. O pedido do Eduardo foi: "preciso de mais motion para deixar o vídeo mais dinâmico e menos cansativo".

- **Vídeo:** `escolhas_2.mp4` (2160×3840, 25 qps, 1719 quadros).
- **Motions que já existiam:** os dois cartões de [[gox-motion-escolhas-cdi]], o do CDI (9,2 a 12,9 s) e o da GoX (47 a 51,9 s).

## Estado (17/10, 02:50)
Os arquivos ficam na pasta do Mac `GoX-Franquias-Export/GoX-Escolhas-Completo-Motion/`.

| Arquivo | O que é |
|---|---|
| **`GoX-Escolhas-tela-cheia-GOX-clean-inicio-54s28.mov`** | **Tela cheia atual (02:50).** Feita no motor GoX, no modo clean, com elementos ilustrativos presos à cena 3D. Só o motion, em tela inteira: ProRes 422 HQ, 2160×3840, 6,32 s, 158 quadros. Começa em **54,28 s**. |
| `GoX-Escolhas-tela-cheia-padrao-GOX-inicio-54s28.mov` | Motor GoX no estúdio azul escuro (01:40). Ele gostou, mas pediu o modo clean. |
| `…-v5-3D-sutil-…`, `…-v4-…`, `…-v3-…`, `…-v2-…` | Versões feitas fora do motor, reprovadas às 00:59. |
| `GoX-Escolhas-completo-motion-fundo-verde-v2.mov` | Faixa de 68,76 s em fundo verde com os 12 motions pequenos, no visual antigo de cartões claros. |

### Regras do Eduardo
- **00:59:** motion da GoX sai no motor e no padrão do motion GoX ([[gox-motion-franquias]]). Cartão branco no estilo Apple e 3D feito à parte não valem.
- **01:47:** "gostei mas podia ser no modo clean e elementos demonstrativos com transição".
- **02:08**, sobre a prévia com etiquetas soltas: "interessante os elementos ilustrativos adicionais, só não achei bem aplicado no design. pode ser mais dinâmico e menos IA. colocar eles na composição, adicionar mais carros no cenário e melhorar a textura desse porsche".
  - **Regra que fica:** o elemento ilustrativo nasce da cena. Ele fica preso ao carro ou ao objeto 3D (haste até o teto, selo no cruzamento do X, pilha de moedas) ou cai no piso. Nada de etiqueta flutuando solta.
  - Cenário com mais de um carro.
  - Carro de destaque com bom contraste: 911 preto no estúdio claro. O prata no claro fica lavado.

### Modo clean do motor GoX (como foi feito)
**Host:** `sb3d/gx/run.html?clean=1`. Esse modo:
- carrega `motionlib/engine_clean.js`;
- usa `plates_clean/`;
- injeta uma folha de estilo clean no shadow root e acrescenta a classe `clean` ao quadro.

**`engine_clean.js`** é uma cópia do `engine.js` com estas trocas:
- **Ciclorama 3D:** o desvanecimento do alto da parede e o tampo passaram para claro (#f0f3f8); a cor de fundo do renderizador ficou #e9edf3.
- **Piso:** cores #d9dfe8 e #c6ced9, rugosidade quase sem variação (`.97+.06*rough`) e reflexo a 45% (sem isso o piso parecia neve).
- **Ambiente de reflexo:** a sala ficou #5d6676 e o chão #353b45, para dar contraste à lataria.
- **Luz hemisférica:** clara.

**`plates_clean/`:** `studio.jpg` e `studio_wall.jpg` foram refeitos por remapeamento de luminância. Os fachos viram luz branca sobre o degradê #f2f5f9 → #d3dae6.

**Folha de estilo clean:**
- texto #13263F, destaque #2F6FB3 e dourado #A3864A;
- X vazado em #2F6FB3;
- logotipo, contador, cortinas de transição, textura de ripas (invertida), névoa e piso claros;
- etiqueta dourada do motor (`.swrap .sbox`) em vidro branco.

**Elementos ilustrativos** ficam em `sb3d/gx/demo.js` e são posicionados com `CARREAL.projNow`. Os carros extras são `CARREAL.actor`, com `vis` acertado antes do `seek`.

### Tela cheia clean (54,28 a 60,60 s)
**Cena 1, `unit` (receita 3D do motor):**
- Título: olho "a conta"; "Rende mais que / **o dobro do CDI.**".
- Frota de nove 911 no piso. Cada carro ganha um aro dourado e manda um pulso para a pilha de moedas, que cresce.
- Etiqueta presa ao topo da pilha: "até 2,5% ao mês" (`tag`).

**Cena 2, `xreveal`:**
- O X vazado se desenha em azul.
- No cruzamento do X entra o selo verde com escudo; o visto se desenha e uma onda se abre (3,02 a 4,14).
- Título: "Uma empresa autorizada / **pela CVM.**".

**Cena 3, `title`:**
- O 911 preto entra rodando. Um 911 prata (x -3,7, z -8,0) e um branco (3,9, -9,6) entram atrás, em 4,30 e 4,52.
- Título: "Você não precisa / **abrir uma loja.**".
- A etiqueta "loja física" entra em perspectiva, é riscada em 5,12 e tomba para o piso.
- A etiqueta dourada "a sua franquia" fica presa ao teto do carro de destaque por uma haste (a partir de 5,55).

O vídeo é definido em `esc5/vdef.json` e renderizado por `esc5/renderc.py`: dois processos, cerca de 25 min para os 158 quadros em 4K.

**Envio:** HEVC 4:4:4 de 10 bits com CRF 6 (106 MB), dividido em partes, juntado no Mac com o md5 conferido e convertido em ProRes no Mac.

### Como rodar o motor fora da biblioteca
- **Arquivos:** os do motor vêm do artifact do Modelo de Design (https://claude.ai/artifact/3PpVtmbLF2osNygYD8tNSM, pasta `motionlib/`).
- **Fontes:** Outfit, Inter e Michroma, do `@fontsource`.
- **Resolução:** `GXSCALE=2` para 4K.
- **Montagem:** `GoxMotion.build(v,{frame,cap:false,look:'real',plates,beam})` e depois `GoxMotion.seek(t)`.
- **Tempo preso à fala:**
  - `v.off=0`;
  - `hold:-9` em cada cena;
  - `cues` e `tr` dentro de cada cena;
  - carro da cena com `tinta` (preto, prata ou branco).

## Os 12 motions da faixa (visual antigo de cartões claros)

| # | Tempo (s) | Fala | Motion |
|---|---|---|---|
| 1 | 2,14 a 5,86 | "duas escolhas… cobram muito caro" | "Escolha 1" e "Escolha 2" + "custa caro" |
| 2 | 6,22 a 8,76 | "deixar no banco… é seguro" | "1 · Deixar no banco" + "Seguro ✓" |
| 3 | 12,92 a 15,56 | "antes do imposto… não trabalha" | "Antes do imposto", "Não perde ✓", "Não trabalha ✕" |
| 4 | 16,02 a 20,3 | "abrir uma franquia… no papel rende mais" | "2 · Abrir uma franquia" → "Na realidade…" |
| 5 | 21,6 a 25,3 | "todos os dias às 7 horas" | Dias da semana → despertador "07:00" |
| 6 | 27,5 a 29,2 | "não tem uma franquia, tem um emprego" | "Franquia" riscada → "Emprego" |
| 7 | 29,42 a 34,08 | "terceira opção… renda passiva" | "1 Banco ✕", "2 Franquia ✕", "3 ?" → "Renda passiva" |
| 8 | 34,62 a 41,92 | "você investe… todos os meses" | Passos → "Recebimento · Mês 1, 2, 3 ✓" |
| 9 | 41,98 a 46,8 | "cliente, contrato, gestão, operação" | Lista marcando os itens + "Tudo fica com a GOX" |
| 10 | 52,9 a 54,5 | "já fez a conta… é isso mesmo" | "Já fez a conta?" → "É isso mesmo ✓" |
| 11 | 54,28 a 60,6 | "dobro do CDI… CVM… sem abrir loja" | Tela cheia (clean, ver acima) |
| 12 | 60,62 a 68,76 | "terceira opção foi aberta… comente GOX" | Cadeado abrindo; comentário "GOX"; "Meu time entra em contato" |

**Pendente:** os motions pequenos (1 a 10 e 12) ainda não estão no padrão GoX. Falta o Eduardo dizer se quer refazer.

### A confirmar com o Eduardo
- **"Autorizada CVM":** conferir se a GoX tem mesmo essa autorização.
- **"Mais que o dobro do CDI":** só vale no topo da faixa (2,5% × 1,1%).
- **"até 2,5% ao mês"** na pilha de moedas.

## Código e transferência (sessão)
**Código:**
- `sb3d/gx/`: o motor GoX, com `run.html`, `demo.js`, `motionlib/engine_clean.js` e `plates_clean/`.
- `esc5/`: a definição e os scripts de render.
- `sb3d/esc*.html`, `cdi3d.html` e `cvm3d.html`: versões superadas.

**Render:** servidor http na porta 8766, na pasta `sb3d`, com SwiftShader.

**Envio para o Mac:**
- partes de 24 MB, com 16 bytes de prefixo;
- juntar com `tail -c +17` e conferir o md5;
- o ProRes é gerado no Mac.
