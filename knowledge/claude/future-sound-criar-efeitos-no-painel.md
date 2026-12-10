# Future Sound 1.26.0 · criar efeitos sonoros no painel do Premiere

12/11/2026. Pedido do Eduardo: "buscar no plugin o estilo de som de effects, ter a biblioteca organizada e poder gerar a
variação a partir da descrição… clique, botão, passagem de cena, carro, passos, detalhes… quero poder criar dentro do plugin".
Motor escolhido por ele: **IA no próprio Mac** (grátis por uso, instalação única).

## O que foi entregue
- Painel do Premiere **0.2.0** com abas **Trilha | Efeitos** (menu do Premiere passa a ser só "Future Sound").
- **Criar efeito**: descrição em português + estilo (14: clique, botão, notificação, teclado, passagem de cena, whip curto,
  impacto, subida, detalhe/brilho, carro, passos, glitch, câmera/foto, ambiente) + jeito (curto, longo, grave, agudo, seco,
  com eco, suave, forte; e metálico, madeira, vidro, plástico, digital, orgânico, cinema, retrô, desenho) + duração
  (0,2–11 s). "Criar 3 variações". O painel mostra o texto em inglês que o modelo lê e deixa editar.
- **Variar** qualquer som (biblioteca ou criado): na hora pelo ffmpeg (mais curto, mais grave, mais agudo, mais seco, com
  eco, invertido, mais forte, mais suave) ou com IA a partir do som (parecido = força 0,45; bem diferente = 0,75).
- **Biblioteca de efeitos** com busca em português (sinônimos → nomes em inglês dos packs) e filtro por uso (+ "Criados").
  Sem resultado: botão "Criar …" leva a busca para a descrição.
- **Na agulha**: o pico do som (impacto_t) cai na agulha, ou o começo (escolha no rodapé). Clipe "FX · nome" numa trilha só
  de efeitos (primeira trilha só com FX livre no trecho → trilha vazia destravada → trilha nova embaixo). Nunca na voz ou na
  música. Começo antes do zero é cortado, nunca o fim. "Desfazer" na barra de status tira o último. O "Desfazer" da trilha
  (FS · …) não mexe nos FX.
- Tudo que é criado vai para `Downloads/Future Sound/Efeitos sonoros/Criados/<nome do uso>/` (metadados em `.criados.json`:
  descrição, texto em inglês, semente, base, força) e aparece também na aba Efeitos do app.

## Motor (IA no Mac)
- **Stable Audio Open Small** (Stability AI, 341 M, até ~11,9 s, 44,1 kHz estéreo), rodado sem o pacote stable-audio-tools:
  `app/sfx_ia/` = dit.py + transformer.py vendorizados (MIT) + motor.py (T5-base, duração, VAE Oobleck e amostrador
  pingpong reescritos e conferidos número a número contra o original). Só torch, numpy, einops, safetensors, tokenizers.
- GPU do Mac (MPS) com `PYTORCH_ENABLE_MPS_FALLBACK=1`; se a GPU falhar, o pedido refaz no processador.
- Modelo baixado **só** quando o Eduardo clica "Instalar o gerador" e marca "aceito a licença" (2,6 GB, com retomada e
  sha256 de todos os 6 arquivos) em `~/Library/Application Support/VMF Ferramentas/modelos/stable-audio-open-small/`.
  Bibliotecas que faltarem (einops, tokenizers, safetensors) instalam no mesmo clique, pelo uv.
- Fonte dos pesos: espelho `joeriben/stable-audio-open-small` (byte a byte igual ao oficial, sem portão de login) + `google-t5/t5-base`.
- Modelo sai da memória depois de 15 min sem uso.
- **Licença** (Stability AI Community License): grátis para quem fatura < US$ 1 milhão/ano (somando o grupo); uso comercial
  pede registro grátis em stability.ai/community-license; acima de US$ 1 mi, licença Enterprise. "Powered by Stability AI".

## Rotas novas (app/efeitos_criar.py)
`GET /api/efeitos/gerador` · `POST /api/efeitos/gerador/instalar {aceito:true}` · `GET /api/efeitos/estilos` ·
`POST /api/efeitos/texto` · `POST /api/efeitos/criar` + `GET /api/efeitos/criar/<id>` · `POST /api/efeitos/variacao` ·
`GET /api/efeitos/buscar?q=&uso=&criados=1` · `GET /api/efeitos/som/<id>`. POST só com JSON (página no navegador não instala nada sozinha).
Host do Premiere: `FS_porEfeito`, `FS_tirarEfeito` (jsx/host.jsx).

## Testado (sandbox, sem Mac/Premiere)
- Geração real pelo servidor (processador da nuvem: 3 cliques em ~24 s; 3 passos de 1,5 s em ~76 s; no Mac com GPU deve ser bem menos).
- Painel em Chromium modo demonstração: 45 checagens (criar, variar, buscar, pôr na agulha, desfazer, instalar com licença,
  larguras 320/360/420/600/980 sem sobreposição) + regressão da aba Trilha (montar e aplicar).
- host.jsx contra um Premiere simulado: 16 checagens (escolha da trilha, pico na agulha, corte do começo, desfazer, trilha travada).

## Pendente / a conferir no Mac
- Instalar o painel (instalar_mac.command, ele mesmo) e testar num projeto de teste.
- Primeiro "Instalar o gerador" no Mac (rede, uv, torch do app) e o tempo real de geração na GPU.
- Ouvir os resultados por estilo e ajustar os textos-base dos estilos se algum vier fraco.
