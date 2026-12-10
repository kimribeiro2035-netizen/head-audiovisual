---
tags: [yfr, marca, logo, vetor, pacote, site, render]
criado: 2026-11-23
atualizado: 2026-11-23
---
# Logo YFR · Logo definida, pacotes e site da marca para o cliente

## SITE NO AR (23/11, 16h01): https://yfr-marca.onrender.com
- **Para o cliente:** endereço público, abre sem login. Foi conferido no ar: a página, as imagens e os downloads respondem 200, e o zip de PNG tem 13,9 MB.
- **Render:**
  - site estático `yfr-marca` (srv-dc2aj0942hec739iqhi0), no workspace "ribeiro's workspace";
  - sem build (`echo ok`), pasta publicada `./`, com deploy automático.
- **Código:** ramo **`yfr-marca`** do repositório `kimribeiro2035-netizen/vmf-funil-sites`.
  - É um ramo órfão, só com o site: não mexe no `main`, onde está o serviço `vmf-funil-sites`.
  - O Eduardo autorizou usar esse repositório porque não há permissão para criar repositório novo.
- **Como atualizar:**
  1. Trocar os arquivos no ramo `yfr-marca`, dando commit e push.
  2. O Render publica sozinho.
- **Diferenças para a versão do Claude:**
  - Os zips ficam em `baixar/`, porque o endereço `/_blob/…` só existe no Claude.
  - Sem a capacidade `downloads`, o clique baixa pelo `<a download>` comum do navegador.
- **Versão no Claude (cópia de trabalho):** https://claude.ai/artifact/1qpZk8iyVQfMiHz7CkwtJb ("YFR · A marca").

## O site
- **Formato:** "um websitezinho de apresentação da logo para poder baixar". É uma página de rolar no estilo da Apple, sem copiar o site da Apple.
- **Como se chegou aqui:**
  - **1ª versão:** cartões com borda e botões dourados. Reprovada.
  - **2ª versão:** layout Apple aprovado, mas com a headline reprovada.
  - **3ª versão:** keynote em slides. Reprovada: "quero um site".
  - **4ª versão:** o layout da 2ª com as headlines da 3ª.
  - **15h58:** saiu o botão do PDF e o azul virou um degradê branco-acinzentado.
  - Lição: para ele, "estilo Apple" é o visual, dentro de um site, não de slides. Ele também não quer azul.
- **Seções:**
  1. "Velocidade virou assinatura."
  2. "Duas formas. Zero dúvida."
  3. "Preto. Branco. Ouro. Aço."
  4. "Brilho de série."
  5. "Emblema de fábrica."
  6. "Do bolso à fachada."
  7. "Três regras. Nenhuma exceção."
  8. "A marca é sua. Leve com você."
  - O rodapé traz a nota do ® e do INPI.
- **Visual:**
  - títulos em Inter 800, com degradê de aço e de ouro;
  - botão principal em degradê #FFFFFF → #E4E6E9 → #B9BEC4;
  - links em texto com degradê #FFF → #A9AEB4;
  - fundos em preto e no cinza #F5F5F7.
- **Arquivos na sessão:**
  - `yfrv/site/` (versão do Claude);
  - `yfrv/render-site/` (versão do Render);
  - `yfrv/index-v3-keynote.html` (o keynote; o PDF de 10 slides ficou no chat como `YFR-apresentacao-marca.pdf`).

## LOGO DEFINIDA (23/11, 15h12): "essa é as logos"
O Eduardo trouxe a logo pronta, feita fora deste chat, em 3 imagens:
1. **YFR reto**, branco no preto, com ®.
2. **Selo:** /// YFR dentro de uma moldura inclinada de cantos arredondados, cromado com brilho.
3. **/// YFR em itálico**, em metal escovado.

## Versões transparentes: `YFR-logo-transparente.zip` (14 MB)
- O **ícone** são as listras `///`. **Sozinha** é o YFR itálico sem as listras.
- São 8 PNGs sem fundo, que juntam as duas formas (com ícone e sozinha) a 4 acabamentos:
  - **branco e preto:** chapados, com 4000 px;
  - **dourado e prata:** metal escovado, de 4200 a 5200 px, com sombra suave transparente.
- Tudo também vem sem ®, na pasta `sem-registro`.

## Pacote completo: `YFR-logo.zip`
- **Vetor:** redesenhado a partir da imagem 1 e conferido por sobreposição. O texto está em curvas.
- **Medidas** (com a altura de caixa = 1200):
  - **Letras:** hastes com 270 de espessura e barras horizontais com 220. Cantos externos com raio 340 e internos com 120.
  - **Y:** o braço curto tem inclinação de 1,16; a banda longa, de -1,048.
  - **R:** a barra de cima fica solta da haste. A perna tem inclinação de 1,155.
  - **Itálico:** inclinação de 0,42. O ® fica em pé.
  - **Listras ///:** inclinação de 0,88, largura de 0,34 da altura e vão de 0,21.
  - **Selo:** moldura com o mesmo itálico, raio de 20% da altura e traço de 0,045 da altura.
- **Pastas:**
  - `01-nome-reto`
  - `02-nome-italico-com-listras`
  - `03-selo`
  - `04-perfil-redes`
  - `05-metal-escovado`
  - `06-transparente-icone-e-sozinha`
  - `LEIA-ME.txt`
- **Scripts:**
  - `tools/yfr_vetor.py`
  - `tools/yfr_export.py`
  - `tools/yfr_escovado.py`

## Pendências
- Registrar a marca no INPI antes de usar o ®. Até lá, usar os arquivos sem ®.
- Os tamanhos mínimos do site (com ícone, 35 mm ou 160 px; sozinha, 25 mm ou 120 px) foram recomendação nossa. Falta a validação do Eduardo.
- **Plano grátis do Render:** se o site ficar um tempo sem visita, a primeira abertura pode demorar alguns segundos.

## Histórico (23/11)
- **Referência inicial:** a logo da GoX. A YFR é ligada à GoX.
- **Esboços A a D:** reprovados.
- **Ícones e monogramas:** 3 rodadas.
- Depois disso o Eduardo trouxe a logo definida e pediu, nesta ordem:
  - as versões em alta;
  - o perfil;
  - os PNGs transparentes;
  - o site da marca;
  - a publicação no Render.

Canvas dos primeiros esboços (desatualizado): https://claude.ai/artifact/LFakuXzqRMyaqr9s4kyBWj
