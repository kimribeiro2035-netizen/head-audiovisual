# Página Future Glass (produto VMF) · Liquid Glass

## Versão 4 (03/12/2026, 05h55): vídeos dos demos e tipografia Apple
- **Pedido do usuário:** a qualidade dos cards de vidro ao vivo estava "horrível" e precisava ficar igual ao site. Também pediu que a tipografia fosse "totalmente Apple", porque Glass é muito Apple.
- **Descoberta:** o site da referência não roda o vidro ao vivo nesses cards. Ele mostra vídeos em loop de 720×900 gravados com o render do próprio plugin (`render/render-page.mjs`), em close e com fundo fotográfico (`web3d/beispiel-navbar-hintergrund.js`).
- **Feito:**
  - 17 vídeos gravados com o render do plugin: 5 de navegação (tube claro, tube escuro, capsule, header, tab), 4 de botões (claro, escuro, reto, cinco cores), 5 de ícone com a marca (Deep Lens, Clear Tile, Prism, Ink, Pebble) e 3 de fluxo (pour, button, wall). Todos em 720×900, 24 fps, 7 a 8 s, H.264 crf 21, de 250 KB a 2,9 MB, 19 MB no total;
  - os rótulos foram traduzidos para PT (Início, Explorar, Estúdio…; Foco, No ar, Descanso), o ícone leva a marca Future Glass e o card do botão traz "Feito em vidro.";
  - os cards agora são `<video>` que só carrega quando aparece na tela e pausa quando sai; os chips de variação trocam o vídeo;
  - o vidro ao vivo continua no herói, na demo, no 3D, na lente sobre o site, nos reels e no pedido. As bibliotecas de fluxo, navegação, botões e ícone saíram da página.
- **Tipografia Apple:**
  - a pilha de fontes começa em `-apple-system` / SF Pro Display / SF Pro Text, então em iPhone e Mac aparece a fonte real da Apple. Em outros aparelhos cai na Inter e na Inter Display, embutidas em subconjunto latino (licença OFL);
  - títulos em peso 600 com tracking -0,028 a -0,03em; corpo em 17 px/1,47 com -0,022em;
  - texto #F5F5F7, secundário #A1A1A6 e terciário #6E6E73;
  - as etiquetas em mono maiúsculo viraram sans em caixa normal; Nunito e Plus Jakarta saíram.
- **Publicado** no mesmo link privado, versão `1796288136-1d0a`.
- **Fica em PT:** os textos dentro dos vídeos não mudam quando a página está em EN.

### Lições (versão 4)
- Para gravar sem GPU, `render-page.mjs` foi copiado para `/home/claude/rfg` e ajustado:
  - Chrome do sistema rodando com llvmpipe;
  - `getParameter` mascarado, porque a nav e os outros recusam renderizador de software (`/swiftshader|llvmpipe|software/`);
  - novas opções `--dpr`, `--vf` e `--crf`;
  - `setDefaultTimeout(600000)`.
  O plugin original não foi alterado.
- O H.264 exige altura par. A nav foi gravada em 1280×900 com dpr 1,25 (1600×1125) e cortada no próprio render para 720×900 (`--vf crop`).
- Tempo por quadro sem GPU, em 720×900: nav ≈ 0,8 s, ícone `quality=high` ≈ 1,4 s (ultra ≈ 2,7 s), fluxo ≈ 3,4 s, botões `quality=high` ≈ 1 s. Os botões em `ultra` estouram o limite de screenshot.
- No pôster do ícone, usar o quadro de 3 s, porque o primeiro quadro é a intro sem o vidro.

## Versão 3 (03/12/2026, 04h): marca Future Glass e link privado
- **Logo recebida às 04h05:** placas de vidro azul-violeta e a palavra "future gass" em minúsculas arredondadas. O usuário confirmou que o nome é **Future Glass** (a imagem tem o L faltando; a logo original ainda precisa ser corrigida).
- **Link privado (só o dono vê até compartilhar):** https://claude.ai/artifact/U9arDeDVj5GbwFeNgCm2fB (slug `dbd98dcd-281f-45fd-bec4-15c1d3b9a17a`).
- **Marca aplicada:**
  - cores: fundo #050410, ação em degradê #B9C4FF → #7C6CFF → #5B2BD0 com texto branco, acento #8B7CFF, azul #688AFD;
  - fundos de vidro `fg-violeta` e `fg-azul`;
  - ícone de vidro com as duas placas da marca em SVG.
- **VMF continua como dona:** "Um produto VMF", "feito pela VMF", seção "Mais da VMF".
- **WhatsApp:** link comum (o visualizador bloqueia `window.open`), só com a caixa de aceite marcada.
- Arquivos de trabalho na sessão: `/home/claude/vmf-lg` (fonte) e `/home/claude/dist/future-glass` (fontes embutidas).

### Lições (versão 3)
- `VPGlassNav.destroy()` apaga a `class` e o `style` do `<nav>`. Achar o elemento por atributo.
- `VPGlassIcon.destroy()` perde o contexto WebGL: trocar o canvas por um clone. Fluxo, 3D e reel reaproveitam o canvas; não chamar `loseContext` neles.
- Em `file://`, o Chrome bloqueia fonte por CORS: as fontes vão embutidas em base64 no CSS.

## Versão 2 (03/12/2026): recriada com o plugin 1.7.2
Recriada do zero seguindo o site da referência (15 seções). A engenharia reversa está em `claude/engenharia-reversa-agentic-liquid-glass.md`.

### Decisões
- Fundos próprios registrados em tempo de execução no `GL_HINTERGRUENDE`, sem mexer no plugin. As cores em `farben` são hex/255, **sem** conversão linear.
- Sem preço "de" riscado (CDC art. 37). O pedido vai para o WhatsApp depois da caixa de aceite.
- PT/EN pelo botão ou `?lang=en`.

### Pendências
- Número do WhatsApp em `vmf.js` (`const WHATSAPP`).
- Preço real (`PRECO`/`PARCELA` em `vmf.js` e o FAQ). Hoje: R$597 / 12x R$53, não confirmado.
- Corrigir "gass" → "glass" no arquivo da logo.
- Licença do plugin: a pasta não vai para repositório público e o ZIP não vai para terceiros.

### Lições (versão 2)
- Neon Lens do 3D vem com `backdropTilt: 15`. Para lente sobre um site: `backdropTilt: 0` e largura `2 × (câmera + backdropDistance) × tan(fov/2) × aspecto`.
- `VPGlassToggles` precisa do container com `position:absolute!important; width/height 100%`.
- `VPGlassIcon`: passar o logo no construtor.
- Teste sem GPU: `?teste=1`; screenshot com 150 s de limite; rolar com `behavior:"instant"`.

## Versão 1 (27/11/2026)
Primeira página no plugin 1.5.0, com a marca VMF. Lições que continuam valendo: conferir NaN no `scene: { offset }` do 3D; `lg.render()` devolve o quadro inteiro; em headless sem GPU a biblioteca 2D cai no CSS de propósito.
