# Luna · filme de produto no estilo charchit (27/11/2026)

Pedido do Eduardo (27/11, 14:39): "faz um pra luna quero ve o que vc é capaz", depois do estudo `claude/filme-produto-saas-charchit.md` e da skill `filme-produto-saas`.

## Entrega
- `luna_filme_produto_previa.mp4` (14:54): 40,4 s, 1920×1080, 30 qps, sem desfoque de movimento.
- `luna_filme_produto.mp4`: versão final com desfoque de movimento (3 subquadros, obturador de 180°).
- `motor-filme-luna.zip`: motor próprio desta peça (film.js, index.html, render.py, som.py, fontes e imagens).
- O Motor Motion SaaS (Drive `motor-saas-vmf.zip`) não foi usado: o Drive só devolve o zip em base64 pela conversa, e 2,3 MB não cabem. Este motor novo segue o mesmo princípio (quadro puro, plano → filme → som pelos eventos).

## Filme (110 BPM, um tempo a cada 0,55 s, como o "Rhythm")
1. 0–3,3 s · esfera verde (a ideia) + "Todo negócio começa com uma *ideia*."
2. 3,3–8,7 s · 12 cards de caos (WhatsApp, e-mail, agenda, cliente cobrando, vaga com 214 currículos…), "Contratar?" → "Ou fazer tudo *sozinho*?", tremida crescente; tudo é sugado em 0,36 s de silêncio total.
3. 8,7–11,5 s · golpe: ícone da Luna + anel + "Agora tem *outro* jeito."
4. 11,5–18 s · plano-assinatura: app da Luna inclinado em 3D, 9 agentes em cards que saem da tela em profundidade, base desfocada; "Um time de inteligência *artificial*." (IA só dita na revelação).
5. 18–22,4 s · "Você *pede*.": prompt digitando "Cria os posts da semana da agência", chips, clique com anel.
6. 22,4–26,7 s · "A Luna *divide*." → Pipa (pesquisa), Bento (roteiros), Mia (design) com barras correndo juntas: "Todos ao mesmo *tempo*."
7. 26,7–31,1 s · "Você só *aprova*.": 8 posts, Aprovar → Aprovado, checks em escala subindo.
8. 31,1–35,5 s · clímax: 9 gatos em órbita com esferas, "Nove gatos." → "Um *time*.", subida e segundo silêncio total.
9. 35,5–40,4 s · logo (ícone + nome), "O seu negócio, agora, tem um *time*." e "Fale com um especialista".

Marca: noite #06060B, verde #C8E06A, Google Sans Flex 600 nas frases, Fraunces itálica 600 macia na palavra de destaque (decisão do design system de 26/11; trocar para DM Serif se o Eduardo não validar), Plus Jakarta na interface, gatos e logo baixados de luna-marca.onrender.com.

## Som (medido)
- −14,0 LUFS, pico verdadeiro −1,0 dBTP; 2 silêncios totais (8,37–8,73 s e 35,09–35,45 s).
- 58% da energia abaixo de 120 Hz, 6% entre 2 e 6 kHz (grave e macio, como a referência).
- 173 eventos sonoros tirados da mesma linha do tempo da imagem: sub + corpo + transiente por card, tecla por letra, clique, checks em escala, golpes nas viradas, pulso em 110 BPM, cama de acordes por ato.
- Lição: a faixa constante perto de 1,2 kHz que aparece no espectrograma do ffmpeg em escala log é defeito do gráfico (45 dB abaixo); o doc do estudo foi corrigido.

## Pendências
- Aprovação do Eduardo.
- Versões 9:16 e 4:5 recompostas e corte de 15 s.
- Trocar a cama sintetizada por trilha de verdade, se ele quiser música com melodia.
- Validar as funções dos gatos (Pipa pesquisa, Bento roteiros, Mia design são as do motor anterior).
