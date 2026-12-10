# Fábrica de Sites (VMF) · captação ao caixa

Pesquisa e ferramenta feitas de 13 a 14/11/2026 a pedido do Eduardo. Em 14/11 a ferramenta de captação virou o sistema único de vendas de sites e ganhou o nome **Fábrica de Sites**. Ela juntou a planilha "Controle de Clientes e Sites" e a Central de Sites (as duas só tinham exemplos), ganhou anúncios, atendimento e criativos, e foi publicada no Render para os devs.

- **Ferramenta (versão no Claude):** https://claude.ai/artifact/KdeS7cZJtYvWoLJ2DP34X2 · "Fábrica de Sites · VMF" (privada do Eduardo até ele compartilhar). É onde estão os 890 leads.
- **Versão no servidor (Render), para os devs:** https://vmf-funil-sites.onrender.com · tela de login (usuário `vmf`, senha definida pelo Eduardo na variável APP_PASSWORD do serviço no Render). O navegador fica conectado por 30 dias. Começou sem dados: a base é levada por backup.
- **Código:** GitHub privado `kimribeiro2035-netizen/vmf-funil-sites` (README com a arquitetura). Render: blueprint `exs-dbscsmifngtc73ccj24g`, serviço `srv-dbscspjrjlhs73dra3o0`, Postgres `dpg-dbscja49v7es73cb15eg-a`. Plano gratuito. **O Postgres gratuito expira em 14/12/2026**: passar para um plano pago antes de usar com dados reais.
- **Documento da pesquisa e do plano:** https://claude.ai/artifact/7MB2mfXKwMKMx7XUyxm1oA
- A Central de Sites (UAqL7jTTWHznLMVhCJHMsP) e a planilha (52h3EiMJje4RfWm6CoLr8Y) ficaram sem uso. Apagar só com o OK dele.

## Regras do Eduardo
- Nome do sistema: **Fábrica de Sites**.
- Lead só serve se tiver **WhatsApp** (celular). Sem WhatsApp, contato pelo **Instagram**. Sem os dois, não entra.
- Fluxo do tráfego: anúncio → "Saiba mais" → WhatsApp com mensagem pronta → atendimento inicial humanizado que puxa as informações → X1 → venda.
- Preço: os criativos dizem R$ 597 ou 12x de R$ 53. Ele falou em "300 e pouco": confirmar e colocar em Mensagens e metas → valor padrão.
- Criativos rodam sozinhos, em loop, na galeria (pedido de 14/11).

## Telas
- **Painel:** hoje (abordar, em conversa, lembretes, X1, cobranças atrasadas); vendido, recebido, a receber, meta do mês com ritmo; funil completo por coorte com tabela por origem; vendas por mês; tráfego; resposta por nicho; base de leads.
- **Captação:** Fila do dia (WhatsApp / Instagram / Lembretes), Atendimento, Leads, Regiões e estratégia.
- **Tráfego:** Anúncios (campanhas com código, custo por lead, custo por venda, retorno, link wa.me) e **Criativos**.
- **Vendas:** Clientes e sites, Cobranças, Vendedores.
- **Configuração:** Trazer leads (com **Backup da base**: exportar e importar tudo em JSON), Mensagens e metas, WhatsApp automático.

## Criativos (14/11)
- 17 sites × feed 4:5 e stories 9:16, vídeo MP4 e imagem PNG. Origem: `~/Downloads/vmf-sites-*` no Mac do Eduardo. Ficam como assets do artifact e em `public/media/` no repositório.
- Ordem e código fixos: C01 BTC Markets, C02 Campy, C03 Cedro, C04 Engaged, C05 FXIFY 2, C06 FXIFY, C07 FXology, C08 GoX Assinaturas, C09 GoX Franquias, C10 LifeMed, C11 Machina Fusion, C12 Mustang, C13 Noomo Labs, C14 Syry Tour, C15 Tidy, C16 Travel Globo, C17 Unseen Studio.
- Mensagem do anúncio leva `CAMPANHA-Cnn` (ex.: VMF1-C02). O lead e a venda ficam ligados à campanha e ao criativo (`criativoId` = `cr-<slug>`).
- Coleção `criativos` guarda status (pronto, rodando, pausado, reprovado), campanha e autoria. Só os dois da GoX estão como "feito pela VMF". Os outros 15 mostram sites de outras empresas: confirmar autorização antes de anunciar.

## Banco
- `leads`: status novo/abordado/respondeu/x1/fechado/sem_resposta/perdido/nao_contatar; `origem`; `campanhaId`; `criativoId`; `qualif`; `conversa` [{de, txt, t, via}]; `hist`.
- `vendas`, `campanhas`, `criativos`, `config/geral`, `pesquisa/*`.
- Versão no Claude: capacidades `db`, `sample`, `assets`, `downloads`. Versão no Render: Postgres (tabela `docs (col, id, data jsonb)`), tempo real por SSE, e um `shim.js` atende o mesmo `window.claude.use(...)`. O `index.html` é o mesmo nas duas versões (`build.sh` copia). Login por tela com cookie assinado; Basic auth também vale (para curl).

## WhatsApp: pesquisa de 14/11
- Não existe envio sem número. Todo caminho manda de um número: a API oficial ou as bibliotecas não oficiais (Baileys, Evolution API, whatsapp-web.js), que pareiam um número por QR.
- **API oficial (Cloud API):** mensagem do cliente e resposta em até 24h são grátis; quem vem de anúncio de clique para o WhatsApp abre 72h grátis. Abordagem fria exige opt-in e modelo de marketing aprovado (cerca de R$ 0,32 por mensagem no Brasil). Para lista fria do Maps, viola a política.
- **Não oficiais:** grátis, mas contra os termos; o número costuma ser banido em semanas ou meses, sem recurso. Só com chip separado e em volume baixo.
- Decisão aplicada: abordagem do Maps segue semi-automática (fila + wa.me, até 40 por dia). O que chega pelo anúncio vai pelo número oficial. A versão no Render já tem o webhook `/webhook/whatsapp`: cria o lead, liga campanha e criativo, marca resposta de lead do Maps, e manda a resposta da IA pelo número oficial dentro das 24h. Falta colocar WA_TOKEN, WA_PHONE_NUMBER_ID e WA_APP_SECRET no Render.

## Pesquisa por região (13/11/2026)
5.553 fichas do Maps, 12 cidades × 8 nichos. Sem site (inclui só rede social): Porto Velho 76%, São Luís 72%, Belém 67%, Manaus 65%, Salvador 64%, Natal 56%, Fortaleza 55%, Recife 55%, Balneário Camboriú 53%, Rio 44%, BH 41%, São Paulo 31%. Nichos: oficina e salão 69%, pet shop 67%, clínica odontológica 36%. Das fichas sem site, 61% têm celular, 7% só Instagram e 32% nenhum dos dois. Cetic TIC Empresas 2025 (B6), sem site: Norte 60%, Nordeste 54%, Sudeste 34%.
Base inicial: 890 leads reais (722 WhatsApp, 168 só Instagram).

## Pendente
- Eduardo: preencher nome, WhatsApp comercial, valor padrão e meta em Mensagens e metas; confirmar o preço; confirmar a autoria dos 15 criativos de terceiros.
- Levar a base para o Render: exportar backup na versão no Claude e importar na do Render. Antes, trocar o banco do Render para um plano pago.
- WhatsApp oficial: registrar o número na Cloud API da Meta e colocar as chaves no Render. A IA no Render pede ANTHROPIC_API_KEY.
