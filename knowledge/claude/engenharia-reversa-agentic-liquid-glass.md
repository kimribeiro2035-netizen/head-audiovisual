# Engenharia reversa: Agentic Liquid Glass (Vision Pictures)

Feita em 03/12/2026, a partir de https://visionpictures.net/p/agentic-liquid-glass (HTML, CSS, JS, telas em 1440 e 390 px) e do pacote comprado 1.7.2.
Doc completo: https://claude.ai/artifact/BJTCJo9PxzoCScGjLrwdbv

## Pontos principais
- **Jogada:** plugin de US$18,99 mostrado como US$48,99 ("61% off" fixo em todos os packs). Toda demonstração é feita com o próprio plugin ("Rendered with the pack"). O inimigo é o desfoque de CSS.
- **Carrinho:** 2 packs por no máximo US$28,99; 3 por US$34,99; cada pack a mais soma US$10. Os packs baratos entram pelo próprio preço. O Agentic Cutting fica fora da regra. Everything com 12 packs por US$98,99. Combos da Cyber Week até 07/12.
- **Cupons no HTML** (`data-codes`): GLASS35, INSIDER10, EXTRA7.
- **Estrutura (15 seções):** herói → demo de presets → vidro que escorre (1.6) → navegação, toggles e ícones (1.7) → 3D → vidro na web → como funciona → anúncios → presets → o que vem → antes de comprar → FAQ → manual → compra → mais packs.
- **Design:** fundo #070708, laranja #FF5A0A como cor de ação, ciano #7FE6FF como cor do produto, Geist e Geist Mono, largura de 1240 px, cantos de 20 px, botões em pílula.
- **Tecnologia:** HTML do servidor em alemão, com o inglês em `data-en`. O vidro da página é vídeo gravado, não WebGL ao vivo. Checkout pelo Stripe, métricas com Clarity e Vercel (só com consentimento), `noai`.

## Para a VMF
- Copiar o molde (prova pelo produto, inimigo lado a lado, selos de versão, bloco "antes de comprar", escada de preço, barra fixa no celular).
- Evitar o preço "de" fictício (CDC art. 37), os cupons no cliente e os ativos deles.
- **Pendência:** a página VMF de 27/11 (`claude/liquid-glass-pagina-vmf.md`) não tem as seções da 1.6 e da 1.7.

## Plugin
Reinstalado em 03/12 nesta sessão (`~/.claude/skills/agentic-liquid-glass`, 1.7.2). Continua valendo: a instalação fica só na sessão. O ZIP precisa ser anexado de novo em cada conversa nova.
