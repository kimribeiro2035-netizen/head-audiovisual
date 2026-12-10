# GOX · Motion "Assinaturas → Invest" (topo do criativo dashboard) — 31/10/2026

Pedido: `Edicao/CRIATIVO dashboard/PEDIDO_MOTION_ASSINATURAS/BRIEFING_MOTION_ASSINATURAS.md`. 1080×1080, 25 fps, área útil até y = 650, ProRes 4444 com alfa.

## Versão atual (v4: motion design + corredor de frota que termina na tela da dashboard) — entregue 31/10, 02h30
- Arquivo: `Edicao/CRIATIVO dashboard/MOTION_ASSINATURAS_TL0905-3912_PRORES4444_ALFA.mov` (757 quadros, timecode 00:00:09:05 → termina em 00:00:39:12). Vai na trilha **abaixo** da dashboard. Sempre o mesmo nome (o Premiere reencontra o arquivo); versões anteriores em `_edit/motion_assin/_to_delete/`.
- O editor trabalha em `CRIATIVO dashboard.prproj`, na mesma pasta.
- Motion design próprio: o site serviu de referência de identidade e layout (logo GOX em SVG, Geist/Inter, tinta #111113, superfície #f4f4f5, pílulas pretas), sem câmera passeando por print. Eduardo reprovou a v1 (zoom sobre as telas): "tirar os elementos do site para gerar um motion independente", "GOX Invest aparecendo na animação, igual motion design".

## Transição final (ideias e correções do Eduardo)
- **Empurrão para cima nos dois lados:** em 24,95–25,5 s o card branco com as informações do site sobe e sai pelo topo, e a cena do corredor entra colada por baixo, na mesma velocidade, crescendo até o retângulo da dashboard (0,-28 · 1080×678). Desfoque de movimento nos dois (8 e 16 subquadros). Reprovado: os carros surgindo do piso ("mó bugado") — é a cena que sobe, não os carros.
- **Corredor de frota em 3D:** duas fileiras de 13 carros, bem juntos, a 55° do corredor, frente para o centro; a câmera passa no meio, na altura do farol, começa calma, acelera e freia; barras de luz no teto.
- **Fim na tela da dashboard:** no fundo do corredor fica uma tela com o quadro exato em que a dashboard entra na edição (gravação de tela em 2:44,84, página do Porsche 718 Boxster), visível desde o começo; a câmera sobe para 1,30 m e para enquadrando a tela inteira em 29,08 s. Diferença de pixel para a dashboard: 0 a partir do quadro 727. Segura até 30,28 s. Sem clarão e sem tela preta.
- **Sem a barra do app Claude** ("GOX Partner · Conversar · Compartilhar") na tela: a faixa foi preenchida com o fundo da página. Na edição a dashboard também aparece sem ela (escala 36,7%, efeito Cortar).
- Nomes do cliente e dos investidores desfocados na tela do motion.
- Para o editor: como o motion termina no quadro exato da dashboard, a dashboard pode entrar por **corte seco** em 0:38,28 (sem a animação de 70%→104%→100%), senão aparecem duas telas.
- Carros: modelos 3D do kit da loja (licença CC BY), versão leve: 911 GT3 RS, Taycan, Macan 2020, R8 V10 GT RWD, Range Rover Sport 2018, 911 Carrera 4S, M4 F82, 718 Spyder RS, M2 G87 ADRO. Cores só preto, prata e branco (as cores dos modelos ficam nos vértices: a pintura saturada é trocada pela cor GOX). Crédito dos autores na descrição se a peça for publicada.

## Roteiro no tempo da fala (clipe)
0–3,1 logo GOX | ASSINATURAS se monta → vai para o menu do site · 3,5 barra de busca, clique, "goxassinaturas.com.br" digitado de 5,0 a 7,0 no ritmo da voz · 7,0 catálogo Esportivos (cards reais: C 300 Cabriolet, 718 Cayman, 718 Boxster, 911 Carrera, 911 GTS Cabriolet) · 8,0 clique em Consultar no 718 Boxster → card "Fale com um especialista" · 9,2 compliance (CPF, estado civil, endereço, renda, documentos, Pix da caução) → "Aprovado" + selo "Cliente confirmado · caução paga" · 12,1 contrato: assinatura desenhada + "Contrato assinado" (nome = barra desfocada) · 14,8 captação do Boxster, barra até 22,8% · 17,0 "Captado com contrato R$ 978.155,25" · 18,9 logo GOX | INVEST se monta com traço dourado · 20,9 carrossel dos carros reais em captação até o Boxster → card "2,7% ao mês · Cada R$ 30 mil rende R$ 810/mês" (brilho em 24,3) · 24,95 empurrão para o corredor → 29,08 tela da dashboard cheia.

## Achados
- Só o 718 Boxster paga 2,7% ao mês; os outros seis em captação estão em 2,5%. O site da GOX Invest anuncia 1,9% a 2,5%.
- Telas reais escrevem "GO-X"; o motion escreve GOX.

## Técnica
- 2D: `motion.html` + `anim.js` (render(t) determinístico) gerado por `build_html.py`; quadros pelo Playwright com fundo transparente, 3 subquadros (8 na subida do card) (`rend.py`).
- 3D: `corredor.html` (three.js 0.160, RoomEnvironment, sombras de contato, barras de luz no teto, tela `tela_dash.png` em plano sem tom nem névoa, tamanho = 2·d·tan(fov/2) para encher o quadro a 3 m), servido por http local; `rcorr.py` renderiza 1080×678 (3 subquadros até 26 s, 6 no trecho rápido). `compose.py` junta 2D, corredor e quadro da dashboard.
- Transferência para o Mac: a pasta de saída da sessão reescreve o cabeçalho de arquivos de vídeo; mandar a 1ª parte compactada (gzip) e conferir por framemd5.

## Correção 01/11/2026: preço do Boxster no catálogo
O VMF viu que o card do 718 Boxster (catálogo do site e card "Fale com um especialista", TL 16,3–18,6) mostrava "A partir de R$ 21.225/mês" (preço do site), enquanto a explicação da dashboard é R$ 17.770,92. Trocado para **R$ 17.770/mês**.
- **O código-fonte do motion (motion.html, anim.js, rend.py…) não está no Mac nem nesta sessão**, então a troca foi feita no próprio vídeo:
  - Geist 500 calibrada nos quadros: 19,6 px no catálogo e 20,6 px no card ampliado, tracking −0,6 px, desfoque 0,4. Correlação com o original: 0,95.
  - Quadros nítidos (51): apaga o número e redesenha.
  - Quadros com borrão de subquadros (cards entrando e trocando de tela): estima a distribuição de deslocamentos por NNLS com o padrão real da linha de preço e transfere a correção exata do quadro nítido.
  - Só os 58 quadros do número mudaram (PSNR do resto ~70 dB, alfa idêntico).
- Arquivo com o mesmo nome e timecode; o antigo está em `_edit/motion_assin/v4_boxster_21225/`. Transferência em 4 partes gzip, conferida por md5.
- **Lição:** guardar o código-fonte do motion na pasta da demanda (`_edit/motion_assin/src_codigo/`) junto com o render. Sem ele, qualquer correção de texto vira retoque quadro a quadro.
