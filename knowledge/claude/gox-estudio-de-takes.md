# GOX · Estúdio de Takes (20/10/2026)

Pedido do Eduardo, 20/10, 21:13: ele quer uma ferramenta de geração de takes dentro do chat do institucional. A ideia é ele mesmo posicionar a câmera, fazer o movimento e gerar o vídeo, para institucionais, para uso na loja e para textos da loja a partir de um brief de copy. No mesmo pedido ele disse que:
- falta transição pelo movimento;
- quer uma versão mais de cinema: lenta, com detalhe de carro;
- o take final estava baixo demais e a câmera deveria subir no mesmo eixo, como uma grua.

## Página
- Link: https://claude.ai/artifact/6rzzuTeqtfcvf3mTkcxxDG (privada do Eduardo até ele compartilhar).
- Base: a página GoX Loja Externa 3D (FbmoS21X1CMTTtCeo3ZJEg), versão com a loja do kit (`modelos/loja-gox.js`). Os carros foram copiados de lá no servidor. O código no ar é a página do terreno com:
  - `if (window.__manual) return;` no `frame()`;
  - `__gox.pv` no fim do módulo, com `shot`, `camera`, `controls`, `scene`, `renderer`, `THREE`, `touch`, `shadow`, `resize` e `state`;
  - o palco (`#stage`) e o painel (`#studio`).
- Capacidades: `db` (coleção `takes` e documento `sequencias/atual`), `downloads` (mp4) e `sample` (copy).

## O que faz
- **Take:**
  - posições da câmera A, B, C… (Catmull-Rom com velocidade por comprimento);
  - lente em mm full frame (36 mm no lado maior);
  - duração e velocidade (constante, suave, acelera ou desacelera);
  - luz: dia, fim de tarde (o mesmo `dusk.js`) ou noite;
  - formato 9:16, 16:9, 4:5 ou 1:1, com trânsito liga/desliga;
  - movimentos prontos a partir do quadro atual: aproxima, afasta, grua sobe e desce, travelling, órbita e inclina;
  - teclas W A S D Q E para andar com a câmera.
- **Gerar vídeo:** quadro a quadro, com WebCodecs H.264 e mp4-muxer 5.2.2, em 1080 ou 720 p, 24 ou 30 qps, com motion blur 180° (dois subquadros). Depois aparece o botão Baixar.
- **Biblioteca:** os 22 takes externos do vídeo (`takes_gox.json`, amostrados de `reel169.py`) e os takes salvos no banco. Inclui "Torre · grua sobe (final novo)", que é a correção do take final.
- **Sequência:** takes em ordem, com texto por take, estilo Franqueado GOX (Urbanist) ou Go-X (Hanken Grotesk), corte seco ou fusão. Há prévia e vídeo da sequência.
- **Copy:** a partir do brief, o Claude escreve um texto por take da sequência, seguindo as regras de marca e compliance. Não inventa números e não usa travessão.

## Limites conhecidos
- Gerar vídeo exige Chrome, Edge ou Safari 17+.
- Na sequência, a luz é uma só, a do editor.
- Os takes do interior (página GOX Loja 3D, carros do showroom trocados) ainda não estão na ferramenta.
- A zebra da rotatória continua na cena.

## Código (scratchpad da sessão)
`estudio/`: `studio.js`, `studio.css`, `studio.html`, `api.js` e `build.py` (monta a partir da página do terreno lida do artifact; `build.py local` gera `test/` com three local). Publicação em duas partes por causa do limite de 64 MB por publicação.
