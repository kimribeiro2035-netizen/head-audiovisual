# Future Sound: venda por assinatura (planos, conta e cobrança)

> Pedido do Eduardo (03/11/2026, 15:06): "preciso subir essa ferramenta no ar pra eu vender futuramente". Biblioteca de graça; funções pagas; 30 dias grátis e depois cobra; planos Básico e Premium; dinheiro para a conta do Mercado Pago (link.mercadopago.com.br/videomakerdofuturo). 15:07: "pra pessoa ter acesso ela faz o cadastro de login e senha e só fica disponível no Mac ou Windows".

## Decisões (respostas do Eduardo em 03/11)
- **Planos:** Grátis (só a Biblioteca) · **Básico R$ 16,99/mês** (baixador de vídeo e de música) · **Premium R$ 34,99/mês** (os baixadores, o removedor vocal e o melhorador de voz). **Sem avulso** (os preços por função que ele citou, 12,99 / 9,99 / 9,99 / 9,99, não viraram plano).
- **30 dias grátis com cartão** cadastrado no início; a cobrança automática começa no dia 31. O teste é um só por pessoa (a 2ª assinatura cobra na hora).
- **Mac primeiro**; Windows depois.
- Acesso só com conta (e-mail e senha), também para a Biblioteca grátis.

## Como funciona (feito e testado em 03/11)
- **App de Mac (1.8.0, no Mac do Eduardo desde 15:23):** tela de entrar/criar conta; cadeado nas abas pagas; no lugar da ferramenta travada, a tela de planos com "Começar 30 dias grátis", que abre o site já logado (link de uso único); "Já assinei" e uma conferência a cada 8 s liberam sozinho; chip da conta na barra lateral (plano, teste até, Minha conta, Sair). O servidor local do app também recusa as funções travadas (402), não só a tela.
  - **Só liga com o `conta.json`** (ao lado do `servidor.py`: `{"url": endereço do site, "chave_publica": ...}`). Sem ele, tudo liberado, como até a 1.7: o app do Eduardo continua igual até o lançamento.
  - Licença assinada (Ed25519) pelo servidor; o app confere com a chave pública e funciona até 3 dias sem internet; depois, só a Biblioteca até conectar.
  - Arquivos: `app/conta.py`, rotas `/api/conta*` e o `@precisa(...)` em `servidor.py`, bloco "conta e planos (1.8.0)" no `index.html`, `cryptography` no `requirements.txt`.
- **Servidor de contas ("Future Sound Conta", Flask):** código em `Downloads/Future Sound (app)/servidor-de-contas/` (LEIA-ME.md, render.yaml).
  - Páginas: início com os planos, entrar, criar conta, assinar (formulário de cartão do próprio Mercado Pago, Card Payment Brick: o Future Sound não vê o cartão), Minha conta (plano, próxima cobrança, cancelar, pagamentos), termos (rascunho para advogado), **/admin** do dono (assinantes, em teste, receita mensal, botão "Ligar os planos no Mercado Pago", cortesia de plano por pessoa). O e-mail do dono em ADMIN_EMAILS tem Premium de cortesia.
  - Mercado Pago: **Assinaturas** (não o link de pagamento, que não cobra sozinho). 4 planos criados pela API (Básico e Premium, com e sem 30 dias grátis); a assinatura é criada com o card_token, external_reference = id da pessoa e status authorized. Aviso (webhook) em /mp/aviso: o servidor sempre confere na API (aviso falso não libera nada) e confere de novo a cada 30 min quando o app pergunta.
  - Regras: cobrança recusada → "pagamento pendente", usa até o fim do período pago; cancelou → usa até o fim do período; trocou Básico → Premium → o Básico é cancelado no Mercado Pago.
- **Testes (Mercado Pago de mentira, `servidor-de-contas/teste/`):** 28/28 no servidor (inclusive com 2 processos gunicorn) e 11/11 no app (entrar, cadeados, planos, assinar, liberar, sair, senha errada), sem erro de página; app sem `conta.json` = tudo liberado.

## Tela de entrar (1.9.0, 03/11)
- Pedido do Eduardo: "a página de login tem que ser interessante", com o fundo animado feito no Magnific; depois: "o cartão de login tem que ser glass".
- **Fundo:** cetim grafite com brilho limão (cima, esquerda) e verde-água (baixo, direita), centro quase preto atrás do cartão (≤ 4% de brilho; texto legível). Câmera parada, loop de 10 s, mudo.
  - Caminho seguido (regra do projeto): storyboard + animático 3D → aprovado → 2 quadros-chave (Nano Banana 2.1, 100 créditos; escolhida a Opção B) → mapa de brilho e de som → rascunho Seedance 2.5 720p (4.400) → 1080p (7.900). Total: 12.400 créditos.
  - **O Seedance entrega o movimento aos trancos** (pulo a cada 4 quadros) e com trechos quase parados; o Eduardo sentiu "travado". Correção sem crédito: `fluido.py` refaz o tempo com velocidade constante a 30 fps (interpolação por fluxo óptico). No 1080p o último quadro não voltou ao primeiro: `fechar_loop.py` entorta o último 1,5 s até emendar. Não usar fusão (crossfade) na emenda: dá imagem dupla e parece parar.
  - Brilho: o canto limão vinha a 80%; a finalização baixa para 60%.
  - Arquivos: `login-fundo.mp4` (1080p, 30 fps, 1,2 MB) e `login-fundo.jpg` (pôster); no site também `login-fundo.webm` (para navegador sem H.264). Fontes e scripts no Mac: `Downloads/Future Sound (app)/fundo-do-login/`.
- **Cartão em vidro:** Liquid Glass transparente (desfoque 20 px, saturação, aro de luz, brilho de superfície), campos afundados no vidro, botão limão; títulos "Bem-vindo de volta" / "Criar sua conta".
- **No app:** a tela de entrar ocupa a janela toda com o vídeo atrás; o vídeo só carrega quando a tela aparece, pausa ao entrar, respeita "reduzir movimento" (fica o pôster). Rota `/web/<arquivo>` no `servidor.py` (só os 2 arquivos, com Range). Testado: 11/11 do fluxo de conta + 4/4 do vídeo. Publicada na cópia-mestra às 20:41; o app estava fechado, então atualiza na próxima abertura. Só aparece com o `conta.json`.
- **No site:** `/entrar` e `/cadastro` com o mesmo fundo e cartão (cópia no Mac atualizada). Teste do fluxo 28/28.

## Modo local no Mac do Eduardo (1.10.0, 04/11)
- Decisão do Eduardo (04/11): em vez do Render, por enquanto "login ativo só para mim", no próprio Mac, sem custo.
- Como funciona: o `conta.json` do app é `{"url": "http://127.0.0.1:8800", "local": true}`. Quando o servidor do app sobe, ele liga o servidor de contas (`contas_local.py` + a cópia do servidor em `app/contas/`) na porta 8800; fecha junto com o app (e sai sozinho se o app cair). Banco em `Application Support/VMF Ferramentas/contas/conta.db` (não some nas atualizações). A chave pública vem do servidor local e fica guardada em `conta-chave-local.txt`.
- Toda conta criada no modo local é de dono (`ADMIN_EMAILS='*'`): Premium de cortesia, nada travado. Sem Mercado Pago. "Minha conta" abre o site local (127.0.0.1:8800) já logado.
- Segurança do dono: se o servidor de contas local não responder e não houver licença válida, o app fica liberado (nunca tranca a ferramenta).
- Testes (03–04/11): tela de entrar → criar conta → tudo liberado, chip "Premium · cortesia", site local logado; fechar/reabrir continua logado; servidor de contas caído com licença = liberado; caído e deslogado = liberado; app morto à força → servidor de contas sai em ≤ 3 s. Site 28/28.
- 04/11 11:06: o Eduardo criou a conta dele no app (Premium · cortesia), funcionando no Mac.
- **1.11.0 (04/11):** a pedido dele ("quero o background da ferramenta com loop também"), o mesmo cetim em loop atrás da ferramenta toda, com um véu leve de escurecer. Toca só com a janela em uso: pausa quando ele vai para outro app (Premiere), quando a janela some e enquanto a tela de entrar está aberta; "reduzir movimento" = cetim parado. Aplicada no Mac às 11:07.
- **1.12.0 (04/11, 11:15):** pela gravação de tela do Eduardo ("só tinha que descer as músicas, não?"): na Biblioteca a página não rola mais; título, busca e painel de listas ficam parados e só a grade (ou a lista) de músicas rola, passando por baixo do tocador de vidro, com degradê nas bordas. O rodapé sai só na Biblioteca. Janela < 861 px continua rolando a página. Um menu aberto fecha quando a lista rola.
- **1.13.0 (04/11, 11:17):** "Intenção" e "Uso na GO-X" fechados na lateral; clicar no título abre e fecha (lembrado em `fs-bib-grupos`); o grupo do filtro ativo fica aberto e não fecha enquanto o filtro estiver ligado.
- **1.14.0 (04/11, 11:20):** Baixar vídeo mostra só duas linhas: "recomendado para áudio" (MP3 com nome, artista e capa; selo verde e botão limão) e "recomendado para vídeo" (maior H.264 que abre no Premiere; selo, linha e botão azuis). Música: áudio em cima; vídeo comum: vídeo em cima. O resto (outras qualidades, M4A, WAV, miniatura) em "Mais opções (n)".
- **1.14.1 (04/11, 11:26):** pelo print com a janela menor: a tabela não quebra linha; abaixo de ~1020 px de tabela some a coluna Tipo, os selos viram "recomendado" (a cor diz se é áudio ou vídeo) e o Premiere vira "Abre"/"Converte"; o formato corta com "…"; abaixo de ~640 px some a coluna Premiere.
- **Para vender depois:** trocar o `conta.json` pelo endereço público + chave pública (e tirar o "local"); no servidor público, ADMIN_EMAILS com os e-mails reais (nunca '*').

## Para colocar no ar (o que falta)
1. **Hospedagem (Render, conta já ligada: "ribeiro's workspace"):** serviço web US$ 7/mês + banco Postgres US$ 6/mês (≈ US$ 13/mês; workspace Hobby US$ 0). Precisa do OK do Eduardo (é gasto).
2. **GitHub** ligado (para o Render puxar o código de um repositório privado) — hoje não há GitHub ligado.
3. **Mercado Pago:** o Eduardo cria a aplicação em Mercado Pago Developers → credenciais de produção → cola MP_ACCESS_TOKEN e MP_PUBLIC_KEY nas variáveis do Render (o Claude não cola credenciais). Depois: /admin → "Ligar os planos no Mercado Pago".
4. Pôr o `conta.json` (endereço do site + chave pública mostrada no /admin) dentro do app.
5. **Instalador para clientes** (próxima etapa de código): .dmg, atualização pelo servidor em vez da cópia-mestra no Downloads, Python e dependências instalados na 1ª abertura (hoje 5–15 min). Precisa da **conta de desenvolvedor da Apple (US$ 99/ano)** para assinar e notarizar; sem ela o Mac bloqueia o app baixado.
6. "Esqueci a senha" por e-mail (precisa de um serviço de envio de e-mail).
7. **Riscos:** vender baixadores de YouTube/Spotify vai contra os termos dessas plataformas (risco de direitos autorais e de bloqueio no Mercado Pago) — ouvir um advogado; termos de uso em rascunho. Licenças dos modelos de IA para uso comercial: em pesquisa (seção abaixo).
8. Windows: outra forma de usar a placa de vídeo (CUDA/CPU), outra janela e outro instalador.

## Licenças dos modelos (uso comercial) — pesquisa de 03/11 (leitura das licenças publicadas, não parecer jurídico)
- **Trava a venda: Demucs v4** (htdemucs, htdemucs_ft, htdemucs_6s = modos **4 e 6 faixas**). Código MIT, mas os pesos estão sem licença: o autor tirou a tag MIT dos model cards em 31/08/2026, e eles foram treinados no MUSDB18-HQ ("educational purposes only… should not be used for any commercial purpose", zenodo.org/records/3338373). Saídas: tirar do app pago, licença paga (ex.: Spleeter Pro, da Deezer) ou autorização por escrito do autor/Meta.
- **Incerto: BS-Roformer do viperx** (`model_bs_roformer_ep_317_sdr_12.9755.ckpt` = qualidade **Máxima** de voz e instrumental, e o padrão da audio-separator). Não há licença dos pesos (TRvlvr/model_repo sem LICENSE; viperx = github.com/playdasegunda). Saídas: autorização por escrito do viperx ou outro modelo com licença clara.
- **Pode, com crédito:** UVR-MDX-NET-Inst_HQ_4 (qualidade **Rápida**; MIT com crédito ao UVR/Anjok07 e aufr33; o MIT do UVR fica no README, sem arquivo LICENSE). Não usar modelos "VIP" do UVR.
- **Pode:** Sidon (MIT; ressalva: o vocoder foi treinado com EARS e EXPRESSO, CC BY-NC — risco dos dados com o vendedor ou confirmar com a sarulab; não usar o DialogueSidon), w2v-BERT 2.0 (MIT), DAC (MIT), DeepFilterNet3 (MIT/Apache), DNSMOS (código MIT + conteúdo CC BY 4.0: dar atribuição à Microsoft), audio-separator (MIT), yt-dlp (Unlicense; usar a wheel, não o executável PyInstaller, que é GPL), deno (MIT + avisos de terceiros), pywebview (BSD-3), librosa (ISC; libsndfile LGPL), Flask (BSD-3).
- **ffmpeg do imageio-ffmpeg é GPL** (arm64: `--enable-gpl --enable-libx264 --enable-libx265`; x86_64: GPLv3). Pode vender, porque roda como processo separado, mas tem que levar o texto da GPL e o código-fonte correspondente (ou oferta escrita); o build arm64 (osxexperts) não publica o código. Melhor: um build LGPL próprio, sem GPL e sem x264/x265 (o vídeo do Baixar vídeo vem pronto do yt-dlp; precisa conferir onde o app recodifica vídeo), ou AVFoundation. GPL não serve para a Mac App Store.
- **No app:** tela "Licenças de terceiros" (textos MIT, BSD, ISC, Apache-2.0, Unlicense), atribuição CC BY 4.0 do DNSMOS, crédito ao UVR e, se mantiver o ffmpeg atual, a GPL e o código-fonte.
- Impacto no produto: sem o Roformer e o Demucs, o removedor vocal pago ficaria só com a qualidade Rápida (medida: 11,7/14,0 dB contra 18,7/21,4 dB da Máxima) e sem 4/6 faixas. Próximo passo sugerido: procurar modelos de separação com licença comercial clara (ou pedir autorização aos autores) antes de lançar.
