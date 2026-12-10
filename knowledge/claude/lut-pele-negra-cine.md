# LUT cine para pele negra (VMF)

Base: clipe A001_12022241_C012 (iPhone 17 Pro Max, câmera frontal, app Blackmagic Camera, HEVC Rec.709 8-bit, 2910K, interno).
Geradores:
- `claude/lut-pele-negra/look4.py`: coleção v4, motor atual.
- `claude/lut-pele-negra/look3.py`: v3 e funções base.
- `claude/lut-pele-negra/filmkid_pele.py`: ajuste do Filmkid16.
- `claude/lut-pele-negra/color_natal_hlg.py`: color de cena HLG.

## Color de cena: IMG_0279 (03/12/2026)
**Material:** iPhone em HDR, HLG com Dolby Vision 8.4, HEVC 10-bit, BT.2020, 4K a 59.94 fps, vertical, 21 s. Cenário de Natal sob cobertura branca, com listras vermelhas e brancas, árvore e jaqueta preta.

**Entrega:**
- `IMG_0279_Color_4K.mp4`: H.264, Rec.709 SDR, 2160×3840 a 60p, áudio original.
- Antes e depois.
- `Natal_HLG_para_Rec709_65.cube`: LUT de 65 pontos com entrada HLG R'G'B' BT.2020 e saída Rec.709 2.4. O ffmpeg reproduz o Python com erro médio de 0.001.

**Método**
- HLG vira luz de cena pela inversa da OETF, com ganho de 3.74 (BT.2408: cinza 18% ≈ 38% de sinal HLG).
- Os ajustes são feitos em Oklab de cena, e depois entra a tonescale do OpenDRT.
- Parâmetros: exposição −0.6, con 1.68, sh −0.30 (o pico do HLG vira branco) e ombro de filme com branco final em 0.915.
- Vermelhos puxados para carmim (matiz 22) e mais densos.
- Verde esmeralda mais fundo.
- Quase-neutros claros perdem 85% do croma (teto, regata e piso creme).
- Sombras levemente frias, longe da pele.

**Lições**
- **A pele muda de cena para cena.** Aqui ela mede matiz 31–35 em Oklab de cena, e as listras vermelhas ficam na mesma faixa. Separe pelo croma: pele até ~0.12, vermelho da decoração acima de 0.10–0.16. Confira as máscaras sobrepostas antes de gradar.
- **Máscara de cor que muda a LUZ cria blocos no HEVC**, porque o croma 4:2:0 é comprimido em blocos 8×8. A exposição diferente na pele e a abertura da olheira por máscara criaram blocos visíveis na testa e nos olhos (energia de borda de 8 px subiu de 1.03 para 1.18).
  - Solução: abrir sombra e meio-tom com uma zone grade **só por luminância** (bell em L 0.36, +0.55 stop).
  - Máscaras de cor só mexem em matiz e croma.
  - Resultado: blocagem de 1.027, igual ao original.
- **Com HLG, a exposição puxa o pico para baixo da curva** e o branco não chega. Ajuste o `sh` da tonescale (x1 do branco) para o pico real da cena.

## Coleção v4 (03/12/2026): pesquisa de DPs e coloristas
São cinco looks, em Rec.709 e Apple Log (33 pontos).

| Look | Referência | Como é |
|---|---|---|
| **Lua** | Moonlight (James Laxton e Alex Bickel) | Contraste ousado, pele rica, brilho de pele mantido, cenário e altos ciano/teal |
| **Penumbra** | Bradford Young | Subexposto, preto leitoso (Low Con), cenário dessaturado, ciano como cor-chave |
| **Reflexo** | Insecure (Ava Berkofsky) | Pele refletiva, cenário saturado |
| **Pessego** | Corretor pêssego da maquiagem | Imagem clara e macia; o pêssego corta o cinza da olheira |
| **Cinza_Rico** | Híbrido | Base do Cinza v3 com a pele no nível do original |

| Look | Cor da pele | Distância olheira | Camiseta C |
|---|---|---|---|
| Original | 0.071 | 0.264 | 0.019 |
| Lua | 0.080 | 0.239 | 0.012 |
| Penumbra | 0.068 | 0.145 | 0.013 |
| Reflexo | 0.080 | 0.225 | 0.013 |
| Pessego | 0.080 | 0.174 | 0.008 |
| Cinza_Rico | 0.078 | 0.207 | 0.010 |

**Lições da v4**
- A tonescale come cerca de 18% do croma da pele. Para chegar a 0.08 na tela, o alvo em cena precisa ser ~0.11–0.125.
- A assinatura de cada look tem que aparecer nas tintas dos neutros. Senão, "não mudou nada".
- Defina o que é quase neutro pelo croma antes da saturação.
- Cor fora do gamut precisa de compressão suave (`gamut_soft`).

**Fontes:** Post Magazine e ICG Magazine (Moonlight); Mic, PetaPixel e Refinery29 (Berkofsky); Filmmaker Magazine, PremiumBeat e American Cinematographer (Bradford Young); Essence (corretor pêssego).

## Comparativo v3 x Filmkid16 Pele Negra (03/12/2026)
O Cinza v3 atende melhor o pedido: branco 0.007 e distância de olheira 0.226. O Filmkid PN tem a pele mais rica (0.103), mas a olheira fica em 0.286 e o branco em 0.022. O usuário escolheu o **Filmkid16 Pele Negra** como versão final para o Blackmagic Camera (`Filmkid16_Pele_Negra_Final.cube`).

## Filmkid16 Pele Negra (03/12/2026)
Saída = correção(Filmkid16(x)), com máscaras lidas na cor original. Ajustes:
- pele com croma alvo 0.092 e matiz 47;
- sombras da pele recuperam 60% da luz;
- olheira +0.75 stop com croma 0.042;
- brancos perdem 90% do croma.

## v3, v2 e v1
- **v3**: Cinza, Cinza Medio e Prata, no motor OpenDRT em cena.
- **v2**: looks quentes, recusados.
- **v1**: HSV, efeito tímido.

## Preferências do usuário
- Brancos neutros, nunca amarelos.
- Pele com cor, mas sem laranja.
- Olheira e sombra dos olhos abertas.
- Gosta de look de filme. A diferença precisa ser visível.
- Grava no app Blackmagic Camera do iPhone. Também grava em HDR (HLG) pela câmera do iPhone.

## Regras de uso
- Uma LUT não corrige balanço de branco.
- Use a versão Apple Log só com material em Apple Log. As LUTs Rec.709 não servem para HLG.
- A LUT não sabe onde está o olho.
