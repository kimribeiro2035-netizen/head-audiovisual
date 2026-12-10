# Réplicas dos sites dos criativos (estudo interno)

Réplicas de uma página dos sites usados nos criativos de venda de sites. Todo o texto está em português. São páginas privadas, só para estudo, e não devem ser usadas em anúncios.

| Site | Link |
|---|---|
| Unseen Studio | https://claude.ai/artifact/4sdYNy6jqtPBthFxbZBWAg |
| Engaged | https://claude.ai/artifact/QCB1QW8armNSPq13xMNhz5 |
| BTC Market | https://claude.ai/artifact/QiU598dyjBjzHjzquiMEQB |
| Cedro | https://claude.ai/artifact/MmVymUz6rn1pTiPCEuSRwH |
| Travel Globe | https://claude.ai/artifact/BdzM61e93GY8E5fXk6SNar |
| Campty | https://claude.ai/artifact/JxeAUjjswRGY4EVgBcjY8p |
| Fxology | https://claude.ai/artifact/1edj4FeBGFekBxmmfp9Mth |
| Cybertruck (antes Mustang) | https://claude.ai/artifact/QHSEa41M8emTVBHF6dFVHr |
| FXIFY Futures (QClay) | https://claude.ai/artifact/KLqBqXwZERCiY3yNpbnKXq |
| MachinaFusion | https://claude.ai/artifact/5qePmC2oohU7VgJEREKcug |
| TIDY | https://claude.ai/artifact/TxSoj7oki3fWVctKA2G22M |
| FXIFY Plano Starter | https://claude.ai/artifact/G8Y28eT7QyiMk7NKe6TSYA |

Ainda faltam duas: Lifemed e Noomo.

O site automotivo usa o vídeo da Cybertruck enviado pelo Eduardo (16/11), tocado quadro a quadro pelo scroll (121 frames webp), com copy da Cyberbeast (857 cv, 0–96 km/h em 2,6 s, reboque de 4.990 kg, ~515 km). A marca no topo é neutra ("GARAGE°").

## Método de comparação (16/11)
O Eduardo apontou que faltava muito para as réplicas ficarem iguais às referências. A partir daí, cada site passa por duas comparações antes de ser entregue:
1. **Intro:** frames da referência a cada 0,25–0,5 s (com recorte no site) × réplica gravada com relógio congelado (Playwright clock + `currentTime` das animações CSS/SVG), nos mesmos instantes. Prancha lado a lado REF × RÉPLICA.
2. **Scroll inteiro:** 12 frames espalhados por todo o vídeo da referência × 12–20 capturas da réplica do topo ao rodapé. Confere ordem das seções, seções faltando, composição e animações de scroll.

Lições:
- Começar pela primeira dobra real do vídeo. No Fxology faltava a dobra inicial inteira.
- Quando a referência tem 3D de verdade, usar three.js em vez de imagem parada: o globo low-poly girando no Travel e a fita de dominós no TIDY.
- Composição de imagem errada (close × plano aberto) pesa mais que qualquer detalhe: regenerar a imagem no enquadramento da referência (Unseen, Mustang, FXIFY Starter).
- Transições da referência quase sempre são um palco fixo (sticky) com o scroll dirigindo a animação: projetos do Unseen, cases do Engaged em profundidade, globo do Travel voando até os resultados, orbe → cristais no Cedro.
- Conferir as seções que faltam: FXIFY Futures e FXIFY Starter não tinham "como funciona", vantagens e FAQ; Fxology não tinha FAQ.
- `mix-blend-mode` não funciona dentro de elemento com `will-change`/`sticky` sem fundo; colocar o blend no wrapper, usar máscara radial ou dar fundo ao sticky.
- Encaixe de tela em mockup (celular/notebook) deve usar `offsetWidth`, nunca `getBoundingClientRect`, para não errar quando o elemento está no meio de uma animação.
- Em elemento `position:sticky` com `display:grid` dentro de bloco, definir `width:100%`; senão ele pode ficar com largura zero.
