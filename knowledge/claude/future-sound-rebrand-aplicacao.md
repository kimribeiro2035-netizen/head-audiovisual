---
tags: [future-sound, marca, rebrand, logo, icone, fonte, aplicacao, missao]
criado: 2026-11-09
fonte: chat da logo do Future Sound
---
> **Para o chat do Future Sound.** Os arquivos estão no `future-sound-rebrand.zip`, que o Eduardo encaminha (entregue no chat da logo em 09/11). Sem o zip, baixe-os do design system: https://claude.ai/artifact/92pqjbg9Wab2hdnebE6L9H (logo, ícones, fontes e animação).
# Future Sound · rebrand (logo, ícone e fonte) para aplicar no app

Pacote da marca nova, aprovada pelo Eduardo em 05/11/2026 ("Vai ser essa com o ícone") e 09/11/2026 (animação).
Tudo o que está aqui é final. **Não redesenhe nada:** só aplique.

- Design system com as regras completas: https://claude.ai/artifact/92pqjbg9Wab2hdnebE6L9H
- Histórico das decisões: `claude/future-sound-logo-esbocos.md` (projeto vmf).

## A marca em 30 segundos
- **Símbolo:** uma gota caindo na água, com o **keyframe** (losango) no lugar da gota de cima.
- **Nome:** `futuresound`, minúsculo e colado: "future" fino (Plus Jakarta Sans 300) e "sound" pesado (Archivo 900).
  - Em texto corrido o nome é "Future Sound".
  - Os SVGs da logo estão **em curvas**: nunca redigite o nome com a fonte.
- **Cores da logo:** prata no preto (principal), branco, preto e grafite.
  - O **limão continua sendo a cor de ação do app, mas não entra na logo**.
- **Fonte do app:** sai a SF Pro (fonte do sistema), entra a **Plus Jakarta Sans**. A **Archivo** fica só para títulos grandes.

## O que trocar, onde

### 1. Ícone do app (Dock, Launchpad, Finder)
- **Use o ESCURO** (quadrado #121416 com a gota branca). O prata é alternativa.
- **Montar o .icns no Mac:** `iconutil -c icns icone-do-app/AppIcon-escuro.iconset -o AppIcon.icns`.
  - O pacote já traz `icone-do-app/AppIcon-escuro.icns`, feito fora do Mac. O do `iconutil` é o oficial.
  - O iconset usa a **versão pequena** (anéis simplificados) em 16 e 32 px, e a completa de 64 px para cima. Não troque isso: a 16 px a completa vira mancha.
- **Substituir** `Future Sound.app/Contents/Resources/AppIcon.icns` na cópia-mestra.
  - O `fsapp/icone/` e o `icone.py` (ícone limão com barras) ficam aposentados.
- **Atualizar o Dock:** `touch "/Applications/Future Sound.app"` e `killall Dock`. Se ainda aparecer o ícone velho, é o cache: `sudo rm -rf /Library/Caches/com.apple.iconservices.store` e reiniciar.

### 2. Dentro do app (`Contents/Resources/app/web/`)
- **Barra lateral e cabeçalho** (no lugar do nome em texto, em `--fs-logo-branco`):
  - com espaço: `logo/future-sound-assinatura-horizontal-branco.svg`, com 28 a 32 px de altura;
  - na barra estreita ou recolhida: só `simbolo/future-sound-simbolo-pequeno-branco.svg`, com 22 a 28 px.
- **Tela de entrar** (sobre o cetim):
  - logo: `logo/future-sound-assinatura-empilhada-branco.svg`, **fora do cartão de vidro**, acima dele, com 90 a 120 px de altura;
  - opcional: tocar uma vez `animacao/future-sound-logo-animada-v7.mp4` na abertura (4,6 s) no lugar da logo parada, mudo ou com som (o som está no arquivo). Respeitar "reduzir movimento" do Mac, mostrando a logo parada.
- **Página de abertura / carregamento** (`janela.py`): símbolo grande branco no centro. Pode ser a animação.
- **Fonte:**
  1. copiar a pasta `fontes/` para `web/fontes/`;
  2. incluir `fontes/fontes.css` e depois `marca.css` no `index.html`;
  3. trocar a família de texto do CSS atual (hoje SF Pro / -apple-system) por `var(--fs-fonte)`.
- **Regras da fonte:**
  - **Plus Jakarta Sans** (`--fs-fonte`):
    - texto 400;
    - rótulos e abas 500;
    - botões 600;
    - títulos de seção 700.
  - **Archivo** (`--fs-fonte-titulo`), 800 a 900: **só** títulos grandes e números de destaque, com letter-spacing negativo (-0.02 a -0.04em). Nunca em texto corrido.
  - Tempos, BPM, tom e durações com `font-variant-numeric: tabular-nums` (classe `.fs-numeros`).
  - **Cuidado com as variáveis em hex** que as ondas usam (`--tx`, `--tx2`, `--tx3`, `--ac` somam opacidade com `cor+'66'`): troque só a família da fonte, não mexa nessas cores.
- **Conferir:** acentos (ã, ç, é) em todas as telas; botões e chips não estouram com a fonte nova, porque a Plus Jakarta é um pouco mais larga que a SF Pro (ajustar padding se precisar); 1440 e 400 px sem rolagem lateral.

### 3. Painel do Premiere (`com.vmf.futuresound`)
- **Ícones** de `web-e-premiere/`, 23 px e @2x. No `CSXS/manifest.xml`, dentro de `<UI>`:
  ```xml
  <Icons>
    <Icon Type="Normal">./icones/premiere-painel-normal.png</Icon>
    <Icon Type="RollOver">./icones/premiere-painel-passar.png</Icon>
    <Icon Type="DarkNormal">./icones/premiere-painel-tema-claro.png</Icon>
    <Icon Type="DarkRollOver">./icones/premiere-painel-tema-claro-passar.png</Icon>
  </Icons>
  ```
  - "Dark" no CEP é o ícone para quando a interface do Premiere está **clara**, por isso ele usa os `tema-claro`.
  - Copiar os 8 PNGs (com os @2x) para `icones/`.
- **Cabeçalho do painel:** `simbolo/future-sound-simbolo-pequeno-branco.svg` (18 a 22 px) + "Trilha" em Plus Jakarta 600.
- **Fonte:** a mesma do app (`fontes.css` + `marca.css`).

### 4. Site (`/entrar`, `/cadastro`, planos)
- **Favicon** (`web-e-premiere/`):
  ```html
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32.png" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
  ```
- **Cabeçalho:** `logo/future-sound-assinatura-horizontal-branco.svg` (fundo escuro) ou `-preto.svg` (fundo claro).
- **Login e cadastro:** igual à tela de entrar do app.
- Fonte igual ao app.

### 5. Instalador (.dmg) e checkout do Mercado Pago (fundo claro)
- `logo/future-sound-assinatura-horizontal-preto.svg`. Para o Mercado Pago, exportar PNG de 600 px de largura.

## Regras que não podem quebrar
- **Respiro:** a área livre em volta da logo é 25% da altura do símbolo. Os SVGs já vêm com esse respiro: **não corte a margem**.
- **Mínimos:**
  - assinatura horizontal: 120 px de largura;
  - nome sozinho: 80 px;
  - símbolo completo: 40 px. Abaixo disso, a versão **pequena**.
- **Prata só em fundo escuro liso.** Sobre o vidro, foto ou vídeo, use o **branco**. Em fundo claro, **preto** ou grafite.
- **Nada de sombra, contorno, brilho, vidro ou limão na logo.** O vidro é do app; a logo fica chapada por cima.

## Arquivos
| Pasta | O que tem |
|---|---|
| `logo/` | assinatura horizontal, empilhada e só o nome, em 4 cores (SVG em curvas) |
| `simbolo/` | símbolo completo e pequeno, branco e preto |
| `icone-do-app/` | escuro e prata, completo e pequeno (SVG + PNG 1024), `.iconset` e `.icns` |
| `web-e-premiere/` | favicon (svg, 16/32/48, apple-touch 180) e ícones do painel (normal, passar, tema claro, @2x) |
| `fontes/` | Plus Jakarta Sans 300–800 e Archivo 700–900 (woff2 para app e site, ttf para instalar no Mac), `fontes.css`, licenças OFL |
| `marca.css` | cores e fontes em variáveis CSS |
| `animacao/` | logo animada v7 (MP4 com som). A versão com fundo transparente (ProRes 4444) vai à parte |

## Depois de aplicar
Mandar ao Eduardo:
- prints do Dock (grande e pequeno);
- a tela de entrar;
- a barra lateral;
- o painel do Premiere nos temas escuro e claro;
- o favicon no navegador.

Registrar a versão no doc `claude/vmf-ferramentas-remover-voz-e-baixar-video.md`.

## Pendente fora do app
Busca no INPI e na web por "Future Sound" antes de usar a marca na venda. O registro é com advogado.

## Aplicado no app (chat do Future Sound, 09 e 10/11/2026)
- **1.23.0:**
  - ícone escuro;
  - assinatura horizontal na barra lateral e símbolo pequeno na janela estreita;
  - assinatura empilhada fora do cartão na tela de entrar;
  - símbolo grande na abertura e na página de erro;
  - Plus Jakarta Sans e Archivo locais, sem o Google Fonts;
  - favicon;
  - painel do Premiere 0.1.2 com os ícones e o símbolo.
  - Detalhes em `claude/vmf-ferramentas-remover-voz-e-baixar-video.md`.
- **1.23.1: posição do símbolo no ícone** (o Eduardo: "não gostei do ícone, não ficou centralizado").
  - **Causa:** o peso dos anéis embaixo deixava o centro visual 11% abaixo do meio do quadrado, e a caixa do símbolo já estava 14 px baixa a 1024 px.
  - **Escolha:** o Eduardo escolheu, entre cinco, a **opção C**: o símbolo sobe 60 px a 1024, ou 6%, sem mudar desenho nem tamanho.
  - **Atualizar no design system e nos SVGs de origem:**
    - `future-sound-icone-app-escuro.svg`: `translate(156.13 290.48)` → `translate(156.13 230.48)`;
    - `future-sound-icone-app-pequeno-escuro.svg` e `favicon.svg`: `translate(157.7 271.9)` → `translate(157.7 211.9)`;
    - o mesmo vale para o ícone prata, se for usado.
- **O `.icns` do pacote** não tinha o 16 e o 32 px simples (`icp4`, `icp5`). O app usa um montado com os 10 tamanhos do iconset, na ordem do `iconutil`.
- **1.24.1: logo animada na abertura** (o Eduardo: "usa a animação da logo pra essa intro").
  - **Como toca:** a v7 sem o som, em tela cheia (`object-fit: cover`, fundo #060808 igual ao do vídeo), embutida na página de abertura (`janela.py`), porque a janela abre antes do servidor.
  - **Entrada no app:** só quando a animação acaba (limite de 6,5 s). Se ainda estiver carregando, o cartão "Abrindo…" aparece embaixo da logo.
  - **Sem animação:** com "reduzir movimento", ao reabrir depois de uma atualização, ou se o vídeo não tocar em 1,5 s, fica o símbolo parado e o app entra na hora.
  - **Som:** a animação ficou muda de propósito, porque o app abre todo dia. Para ter som, é só pedir.
- **Ainda não aplicado:** site (`servidor-de-contas`), `.dmg` e Mercado Pago.
