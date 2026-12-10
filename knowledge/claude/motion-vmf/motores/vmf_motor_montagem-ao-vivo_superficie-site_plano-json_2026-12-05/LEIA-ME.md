# VMF · Motor Montagem ao Vivo · superfície site · plano JSON (05/12/2026)

> **Substituído** em 05/12 por `motion-vmf/motores/vmf_motor_montagem-ao-vivo_kits-site-crm-automacao_plano-json_2026-12-05/` (site v3 + CRM + automação). Esta pasta fica só como histórico.

O passo 1 do desenho `motion-vmf/motor-montagem-ao-vivo_desenho-universal_2026-12-05.md`. O código do anúncio Luna "gatinhos montando o site" (final limpo com motores) virou motor: **o conteúdo sai do plano JSON, e o código não muda entre peças.**

```
plano.json ──► index.html + main.js (molde de 7 tempos, câmera, efeitos) ──► render.py ──► MP4 4:5
```

## Rodar
1. `npm i gsap three` nesta pasta e `pip install playwright numpy pillow`.
2. Quadros para conferir: `PLANO=planos/<plano>.json python3 render.py frames <pasta> 1.0,4.5,7.6,11.4`
3. Vídeo: `PLANO=planos/<plano>.json python3 render.py video video.mp4 4` (4 subquadros de borrão, ~2,4 s por quadro).
4. Som: `python3 som.py` (pilha do Córtex, -14 LUFS) e juntar com ffmpeg (ver o LEIA-ME do código original).
5. `CHROME=<caminho do chromium>` se não estiver em /opt/pw-browsers.
6. Ao vivo no navegador: abrir `index.html?plano=planos/<plano>.json` num servidor local.

## O plano (campos)
| Campo | O que é |
| --- | --- |
| `duracao`, `formato` | 13 s, 1080×1350 (só 4:5 por enquanto) |
| `marca` | acento (cor), ícone, nome, botão da assinatura, "A Luna quer" |
| `pedido` | o que a pessoa pediu e o avatar dela |
| `agentes` | lider, titulo, texto, botao, cards, voce: nome, avatar, cor; `pilula` (ex.: gatos) e `camadas` |
| `superficie` | tipo `site`: endereços (teste e no ar), moldura, marca do site (`<em>` na palavra de destaque), links, selo, título em 4 partes (a 2ª ganha o cometa, a 4ª o anel), fontes, texto, botão, 3 cards, rodapé, prova (o aviso depois do clique), herói |
| `superficie.heroi` | `pao` (o pão 3D) ou `esfera` com `cor` (objeto genérico do produto) |
| `aprovacao` | o que o líder pede para publicar |
| `falas` | o que cada cursor diz, em ordem; `{n}` e `{pilula}` viram "5 gatos" |

## Planos prontos
- `planos/luna_site_padaria.json`: refaz o anúncio dos gatinhos. Conferido: 6 quadros comparados com o código original, diferença média de 0 a 1,2 em 255, só no tremor dos cursores (agora fixo por nome).
- `planos/luna_site_pilates_teste.json`: outro negócio, herói esfera. Prova de que o plano troca tudo. Folha: `folha_luna_site_pilates_teste.jpg`.

## Corrigido em relação ao código do anúncio (os dois defeitos estão no vídeo final limpo)
- Cursor pulava para o canto (0,0): da Pipa de 4,25 a 5,85 s (âncora no caret escondido) e da Luna de 8,1 a 9,1 s (âncora no endereço, cujo texto é reescrito e apaga a marca). Agora a âncora volta para o elemento quando o texto muda e a Pipa segue o fim do título.
- Tremor dos cursores era aleatório a cada render: agora o mesmo plano dá o mesmo filme.

## Limites
- Só a superfície `site` e só 4:5. Próximas: CRM e automação (o chat da animação está montando o kit do CRM).
- Título sempre em 4 partes; 3 cards; tempos do molde fixos no main.js.
- O som (`som.py`) tem os tempos do molde de 13 s; não lê o plano.
- Agentes da marca Luna (gatos). Outra marca: troque os avatares no plano.
