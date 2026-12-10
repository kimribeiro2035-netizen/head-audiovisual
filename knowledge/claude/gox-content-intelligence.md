# GoX Content Intelligence — camada editorial da biblioteca (01/10/2026)

Missão operacional recebida em PDF ("GOX CONTENT INTELLIGENCE"), implementada como a aba **Inteligência** da ferramenta: https://claude.ai/artifact/BPFFa6oiDuD22UM1UDazs3

## Fluxo central
REFERÊNCIA → CLASSIFICAÇÃO → LEITURA DO MODELO → EXTRAÇÃO DO PADRÃO → COPY E VARIAÇÕES → DEMANDA.

## Como funciona na ferramenta
- **Nova referência**: link, perfil, título/legenda, métricas (curtidas/comentários/compartilhamentos) e o campo decisivo — *o que acontece na peça*, cena a cena. É dele que o agente extrai o mecanismo.
- **Ler e classificar** (capability `sample`): devolve `cls` (território, formato, hook, função, tom, ritmo, densidade, retenção, payoff, CTA, tags), `modelo`, `formula`, `aderencia`, `ideias` e `copies`. As métricas entram no prompt como evidência: a proporção compartilhamento/comentário é tratada como sinal de função.
- **Gerar demanda**: converte a ideia mais forte em brief operacional (objetivo, público, formato, tema, hook, roteiro numerado, texto na tela, b-roll, ritmo, payoff, CTA, observações) com o critério de resultado do perfil — reunião agendada no Franquias, conversa no WhatsApp no Assinaturas.
- Banco: coleção `intel` no db do artifact; `INTEL_BASE` no código é a base de leitura. Fora do visualizador do Claude, cai em localStorage e o agente não roda.
- Regras travadas no prompt: posicionamento premium, voz da marca, ritmo do rosto, um CTA por peça, nada de número de franquia inventado (`[a validar]`), e **sinalizar baixa aderência em vez de forçar a adaptação**.

## Kit 1 — as 6 referências, lidas
Não é um bloco só. São três mecanismos, e um deles é contra-exemplo.

**ASMR de carro — 01 VW Middle East (64,3 mil ❤️ / 668 💬 / 762 ↗️) · 02 @liamhfit GLC 43 (41,1 mil / 84 / 2.214) · 03 @umashankar04 Porsche 911 (16,6 mil / 36 / 244)**
O som substitui a copy. O 02 tem 26 compartilhamentos por comentário: é máquina de alcance e repasse, não de conversa. O 03 é o mais fraco dos três e por isso o mais útil — prova que o formato não carrega sozinho; o som precisa contar alguma coisa. Entrou no banco com **aderência baixa, sem demanda**, como contra-exemplo.
→ Fórmula: [5-8 micro-cenas de detalhe] × [um som isolado por cena] × [zero locução] × [plano final do objeto inteiro].
→ Demanda gerada: "O som de uma assinatura" — reels 15-20 s, sem rosto, captação na garagem GoX com microfone colado na fonte.

**Publi de creator na rotina — 04 @marianakupfer × BYD (425 / 66 / 6) · 05 @marisaad × Zeekr (4.496 / 85 / 7)**
Mesma embalagem, motores opostos. No 04 a rotina é o assunto e o carro é coadjuvante: alcance baixo, proporção de conversa alta — é a ideia-mãe da GoX contada por outra marca. No 05 o carro é o assunto e vira lista de features: dez vezes mais alcance porque a marca é desconhecida e a pessoa está aprendendo algo novo. O fecho em pergunta ("já conhecia essa marca?") é o que falta no @goxfranquias — dá permissão de não saber.
→ Demandas geradas: "Uma semana, três carros" (Assinaturas, liberdade de escolha) e "Você já sabia que dá para franquear isso?" (Franquias, mercado, máximo 3 atributos em vez de 5).

**Pergunta de comunidade — 06 @legattaautomobili (11,9 mil / 30 / 5)**
Custo zero, alcance alto, conversa nenhuma. Pergunta genérica recebe curtida, não resposta — quem curte diz "sim, sou eu" e vai embora. Para virar conversa precisa custar algo: duas opções concretas, ou tocar numa objeção real.
→ Vai para stories com enquete, nunca para o feed: no feed queimaria um dos três lugares da semana por alcance que não vira reunião.

## Pendências
- Os vídeos em si não foram assistidos — o player do Instagram não renderiza em captura. A leitura saiu de autor, legenda completa e métricas. Se alguém descrever as cenas, rodar "Ler e classificar" de novo refina.
- Investimento, retorno, praças e crescimento de mercado seguem `[a validar]` nas copies e demandas geradas.
