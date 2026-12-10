# GOX · fotos externas em lote, sem personagem (07/10/2026)

## O que saiu
30 imagens de referência da loja externa: os **15 pontos externos** do GOX Estúdio 3D, cada um no enquadramento-padrão dele, **sem personagem**, 9:16 em 1440 × 2560, em duas luzes (dia e noite). Vai junto um `prompts.txt` com o prompt de cada imagem, no formato que a ferramenta já gera.

Pontos incluídos (numeração da ferramenta): 1 fachada, 2 musas, 3 contêiner, 4 entrega, 5 chegando, 6 vitrine, 8 torre, 9 recarga, 10 posto, 11 saída, 12 alça, 13 R. Musas, 14 vaga, 15 fundo, 16 fundo2. Ficaram de fora os dois pontos internos: 7 (portão do showroom, `dentro: true`) e 17 (dentro da loja).

Em todas, o carro é o 911 amarelo embutido na página — os arquivos da frota não foram baixados, então cada ponto caiu no carro padrão. Isso deixou a série coerente: mesmo carro em todos os ângulos.

## Como foi feito (vale repetir)
Clicar na ferramenta pelo navegador não funcionou: o artefato roda dentro de um iframe de outra origem e os cliques sintéticos da extensão não chegam nele. O caminho que funciona é rodar a própria página aqui dentro:

1. `Artifact` com `action: "read"` no artefato (`claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg`) — salva o `index.html` inteiro em disco.
2. O `importmap` aponta para o jsdelivr, que o proxy bloqueia. Trocar por cópias locais: `npm install three@0.160.0` e apontar `three` → `./vendor/three.module.js`, `three/addons/` → `./vendor/addons/` (precisa de OrbitControls, BufferGeometryUtils e GLTFLoader). Tirar também o `<link>` do Google Fonts.
3. Servir com `python3 -m http.server` (módulos ES não carregam em `file://`) e abrir no Chromium do Playwright com `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`.
4. A página expõe `window.__gox.foto` com a API inteira: `open()`, `setPonto(i)`, `setCena(id)`, `set({...})`, `render(w, h)` → canvas, `prompt()`, `state()`, `pontos`, `solo`.

O laço é: `open()` → para cada ponto, `setPonto(i)`, depois `set({ fig: false, fmt: '9:16', tam: 1440, noite })` — nessa ordem, porque `setPonto` chama `setCena`, que reescreve `st.fig` a partir do ponto — e então `render(1440, 2560)` e `toDataURL`. Sai direto em arquivo, sem caixa de download.

Os arquivos de modelo dos carros (`modelos/*.js`, uns 70 MB no total) não são necessários: o 911 leve está embutido no HTML e a cena degrada sozinha sem o resto da frota. O ambiente fica em `/home/claude/GOX_ESTUDIO` (`shoot.js` é o roteiro).

## Para que servem
São o `<<<image_1>>>` dos prompts de geração: estrutura, letreiro, marcação de piso e enquadramento travados. O `prompts.txt` já traz o texto correspondente a cada uma, com a lista de proibições (nada de outros carros, nada de gente, nada de texto sobreposto, nada de mudar o ângulo).

## Pendente
Os 9 enquadramentos só do carro (`SOLO`: 3/4 de frente, de lado, 3/4 de trás, de frente, de trás, rasante, do alto, roda, farol) podem sair do mesmo roteiro por `setCena(id)`, se forem úteis. Para variar o carro por ponto, baixar `modelos/frota-lo.js` (3 MB) do artefato.
