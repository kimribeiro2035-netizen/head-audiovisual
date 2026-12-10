# Future Sound · o que falta para vender (checklist de 13/11/2026)

Pergunta do Eduardo (13/11, 23:00): "o que falta pra rodar essa ferramenta? precisamos de um instalador, e validar a forma de pagamento".
Base: `claude/future-sound-venda.md` (planos, servidor de contas, licenças) + o que entrou depois (painel do Premiere, efeitos com IA).

## Promoção de lançamento (17/11/2026, 21:37, substitui o "sem teste grátis" de 16/11)
- **Os 300 primeiros assinantes:** cadastram o cartão no app, usam tudo **90 dias grátis**, e a **1ª cobrança de R$ 16,99 é no dia 91**. Depois, todo mês.
- **Quem entrou nos 300 mantém R$ 16,99 para sempre** (na página: "enquanto continuar assinando").
- **Depois dos 300:** o plano passa a R$ 34,99/mês, **sem** os 90 dias grátis.
- A página promete **aviso por e-mail antes da 1ª cobrança**: o servidor precisa mandar esse e-mail (mesmo serviço do "Esqueci a senha").
- Cancelou antes do dia 91: não paga nada. O arrependimento de 7 dias (CDC art. 49) cai dentro dos 90 dias sem cobrança; confirmar com advogado se ainda precisa do botão de reembolso.
- Mercado Pago: plano de R$ 16,99 com `free_trial` de 3 meses para os 300 primeiros; plano de R$ 34,99 sem teste depois. O servidor troca de plano sozinho quando o contador chegar a 300. Um teste grátis por pessoa (já existia a regra "o teste é um só por pessoa").
- A regra dos 300 precisa ser verdade e dar para provar: contador de assinantes no /admin.

## Decisões de 17/11/2026 (substituem os planos Básico/Premium)
- **Um plano só, com o produto completo.** Não existe mais Grátis, Básico e Premium.
- O plugin do Premiere não aparece no site agora.
- **Gerenciamento de conta pedido (17/11, 21:18):**
  - **Criar login:** já existe (app 1.8.0: tela de entrar e criar conta, servidor de contas).
  - **Recuperar senha:** falta. Precisa de um serviço de envio de e-mail e da tela "Esqueci a senha" no app (link com validade, uso único).
  - **Código promocional:** falta. Hoje só existe a cortesia de plano por pessoa no /admin. A fazer: criar códigos no /admin (desconto em % ou em R$, validade, limite de usos, quantos já usaram), campo na tela de assinar do app, e a assinatura no Mercado Pago criada com o valor já com desconto.
  - **Conta de administrador e Minha conta:** o /admin já existe (assinantes, receita mensal, ligar os planos no Mercado Pago, cortesia). Falta: contador de assinantes ativos rumo aos 300, gestão dos códigos, e trazer Minha conta para dentro do app (plano, próxima cobrança, trocar cartão, pagamentos, cancelar).
  - No Mercado Pago: trocar os 4 planos antigos (Básico/Premium com e sem teste) pelos 2 da promoção de lançamento.

## Página de venda (estado em 18/11/2026, 00:45)
- **Canvas** "Future Sound · Página": https://claude.ai/artifact/Xexh2MxXKv63ZteDERx62a (artboard Main + Headlines + variação das capas + Página no celular).
- **Site fora do canvas** (para ver as animações rodando como página de verdade): https://claude.ai/artifact/1Svw5WmAccp2upUq9g9zcV. É uma cópia gerada do Main: quando o Main mudar, gerar de novo (script `render.mjs` + `montar.py` em `fs-site/` roda o renderVals, expande os sc-for e troca as imagens do canvas pelos arquivos em `assets/`). A logo e o ícone vêm da pasta `marca` do app. O zip para o Netlify leva a pasta `future-sound-site` dentro (o Netlify pede a pasta, não o zip solto).
- **Ordem das seções:** topo (headline que troca) → Você não precisa de uma ferramenta para cada coisa → Coleção (capas) → Biblioteca (por intenção ou por playlist) → Efeitos → Voz e downloads → Preço → Perguntas → Comunidade (grupo do WhatsApp) → chamada final.
- **Headline que troca** (só as que o Eduardo escolheu): "Ache a música certa para seu vídeo em um só lugar." (a fixa, é o h1) → "A música certa já está no seu Mac. Agora você acha." → "Até com IA, a trilha ainda é a parte mais difícil do vídeo." → "Música, efeito e voz limpa sem pular de site em site." Tempo: 0,3 s por palavra + 2 s de folga (a primeira +2 s de chegada), ciclo ~32 s, palavra por palavra só com opacidade e movimento (o desfoque travava).
- **Coleção:** "As trilhas que todo mundo quer ter e ninguém sabe o nome." Câmera segue um glow pelas capas (horizontal e vertical), o play só aparece quando o glow pousa.
- **Biblioteca:** painel do app com a chave Por intenção / Por playlist trocando sozinha.
- **Um app só:** alerta de pop-up, botão falso e risco de vírus nos sites; "sem site duvidoso" no lado do app (não prometer "sem vírus" nem "100% seguro").
- **Exemplos para ouvir** (Voz e instrumental, Voz limpa): os botões estão na página, faltam os áudios reais processados pelo app, com música e voz que a VMF possa usar no site.
- **Antes de publicar:** as capas são de álbuns de terceiros, só servem de rascunho. A coleção pré-selecionada de trilhas comerciais precisa de licença para ser distribuída na assinatura (confirmar com advogado o que pode entrar). Falta razão social, CNPJ e endereço nos Termos (a linha do rodapé saiu a pedido).

### Celular (18/11/2026)
- **Até 640 px:** layout de celular de verdade (meta viewport `width=device-width`). Textos no tamanho do celular; as ilustrações mantêm a composição do desktop:
  - **Janela do topo:** inteira a 62%, encostada na esquerda e cortada na direita ("pela metade"), com o arco centrado entre a frase e a janela.
  - **Janela de Efeitos:** inteira a 56%, cortada dos dois lados. Mostra o título, o painel de categorias em vidro, a lista com a onda e o tocador. Cortar só a lista deixava a janela sem o vidro: o Eduardo pediu a estética glass translúcida.
  - **Um app só:** cartões à esquerda, linhas até o símbolo, cartão do app à direita.
  - **Biblioteca:** 4 x 2.
  - **Coleção:** janela de 330 px e capas a 38%. Mais alta, a câmera mostrava a borda da parede (o vazio que o Eduardo achou).
  - **Voz e downloads:** carrossel que passa sozinho a cada 4,5 s, com 3 slides de altura igual (as duas vozes juntas, Baixar vídeo, Baixar música). Quando a pessoa arrasta, para por 9 s. A altura é fixa: mudar a altura por cartão fazia a página subir e descer.
  - **Luzes do fundo:** reposicionadas para o celular seção por seção (as do desktop caíam fora da tela). Degradê no começo do "um app só" no lugar da máscara do topo.
  - Espaço entre seções no celular: 88 px.
- **De 641 a 1439 px** (tablet, janela estreita): a página do desktop inteira, reduzida com zoom.
- Nas ilustrações do celular, escala com `transform`, nunca `zoom`: no app do Claude no iPhone o zoom deixa as letras pequenas e elas aumentam sozinhas, o que quebra o layout. Transform numa camada do tamanho da página inteira derruba o visualizador; numa janela só, não.

### Desempenho (18/11/2026: o Eduardo viu travar no Mac)
- **Vídeo do cetim:** o original tinha quadros quase parados perto do fim e do começo e pulava na emenda. Refeito como loop de 8,2 s com o fim misturado no começo (`cetim-loop.mp4`, capa = primeiro quadro).
- **Vidro:** desfoque (backdrop-filter) só onde tem vídeo atrás: janela do topo, barra do topo, janela de Efeitos. Vidro dentro de vidro não desfoca de novo. Nos painéis sobre o fundo escuro, o desfoque não aparece e custava a rolagem inteira.
- **Fora da tela:** um IntersectionObserver marca `data-fora` e pausa animações e vídeos fora da tela.
- **Luz do arco:** anda com transform (antes era mask-position, que repintava o arco a cada quadro).
- **Cabeçalho:** a máscara saiu (deixava o vídeo e tudo por cima mais caros) e foi trocada por um degradê.
- **Resultado no teste** (quadros por segundo; 60 é o ideal): biblioteca 14 → 58, Voz e downloads 24 → 60, topo 26 → 53, um app só 38 → 60.
- **Regra para novas seções:** não pôr backdrop-filter sobre coisa animada sem necessidade, não animar width/left/mask-position em área grande, e conferir com `perf.py`.

## Decisão de 16/11/2026 (substitui o que estava em `future-sound-venda.md`)
- ~~Sem 30 dias grátis~~ (trocado em 17/11 pela promoção de 90 dias para os 300 primeiros).
- **Pagamento dentro do app:** o site vira só vitrine + download. Cadastro, assinatura e Minha conta (trocar cartão, pagamentos, cancelar) ficam dentro do app.
- **O servidor serve só para o pagamento e a licença:** guarda a chave secreta do Mercado Pago, recebe os avisos de cobrança, mostra a tela do cartão (o formulário do Mercado Pago exige HTTPS) dentro da janela do app e diz ao app se a assinatura está ativa (funciona até 3 dias sem internet). Toda a ferramenta roda no computador da pessoa: o custo do servidor não cresce com o uso.
- **16/11, 12:41: o lançamento é só do app Future Sound. O painel do Premiere fica para depois.** Sai do lançamento: painel assinado, teste no Premiere, versão UXP. O build de cliente não leva a pasta do painel nem a sincronização dele. A criação de efeitos com IA hoje só tem tela no painel: se for entrar no lançamento, a tela vai para dentro do app.

**Hoje:** o app roda no Mac do Eduardo, conta em modo local (127.0.0.1:8800), Mercado Pago testado só contra uma simulação. Atualização vem da cópia-mestra em Downloads. Para outros Macs existe o gerador de instalador (seção 3).

## 1. Servidor de pagamento no ar (pré-requisito do pagamento; o site de vitrine pode ser estático)
- Render: serviço web US$ 7/mês + Postgres US$ 6/mês ≈ US$ 13/mês (workspace Hobby US$ 0). **Precisa do OK dele.**
- GitHub ligado (repositório privado para o Render).
- Domínio (checar a marca no INPI antes).
- Serviço de envio de e-mail: "Esqueci a senha" e o aviso antes da 1ª cobrança.

## 2. Validar o pagamento (Mercado Pago Assinaturas)
1. Eduardo cria a aplicação em Mercado Pago Developers na conta que recebe; começa com credenciais de **teste**.
2. Claude roda o fluxo dentro do app com usuários e cartões de teste do MP: cartão com 90 dias grátis, 1ª cobrança no fim do teste, recusa, cancelamento no teste e depois, código promocional, troca para R$ 34,99 depois do 300º, aviso (webhook precisa de endereço público).
3. Credenciais de **produção** coladas pelo Eduardo no Render (Claude não cola credenciais); /admin → "Ligar os planos no Mercado Pago".
4. Teste real com o cartão dele: assina e cancela.
- Taxa (cartão, assinaturas): 4,49% recebendo na hora ou 3,99% em 30 dias. R$ 16,99 → ~R$ 0,76/0,68; R$ 34,99 → ~R$ 1,57/1,40.
- Nota fiscal de serviço: confirmar com contador (o Mercado Pago não emite).

## 3. Instalador de Mac (gerador pronto em 18/11/2026)
- **Onde:** `Downloads/Future Sound (instalador)/` no Mac do Eduardo (com `LEIA-ME.txt`). Dois cliques em `Gerar instalador.command`; sai `Future Sound <versão>.dmg` na mesma pasta, e tudo o que aparece no Terminal fica em `registro.log` (o Claude lê pela ponte do Mac).
- **O que o gerador faz:**
  1. **Cópia limpa:** copia a cópia-mestra e tira o painel do Premiere, o `premiere.py`, a criação de efeitos com IA (`sfx_ia`, `efeitos_criar.py`), as cópias `.bak` e o `__pycache__`.
  2. **Login:** com `CONTA="livre"` também tira o `conta.json`, `contas/` e `contas_local.py`. Sem o conta.json o app abre com tudo liberado, porque o servidor de contas ainda não está no ar; com o modo local, quem instalasse ficaria preso na tela de assinar. Quando o servidor estiver no ar: `CONTA="servidor"`.
  3. **Versão no Info.plist:** grava a versão do VERSAO e o texto do pedido de acesso à pasta Downloads.
  4. **Lançador:** troca o lançador bash por um executável do Mac, porque a Apple só notariza app com executável principal Mach-O. É o `recursos/lancador.c`, chip Apple + Intel, compilado na hora pelo clang (reserva pronta em `recursos/lancador-universal`, feito com zig). Ele chama `Contents/Resources/lancador.sh`, o mesmo script.
  5. **Assinatura:** com o "Developer ID Application" do Keychain (hardened runtime, timestamp).
  6. **O .dmg:** HFS+, com o fundo `recursos/fundo.png` e `@2x` (desenho em `recursos/desenha-fundo.py`). App em (170, 190) e Aplicativos em (490, 190), ícones de 112 px, janela 660 x 400 arrumada pelo Finder via AppleScript. Os nomes que o Finder escreve ficam sobre pílulas de tom médio, que leem no tema claro (nome preto, contraste 4,0) e no escuro (nome branco, 5,2).
  7. **Notarização:** pelo `notarytool`, com o perfil `future-sound` no Keychain (criado na primeira vez com o e-mail do Apple ID e uma senha de app, digitados pelo Eduardo). Depois grampeia (`stapler`) e confere com `spctl`.
  - Sem certificado ou sem as ferramentas de linha de comando, sai sem assinatura e avisa.
- **Testado:** na nuvem, com o Mac simulado e a cópia real do app, em 4 cenários (tudo certo, sem certificado, Apple recusando, sem o perfil da notarização). **Falta rodar no Mac** e conferir o .dmg num Mac limpo.
- **App 1.26.4 (para rodar em outro Mac), gravada na cópia-mestra:**
  - a cópia do registro em `Downloads/Future Sound (app)/.registro.log` só é escrita se a pasta já existe, então não cria pasta no Mac de quem instalou;
  - o cache do Python fica em `Application Support/VMF Ferramentas/pycache` (`PYTHONPYCACHEPREFIX`), porque o app assinado não pode mudar por dentro.
- **Decisões (18/11):** o Eduardo tem a conta Apple Developer. Sem atualização automática por enquanto: cada versão vira um .dmg novo, e instalar por cima mantém músicas e ajustes. Quem abre o app direto do .dmg também instala, porque o `gerente.py` copia para Aplicativos sozinho.
- **Falta:**
  - certificado Developer ID Application, se ainda não existe (só o dono da conta cria);
  - `xcode-select --install`;
  - senha de app em account.apple.com;
  - rodar o gerador;
  - testar num Mac limpo (primeira abertura: 5–15 min instalando o motor; precisa de internet).
- Python e dependências: hoje instalados na 1ª abertura (5–15 min). Sugestão para depois: núcleo dentro do app, modelos pesados baixados sob pedido (como o gerador de efeitos).
- Atualização pelo servidor ou pelo site em vez da pasta Downloads (para depois).
- ~~Painel do Premiere assinado~~ (fora do lançamento, 16/11). Quando o painel for lançado: .zxp assinado, instalado pelo app, sem PlayerDebugMode e sem a ponte de teste.

## 4. Antes de cobrar (licenças e jurídico)
- Removedor de voz: Demucs (4/6 faixas) não pode ser vendido; BS-Roformer (qualidade Máxima) sem licença clara. Sem troca, o plano fica só com a qualidade Rápida.
- Baixadores: risco com termos das plataformas e com o Mercado Pago.
- Coleção pré-selecionada de trilhas: distribuir música comercial na assinatura precisa de licença (ou só indicar as trilhas e o usuário baixa).
- ffmpeg GPL: build próprio LGPL ou publicar o código.
- Gerador de efeitos (Stable Audio Open Small): registro gratuito na Stability AI para uso comercial e "Powered by Stability AI" (só se os efeitos com IA entrarem).
- Termos de uso e privacidade (LGPD) revisados por advogado; CNPJ, razão social e endereço no site (Decreto 7.962). Rascunhos de Termos, Privacidade e Licenças: https://claude.ai/artifact/SGkeu32aJVZRAvbrESDa3Y
- Promoção dos 300: regras escritas nos termos (quem conta, o que acontece se cancelar e voltar).

## 5. Produto pronto para outra pessoa (acrescentado em 16/11)
- Primeira abertura num Mac que não é o do Eduardo: tela de boas-vindas com progresso (hoje 5–15 min instalando o motor) e teste em Mac "limpo". O primeiro passo (uv, Python e a janela, 1 a 3 min) só mostra uma notificação do macOS: vale uma tela própria. O lançador roda no chip Apple e no Intel; decidir se vende para Intel.
- ~~Teste no Premiere~~ (painel fora do lançamento). Se os efeitos com IA entrarem: levar a tela de criar para dentro do app e testar a instalação do gerador no Mac do Eduardo.
- Botão "enviar relatório de erro" (hoje o registro fica só no Mac da pessoa) e canal de suporte.
- Modelos de IA: hoje baixados de sites de terceiros (Hugging Face etc.); para produto pago, guardar cópia própria onde a licença permitir.
- Motor de trilha v4: esperando a escuta do Eduardo (não bloqueia o lançamento).
- **(Para quando o painel for lançado) Painel em CEP tem prazo:** no Premiere, a Adobe desliga os painéis CEP por padrão em dezembro de 2028 e remove em dezembro de 2029 (UXP pronto desde o MAX 2026; loja deixa de aceitar CEP novo em dezembro de 2027). Não bloqueia; planejar a versão UXP do painel para 2027. Fonte: developer.adobe.com/uxp/migration-center.
- Beta fechado com 5 a 10 editores do VMF antes de abrir para todos (o instalador sem login já serve para isso).

## Só o Eduardo pode
OK dos gastos (Render, Apple) · certificado Developer ID Application e senha de app da Apple · rodar o gerador do instalador · criar a aplicação no Mercado Pago e colar as credenciais · ligar o GitHub · comprar o domínio · advogado e contador · razão social e CNPJ para os Termos · música e voz liberadas para os exemplos da página.

## Ordem sugerida
Rodar o gerador e testar o .dmg num Mac limpo → beta fechado com os editores (sem login) → conta completa no app (recuperar senha, código promocional, Minha conta no app, promoção dos 300) → servidor de pagamento no ar → pagamento dentro do app validado em teste → instalador com `CONTA="servidor"` → teste real de pagamento → licenças resolvidas → site de vitrine com o download → lançamento.
