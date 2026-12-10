# GOX · Institucional em formato trailer

Doc: https://claude.ai/artifact/2ENDcnANZEQFC1Gm9a3shj ("GOX · Institucional em formato trailer"). Abas:
- **"Plano do restante (beta 12/11)"** (a primeira): mapa dos buracos do beta, ideias por trecho, lista de captação, referências e decisões.
- **Plano:** referência decupada, abertura em camadas, trilha e som, decisões, roteiro v3, direção, fotografia, produção.
- **"Prompts dos takes":** v3 no topo; os prompts da v2 ficam guardados.

## Beta de 12/11, 19h54 (`institucional_GOX_-_BETA.mp4`, 1:05)
Montado pelo Eduardo, com a narração v6 (já com o CTA).

**Buracos (tempo no beta):**
- **A, 22,6–24,4:** "Mas ter um carro de luxo continua igual".
- **B, 32,6–42,5:** logo, Thiago e "de um lado / do outro".
- **C, 44,4–53,9:** cliente escolhe, capital viabiliza, 64 carros e 85 na fila.
- **D, 56,4–63,6:** "próxima forma" e "décadas para mudar" (museu).
- **E, 64,1–fim:** CTA.

**Tempo:** no beta as falas estão cerca de 9 s mais tarde que na v5 ("A GOX conecta" em 42,90 contra 34,08), e a diferença muda ao longo do filme. Os textos precisam ser reexportados no tempo do beta.

**O Eduardo capta:** frota, carros rodando, carros disponíveis e Thiago (recomendado), além das gravações de tela do app.

**Ideias recomendadas:**
- **A:** showroom de 1956 (arquivo).
- **B:** Thiago real entrando na loja; tela dividida (motorista à esquerda, investidor à direita) que se fecha no halo.
- **C:** cards do app dentro do halo; mosaico 8×8 de 64 carros reais; lista de espera com nomes borrados e contador até 85.
- **D:** museu branco com os objetos da abertura e uma fileira de carros por década (referências: Museu Mercedes-Benz e Museu Porsche, Stuttgart); final com o Cayenne N5 na plataforma.
- **E:** CTA entregue; falta o site.

**Decisões pendentes do Eduardo:**
- Museu: refazer com IA (7.040 créditos em 720p) ou usar N4/N5 como estão.
- Thiago: gravar ou usar IA (2.640 créditos).
- Site do CTA.
- CTA "Seja um franqueado" num filme que fala com quem tem capital.

## Modo de trabalho
- O Eduardo monta no Premiere.
- A entrega é material bruto por bloco: voz por frase, takes por fala, LEIA-ME com a montagem.
- Tudo vai para o Mac em `institucional-16x9/trailer/v3/` e também em zip no chat.
- **Arquivos com transparência para o Premiere:** ProRes 4444 com alfa pré-multiplicado (RGB preto onde é transparente; `premultiply` no ffmpeg, `-vendor apl0`). Com RGB branco no fundo transparente, o Premiere mostra tudo branco.
- **Letras:** Manrope SemiBold, com o movimento medido quadro a quadro na referência (`scratchpad/tx/textanim.py`).
- **Tempo das palavras:** pegar pela forma de onda (energia), não só pelo Whisper; o Whisper small chegou a errar 0,3 s.

## Entregas de 12/11
- **`abertura-intro/`:**
  - logo GOX com efeito de TV (só escrita e só ícone);
  - evolução do Homo sapiens em 4K;
  - letras da intro no tempo da voz (`texto/`).
- **`GOX-carros-antigos-arquivo/`:** 25 takes de época em domínio público (Ford T, Chevrolet 1953 e 1955, Mustang 1964).
- **`GOX-bloco2-arquivo/`:** 16 takes dos filmes de vendedores Trader Thorne (Ford, 1956) e Hired! (Chevrolet, 1940), mais a voz por frase.
- **`GOX-premiere-alpha-4k/`:**
  - textos 00–07 em alfa pré-multiplicado;
  - "Isso não mudou / em décadas." com a montagem rápida das décadas.
- **`GOX-bloco3/`:**
  - voz por frase;
  - textos "Até agora.", "A GOX conecta os dois.", "64 / 85" e "Não falta cliente / Falta capital";
  - halo (abre, loop de 12 s, expande para o branco);
  - CTA (tela final e voz);
  - narração completa v6 com o CTA.
- **Avulsos:**
  - take do mapa no celular (Magnific 6235567, 600 créditos);
  - Tap to Cash melhorado em 1080p.

**Créditos:** a voz do CTA custou 26.

## Referência e estrutura
- **Filme-manifesto do app Sol (1:44):**
  - glitch;
  - tese;
  - categorias;
  - arquivo com legendas;
  - "Until now." em preto;
  - logo;
  - produto no halo (64–87 s);
  - museu (88–97 s);
  - chamada em fundo branco (98–104 s).
- **Trilha:** 3 músicas da Future Sound, a escolher pelo Eduardo.
- **Museu em 720p:** N4 (`3zqJcIjREY`) e N5 (`s7Bb3jwl8e`).
- **Regra da voz:** nunca cortar palavra.

## Pendências
- Trilhas.
- Licenças: GTA 6, Apple e Porsche.
- Planeta 3977786: aguardando ok.
- Prints e gravações de tela do GOX Partner.
- Site do CTA.
- Character sheet do Cauã e aditivo do Aceleraí (voz clonada).
