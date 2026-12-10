# Motor Editorial · Future Motion (03/12/2026)

Pedido do Luiz em 03/12, às 23h13: "Motor para o Future Motion e Future Luna", a partir de um anúncio de lançamento de SaaS que ele mandou. A regra veio às 23h28: **todos os frames devem ser atualizados**, ou seja, nenhum quadro congelado.

## A referência (decupada)
"Marklo", de @madebyveduboi: 55,8 s, dos quais 49 s são de anúncio e o resto é a cartela do perfil.

| Tempo | O que acontece |
| --- | --- |
| 0 a 3 s | Pergunta serifada palavra por palavra: "Still planning your marketing calendar in a spreadsheet?" |
| 3 a 5 s | Painel marrom com colagem de telas: "Performance data scattered" |
| 5 a 9 s | "across" + cadeia de logos em círculo + "or a ton of other apps." |
| 10 a 14 s | Foto, depois foto + painel: "But what if one tool showed you everything / in one place?" Sai com dissolução em pixels |
| 14 a 16 s | "Introducing" e o logo |
| 16 a 22 s | Calendário de UI com cursor; "Instantly" com cartões de números sobre foto |
| 22 a 28 s | Prompt digitado e enviado; o Campaign Brief preenche; "Generate Campaign" |
| 28 a 34 s | "into a cross-channel campaign." em colagem; painéis de receita |
| 34 a 39 s | "Execute like bigger brands"; pílulas Assign tasks / Set due date / Track progress |
| 39 a 49 s | "A teammate for all your busywork."; setas → ícone → lista de integrações; logo |

**A assinatura do estilo:**
- cada palavra cai de cima com desfoque e cor de chegada;
- letras piscam em itálico;
- uma palavra fica em itálico e ganha um rabisco embaixo;
- fundo claro com grade fina e manchas pastel;
- painel escuro para o problema.

## O motor
Código nosso: HTML com render determinístico, gravação quadro a quadro (Playwright + ffmpeg) e som sintetizado. Não usa nenhum arquivo do Agentic Motion Designer nem do Liquid Glass. As fontes são OFL. Pode ir no Future Motion Ads com o ok do Luiz.

- **12 cenas:** titulo, colagem, logos, foto, marca, tela, kpis, prompt, formulario, pilulas, integracoes e fim.
- **3 transições:** corte, desfoque e pixel.
- **Temas:** luna, futuremotion e neutro.
- **Formatos:** 16:9 e 9:16.
- **Som:**
  - efeitos por evento: tick, risco, pop, clique, tecla, whoosh, impacto e brilho;
  - cama própria no BPM, ou a trilha do Future Sound pelo campo `trilha`;
  - master a -14 LUFS.
- **Regra "todo quadro muda":** cada cena respira, com um empurrão de 3,5% e uma deriva. O `qa.sh` conta os quadros que mudam.

## Onde está
- **Mac:**
  - `Luna Projetos/2 Publicidade/motion/skills/motor-editorial-future-motion/`, com o zip ao lado;
  - uma cópia em `6 Videomaker do Futuro/pacote-dominio-vmf/03-vmf-motion-e-3d/skills/`.
- **Exemplos:**
  - `exemplos/luna/`: a demo, com as telas reais do Kit da interface e os gatos;
  - `exemplos/future-motion/`: tema futuremotion, sem imagens.
- **Antes da primeira gravação no Mac:** `npm i playwright && npx playwright install chromium` na pasta `motor/`, com ffmpeg e Python com numpy e scipy instalados.

## Demo Luna (render de 03/12)
`luna-editorial-16x9.mp4` e `-9x16.mp4`: 51,6 s, 30 qps.
- **QA:** 1548 de 1548 quadros mudam; nenhum quadro preto; -14,4 LUFS; pico de -0,9 dB.
- **Roteiro:**
  - "Ainda organizando a sua empresa numa *planilha*?"
  - Tarefas *espalhadas*, entre apps
  - "E se um time de IA cuidasse de *tudo*" e "num lugar *só*?"
  - Apresentando Luna
  - O canvas com cursor
  - "Na *hora*"
  - O prompt "Monta a campanha de dezembro da minha loja"
  - O briefing preenchendo
  - "virando um plano *completo*."
  - "Trabalhe como empresa *grande*" e as pílulas
  - "Um time inteiro para o seu *negócio*."
  - As integrações
  - "Seu time de IA, num lugar *só*." e "Toque em Saiba mais"
- **[a validar]:**
  - os números dos cartões (12, 48, 6) são exemplo de cena;
  - as integrações listadas precisam ser conferidas com os conectores reais;
  - as telas são do Kit da interface de 02/12 e podem estar velhas: recapturar.

## Próximos passos
1. O Luiz aprova a direção da demo (G-DC).
2. O FM Diretor Criativo assume a biblioteca de estilos e os moldes: 20 s "processo ao vivo", 30 s SaaS e 50 s lançamento.
3. Recapturar as telas atuais da Luna e gravar a versão final com a trilha do Future Sound.
4. Motions de CRM, Bumma e FutureCut no mesmo motor.
