# Editor VMF: plano de fases + pesquisa do motor de trilha v2 (28/10/2026)

Relacionado: [[editor-vmf]], [[future-sound-trilha-no-premiere]], [[modelo-de-trilha-motion-e-conteudo]], [[vmf-ferramentas-remover-voz-e-baixar-video]].

## Plano de fases (decisão do Eduardo: 3 meses de treino antes de avaliar)

Princípio: cada etapa da edição amadurece no seu ritmo. Só vai para o plugin o que já provou que acerta.

### Treino (meses 1 a 3, revisão no fim de cada mês)
1. **Decupagem:** transcrição, log de cada take, fala, takes bons/ruins.
2. **Organização:** bins, nomes, estrutura, uma pasta por demanda.
3. **Selects:** melhores takes e frases conforme o roteiro.
4. **Primeiro corte:** sequência na ordem do roteiro, sem cortar frase no meio.
5. **Versões de criativo:** mesmo corpo, troca de hook, versões longa e curta.
6. **Preparação de finalização:** texto e tempos para o VMF Legendas; marcadores de lettering e de trilha.
7. **Trilha** (entra mais à frente): editor marca momentos-chave; Eduardo escolhe a faixa no Future Sound; motor de trilha remixa no tamanho do vídeo.

### Avaliação (fim do mês 3)
Nota de maturidade por etapa: **Assistido** (corrige muito) → **Supervisionado** (ajusta pouco) → **Autônomo** (aprova sem mexer).
Métricas por demanda (relatório gerado pelo Editor VMF no fim de cada trabalho):
- % de cortes mantidos sem mexer;
- correções por sequência;
- erros por tipo (take errado, frase cortada, nome/estrutura, versão longa/curta trocada);
- perguntou quando devia / decidiu quando não devia;
- tempo do Eduardo por demanda.
Critério sugerido para "autônomo": ≥ 80% dos cortes mantidos e zero erro de estrutura em 5 demandas seguidas.

### Depois
8. **Padronização (mês 4):** o que for autônomo vira regra fixa e script (sem IA).
9. **Plugin de painel no Premiere (meses 5–6):** roda a parte de regra no Mac; chama IA só para julgamento.
10. **Escritório VMF (mês 6+):** relatórios e métricas por demanda no escritório.
11. **Revisão trimestral contínua:** o que amadurece migra para o plugin.

Aprendizado: depois de polir no Premiere, dizer no chat Editor VMF "terminei de polir, aprenda com as minhas mudanças" (grava em `~/Editing-Notes`).

## Motor de trilha v2: o que incorporar (para trabalhar mais à frente)

Base própria continua: Future Sound, `motor_trilha.py`, `montagem.py`, regras de mixagem aprovadas (modelo v1).

| Etapa | Hoje | Peça pronta |
|---|---|---|
| Batida e 1º tempo do compasso | regra própria (falhou: "compasso incerto" Nanda Devi, "144 ou 72" Numina) | **Beat This!** (CPJKU, 2024) — https://pypi.org/project/beat-this/ |
| Seções (intro, verso, refrão, ponte, final) | só subida de energia | **All-In-One** (MIT) — https://github.com/mir-aidj/all-in-one |
| Escolha das emendas | regra simples, blocos de 4 compassos | método do **reamix.me** (MIT; custo de emenda por fase, croma, energia e papel na estrutura + Viterbi até a duração exata; núcleo preso no REAPER, portar o método) — https://github.com/b451c/reamix.me |
| Drop na fala-chave | encaixe direto | **pontos obrigatórios** (ideia do radiotool, UC Berkeley) lidos dos marcadores do Editor VMF — https://ucbvislab.github.io/radiotool/algorithms/retarget.html |
| Volume e voz | regras de 21/10 | mantém |

Visto e descartado como motor: **Remix do Premiere** (só ajusta duração; não põe drop em marcador; sem script documentado). **Adapt da Epidemic Sound** (catálogo deles).

Teste planejado: atual × v2 nas mesmas faixas (New Worlds, Numina, Nanda Devi), medindo acerto de compasso e qualidade das emendas, antes de mexer no Premiere.

## Pendência: REA do Adapt (Epidemic Sound)
Pedido do Eduardo (28/10, 22:20): engenharia reversa do Adapt para ter a mesma capacidade de forma independente.
- Mesmo método do Future Sound (REA): ler no Chrome logado, só lendo; marcar cada achado como visto / inferido / desconhecido; reescrever do zero, sem copiar código, marca nem textos.
- Esperado: o processamento roda no servidor deles, então o modelo em si deve ficar "desconhecido". O que dá para extrair: o que ele faz, parâmetros, stems, fluxo e tela. A versão própria se monta com as peças acima + separação de faixas do Future Sound.
- Precisa: conta da Epidemic logada no Chrome e o ok do Eduardo para cada envio de arquivo a eles.
