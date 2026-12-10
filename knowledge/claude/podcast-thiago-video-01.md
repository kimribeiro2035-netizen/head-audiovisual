# Podcast Thiago · vídeo motivacional 01: copy, voz, figurino e cenários 4K (13/11/2026)

**Formato:** corte de podcast 16:9 no estilo DeepStory.
- Duração de 15 a 40 s, com uma ideia só.
- Abre já falando.
- Tem frase-tese repetida, metáfora e fecho curto.

**Divisão de tarefas:** o Eduardo faz o figurino. Cenário, voz e copy ficam com o Claude.

## Copy 01 · "Compra caro e vende barato"
Aguarda aprovação do Eduardo e do Thiago.

Só usa um fato validado: "desde 2017 no mercado automotivo, comprando e vendendo carros" (vem da narração institucional). Não tem nenhum número de rendimento, preço ou promessa.

> Desde 2017 eu compro e vendo carro. E tem uma coisa que esse mercado me ensinou. Quem olha só o hoje compra caro e vende barato. Todo mundo quer saber quanto o carro vale agora. Pouca gente pergunta quanto ele vai valer daqui a três anos. E com você é igual. As pessoas vão te medir pelo que você tem hoje. O carro, a conta, o cargo. Ninguém mede o que você tá construindo. Então para de pedir que entendam o seu tempo. O seu processo, ele não precisa de plateia. Ele precisa de constância. Quem olha só o hoje compra caro e vende barato. Não faz isso com a sua vida.

- São 114 palavras.
- O jeito de falar dele (do guia de fala):
  - frases curtas;
  - encadeia com "E" e fecha com "Então";
  - repete o sujeito ("O seu processo, ele…");
  - enumera sem "e" ("O carro, a conta, o cargo").

### Alternativa B · "Quem tem pressa paga mais"
Cerca de 25 s.

> Carro bom não aparece quando você tá com pressa. Ele aparece quando você sabe esperar. E eu aprendi isso comprando e vendendo carro. Quem tem pressa paga mais. Quem tem pressa aceita qualquer coisa. Na vida é o mesmo jogo. A oportunidade certa, ela não tem cara de urgência. Então antes de decidir, pergunta: eu tô escolhendo, ou eu tô fugindo? Quem tem pressa paga mais. Sempre.

## Voz
As três tomadas estão no projeto "Podcast Thiago · Cenários". Todas usam Eleven v4 com a voz **Thiago GOX v2** (id 195012, source mine) e a tag `[native Brazilian Portuguese accent]`.

| Versão | Arquivo | Magnific | Notas |
|---|---|---|---|
| v1 | `voz_thiago_copy01_v1.mp3` | `w4hTFHQ7EI` | Tom calmo e reflexivo. **Reprovada pelo Eduardo: pausada demais.** |
| v2 | `voz_thiago_copy01_v2_corrida.mp3` | `SytcK3EUb8` | Frases ligadas por vírgula, no ritmo de conversa. |
| v3 | `voz_thiago_copy01_v3_energia.mp3` | `jUXGFNwLD0` | Frases ligadas do mesmo jeito, com mais energia. |

**Escolhida: v2** (Eduardo, 13/11). A v3 fala "vem de barato".

- Na transcrição de conferência da v1, "vende barato" saiu como "vem de barato". Conferir no ouvido.
- No vídeo, seguir o método aprovado em `claude/gox-clone-thiago-fase-4-video.md`:
  1. O áudio do clone vai como referência no Seedance.
  2. Depois, a voz do take passa pelo trocador de voz: speech-to-speech, Thiago GOX v2, similaridade 0,9, estabilidade 0,5.

## Figurino
Prancha feita pelo Eduardo: `thiago_prancha_blazer_navy_v1.jpg` (Magnific `EbzOELJuuO`).
- Blazer navy sobre suéter navy.
- Calça preta.
- Tênis branco.

## Referência de fala real do Thiago (jeito de falar, gestos e lip-sync)
Os vídeos vêm do teste da garagem (fase 4, aprovado em 09/11 e 12/11).
- Ficam no projeto do clone no Magnific (pasta `f201a82b…`).
- Não foram movidos, porque o Seedance aceita referência de qualquer projeto.

| Uso | Arquivo | Magnific | O que tem |
|---|---|---|---|
| **Lip-sync e jeito de falar (a que foi aprovada)** | `thiago_real_C2185_ref_rosto_sem_mic.mp4` | `Sy854xtUb8` | 10 s, 720×830, recortado só no rosto, sem o microfone, sem som |
| **Gestos e postura** | `thiago_real_C2185_ref_fala_completo_10s.mp4` | `fH2XotVCDY` | 10 s, plano médio na garagem: mãos na altura do peito, microfone na frente, jaqueta azul-marinho |
| Variante muda 9:16 | `thiago_real_C2185_ref_mudo_9x16.mp4` | `8a4cB4DIrU` | mesmo trecho em 9:16, sem som |

**Regras que vieram desse teste:**
- **O que copiar do vídeo de referência.** O prompt diz que dele se copia só o jeito de falar. Se usar o vídeo completo, copia também os gestos. Nunca o cenário, a roupa ou o enquadramento.
- **Cenário de referência.** Tem de ser o quadro exato e vazio do plano, em 16:9 (aqui, os cenários 4K abaixo).
- **Bloco PERFORMANCE.** É o trecho do prompt que descreve o movimento:
  - mãos vivas, que saem da mesa e se movem soltas na altura do peito;
  - ombros e cabeça acompanham a fala;
  - um gesto por frase, nada em loop.

  Com isso, a medida de movimento das mãos subiu de ~1,9 para 3,3.
- **Conferir antes de mostrar:**
  - transcrição dupla, para pegar palavra repetida;
  - pausas;
  - enquadramento;
  - movimento das mãos.

**Referências por take:**
1. A prancha `EbzOELJuuO`.
2. O cenário 4K vazio do ângulo.
3. `Sy854xtUb8`, só para o jeito de falar.
4. `fH2XotVCDY`, só para os gestos.
5. O trecho de áudio do clone.

O prompt leva o bloco PERFORMANCE.

## Decupagem proposta (ângulo, B-roll e título por frase)
| # | Frase | Imagem | Título (sistema DeepStory) |
|---|---|---|---|
| 1 | Desde 2017 eu compro e vendo carro. | A13 médio 3/4, olhando para o entrevistador | — |
| 2 | E tem uma coisa que esse mercado me ensinou. | B-roll **novo tipo:** mão pegando a chave / carro de luxo no escuro | — |
| 3 | Quem olha só o hoje compra caro e vende barato. | A15 close olho no olho | Condensada vermelha **HOJE**; "quem olha só o" em cima, "compra caro e vende barato" embaixo |
| 4 | Todo mundo quer saber quanto o carro vale agora. | B-roll novo tipo: carro na vitrine / detalhe de painel | — |
| 5 | Pouca gente pergunta quanto ele vai valer daqui a três anos. | B27 nuvens em timelapse (tempo passando) | — |
| 6 | E com você é igual. | A04 médio 3/4 | — |
| 7 | As pessoas vão te medir pelo que você tem hoje. | B28 celular no escuro | — |
| 8 | O carro, a conta, o cargo. | 3 cortes rápidos (carro · B05 escrivaninha · B22 perfil na janela) | Pesada branca, uma palavra por corte |
| 9 | Ninguém mede o que você tá construindo. | B25 obra de cima / B26 obra por dentro | Serifada dourada **construindo** |
| 10 | Então para de pedir que entendam o seu tempo. | A06 perfil acentuado | — |
| 11 | O seu processo, ele não precisa de plateia. | B29 silhueta com raios de luz | Serifada dourada **plateia** |
| 12 | Ele precisa de constância. | B17 corrida / B16 treino | Condensada vermelha **CONSTÂNCIA** |
| 13 | Quem olha só o hoje compra caro e vende barato. | A03 close de baixo | — |
| 14 | Não faz isso com a sua vida. | A13 médio 3/4 (fecho) | — |

**Takes de IA no estúdio:** 6 trechos em 5 ângulos (A13 ×2, A15, A04, A06, A03).

**Custo estimado:** cada take de 11 s em 1080p custou ~11,3–11,9 mil créditos na garagem. Por essa conta, o vídeo fica em ~60–70 mil créditos de vídeo, fora refações.

## Cenários 4K
Refeitos em 13/11 só no Magnific, a partir dos prints originais aprovados, nesta ordem:
1. Retoque para tirar quem fala.
2. Máscara com Nano Banana Pro para tirar o rastro.
3. Upscale para 4K.

- **Resultado:** 3832×2160, entregues no chat e em `cenarios_4k_podcast_v2.zip`.
- **Página:** https://claude.ai/artifact/JfvUpFm62hdU6gsJCpTXWD.
- **IDs e passo a passo:** em `claude/podcast-thiago-cenarios.md`.
- **Versão antiga, substituída:** os IDs 4K anteriores (`fHA7cW1CDY`, `WDsuw3fcXe` etc.). Tinham inpaint local e sombra de quem estava sentado.
- **Limite do Seedance 2.5:** gera no máximo 1080p. O cenário 4K serve de referência nítida, e o vídeo final em 4K sai por upscale de vídeo.

## Custo (créditos Magnific)
**Primeira rodada (substituída):**
- upscale: 2.340;
- retoques: 1.350;
- voz v1: 134.

**Refação só no Magnific:**
- retoque alto: ~3.510;
- upscale: 2.340;
- máscaras e correções: ~700.

**Vozes v2 e v3:** ~270.

## Teste 01 · A13 (13/11, 720p)
- **Take:** Magnific `ksDZweK16B`, 9 s, 16:9, 4.940 créditos. Voz do Thiago por trocador de voz: `1lp26bBr4r`, 40 créditos.
- **Referências:**
  - prancha `EbzOELJuuO`;
  - cintura frente `dty1zaMXSL`;
  - cenário A13 4K `aF27CHEfSh`;
  - rosto real `Sy854xtUb8`;
  - trecho da voz v2 de 0 a 8,15 s, mais 0,35 s de silêncio (`79vM3smJAL`).
- **Prompt:** `a13/prompt_a13_t01.txt`. Quadro exato vazio, fala com tempo, bloco PERFORMANCE, olhar para o entrevistador fora de quadro.
- **Resultado:**
  - enquadramento igual ao print aprovado;
  - blazer navy certo;
  - mãos vivas, com um gesto por frase;
  - texto certo, sem palavra repetida (conferido com os modelos small e medium).
- **Sincronia (MediaPipe):** correlação 0,37 no take puro e 0,35 com a voz do Thiago; atraso de 42 ms; boca fecha nas pausas (abertura 0,052 contra 0,039).
- **A conferir com o Eduardo:** o rosto, que em 720p parece um pouco mais cheio que o da prancha.

## Testes 02 e 03 · A13 (13/11, 720p) · ajustes de fala
Pedido do Eduardo: a boca estava exagerada, a fala não tinha o jeito dele, havia pausas demais e a entonação não era de conversa. Também pediu que a referência de vídeo seja **só a cabeça**, nunca o cenário inteiro.

**Medição do Thiago real** (falas espontâneas C2192/C2194 e o trecho C2185, no Mac):
| | Thiago real | Teste 01 |
|---|---|---|
| Voz, mediana | 150–160 Hz | 178 Hz |
| Variação do tom | 7–9 semitons, ~2 st/100 ms | 11 semitons, 3,4 st/100 ms |
| Boca, pico de abertura | 0,08–0,10 | 0,146 |
| Bico | 0,01–0,08 | 0,19 |
| Meio sorriso | 0,16–0,73 | 0,13 |

**Voz nova, de conversa:**
1. Eleven v4, estabilidade 0,7, tags `[low, relaxed voice, casual conversation across the table, calm and matter-of-fact, no emphasis]`.
2. Tom comprimido em 0,6 (Praat PSOLA) e pausas cortadas para ~0,2 s.
3. Trocador de voz (estabilidade 0,85).

**Referências de rosto:**
- Novo recorte só da cabeça, de 3/4, conversando: `thiago_real_rosto_conversa_A_cabeca.mp4`, Magnific `Syt0tjmUb8`. Tirado do C2185 original 4K, 1:07,9–1:17,9. Fica no Mac em `CLONE THIAGO/fase4_video/_ref_real/podcast_a13/`.
- Áudio real de conversa como segunda referência de tom: `tCig7SvmZJ`.

**Pós-produção da voz:** depois do trocador de voz, o tom é comprimido mais uma vez em 0,75. Só o tom muda, o tempo fica igual, então a sincronia se mantém.

**Resultados:**
- **Teste 02** (`LwBn0FkswO`): com o vídeo inteiro da garagem como referência. Não puxou nada da garagem. Pico da boca 0,115, bico 0,13, sorriso 0,30.
- **Teste 03** (`iGqIbdF3uK`): só com o rosto. Resultado parecido.

## Vídeo 01 · versão 1 (13/11, 1080p, 37 s)
**Arquivos:**
- `podcast_thiago_video01_v1_1080.mp4`, entregue no chat.
- No Mac: `CLONE THIAGO/fase4_video/podcast_video01/`.

**Takes (Seedance 2.5, 1080p).** Todos usam a mesma base:
- referências: prancha `EbzOELJuuO` + `dty1zaMXSL`, o cenário 4K do ângulo, o rosto `Syt0tjmUb8`, o trecho da voz e o tom real `tCig7SvmZJ`;
- prompts em `v01/prompt_*.txt`.

| Take | Ângulo | Fala | ID | Créditos |
|---|---|---|---|---|
| c1 | A13 | "Desde 2017… me ensinou" | `p8JkRDhehw` | 8.640 |
| c2 | A15 | "Quem olha só o hoje… três anos" | `lJ8WQJdgv9` | 10.800 |
| c3 | A04 | "E com você é igual… construindo" | `lJ8WQ3vgv9` | 10.260 |
| c4 | A06 | "Então para de pedir… constância" | `VXUbiF2MMU` | 9.720 |
| c5 | A03 | "Quem olha só o hoje…" | `rgeAandxtc` | 8.100 |
| c6 | A13 | "Não faz isso com a sua vida" | `cplF9Le0eP` | 7.560 |

- **Conferência:** todas as palavras certas e nenhuma repetida (transcrição com o modelo medium).
- **Voz do Thiago:** troca de voz por take (~184 créditos no total).

**Custo de uma referência de vídeo:** cada referência de vídeo de 10 s soma ~5.400 créditos por take em 1080p (540 créditos/s × (duração do take + duração da referência)). Por isso entrou só um recorte de rosto.

**B-rolls grátis** (Pexels e Mixkit, em `v01/broll/`):
| Trecho | Clipe | Fonte |
|---|---|---|
| "esse mercado me ensinou" | painel de carro | Pexels 6872084 |
| "quanto o carro vale agora" | carro preto à noite | Pexels 13643106 |
| "daqui a três anos" | nuvens em timelapse | Pexels 4437531 |
| "as pessoas vão te medir" | celular no escuro | Pexels 8212368 |
| "o carro, a conta, o cargo" | 6157913, 12041903, 9902440 | Pexels |
| "construindo" | obra de drone | Pexels 6356011 |
| "plateia" | feixe de luz | Pexels 1470714 |
| "constância" | corredor ao pôr do sol | Mixkit 608 |

**Títulos** (`v01/titulos.py`, regras da tipografia DeepStory):
- **HOJE:** League Gothic vermelha, com as linhas pequenas em Inter Tight.
- **carro / conta / cargo:** Inter Tight ExtraBold branca.
- **construindo / plateia:** Playfair ExtraBold dourada.
- **CONSTÂNCIA:** League Gothic vermelha.

**Montagem:** `v01/montar.py`. As pausas entre as frases foram encurtadas nos cortes que ficam escondidos pelo B-roll.

**Ainda falta:**
- trilha;
- upscale 4K;
- aprovação do Eduardo e do Thiago.
