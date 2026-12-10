> **Substituído** por `vmf_motor_montagem-ao-vivo_kits-site-crm-automacao_camera-viva-texturas_plano-json_2026-12-05` (câmera viva e texturas).

# VMF · Motor Montagem ao Vivo · kits site, CRM e automação · plano JSON (05/12/2026)

Um motor só, com três kits. **O kit guarda o molde (os 7 tempos, câmera, efeitos); o plano guarda todo texto, imagem e cor.** Nova peça = novo plano, sem mexer no código.

```
planos/<peça>.json ──► <kit>.html + <kit>.js + plano.js ──► render.py ──► MP4 4:5
```

## Kits
| Kit | Monta | Veio de |
| --- | --- | --- |
| `site` | página: topo, título, texto, botão, objeto 3D, cards, rodapé | `pecas/luna_motion_montagem-site-padaria/codigo_..._v3` |
| `crm` | funil: colunas, leads em leque, automação ligada, lead novo anda até o fim | `pecas/luna_motion_montagem-crm-funil-instagram/codigo_..._v1` |
| `automacao` | fluxo: nós, fios, selo "Fluxo válido", pulso acende cada passo | `pecas/luna_motion_montagem-automacao-resposta-na-hora/codigo_..._v1` |

## Como fazer uma peça
1. Copie o plano do kit (`planos/luna_site_padaria.json`, `luna_crm_funil-instagram.json` ou `luna_automacao_resposta-na-hora.json`).
2. Em `textos`, troque só os valores. A chave é o texto do molde; o valor é o texto da peça. Ex.: `"Ana Souza": "Júlia Alves"`.
3. `imagens` troca avatares e ícone; `cores` troca a cor de cada cursor; `acento` troca a cor de destaque.
4. Conferir: `python3 render.py planos/<peça>.json frames saida/ 1.0,4.6,7.4,8.8`
5. Vídeo: `python3 render.py planos/<peça>.json video peca.mp4 4`. Som: `python3 <kit>_som.py` e juntar com ffmpeg.
6. Preparar uma vez: `npm i gsap three` e `pip install playwright numpy pillow`. `CHROME=<caminho>` se o Chromium não estiver em /opt/pw-browsers.

## Kit novo
O chat que cria uma superfície nova entrega o código da peça (index.html, main.js, style.css, som.py). O CIO roda:
`python3 kit_para_plano.py <pasta do código> . <nome do kit> <nome do plano>`
O conversor tira os textos, imagens e cores para o plano e corrige a âncora dos cursores.

## Conferido (05/12)
- Os 3 planos refazem as peças originais: 12 quadros comparados, diferença só no tremor dos cursores (agora fixo por nome) e nos cursores que iam para o canto.
- Plano de teste `planos/luna_crm_clinica-estetica_teste.json` (outra clínica, outros leads): `folha_luna_crm_clinica-estetica_teste.jpg`.

## Corrigido em relação às peças
- Cursor no canto (0,0) quando o texto do elemento é reescrito (ex.: endereço que vira o domínio, botão que vira "Aprovado ✓"). Estava no site v3 em 8,8 s (Luna). A âncora agora volta para o elemento antes de medir.

## Limites
- Só 4:5. Tempos do molde fixos em cada kit; o som não lê o plano.
- Texto igual em dois lugares usa a mesma chave (no CRM, "Instagram" é título e etiqueta).
- Quantidade de cards, colunas e nós é a do molde.
