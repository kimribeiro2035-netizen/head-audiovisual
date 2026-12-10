# Escritório VMF · estudo semanal do gerente (07/11/2026)

**Leitura que fiz (ninguém acompanhou a rodada):** semana = 31/10 (depois do estudo anterior, 08h40) a 07/11. Números saem do banco `demandas` (63 documentos) e `portfolio` (48) lidos hoje; reprovações e aprovações que não estão no banco vêm dos docs do projeto criados ou atualizados na semana, com a fonte. O estudo anterior (VMF-054) **continua `entregue`, sem decisão sua** (nenhuma nota, ajuste ou histórico de aprovação), então **nada foi implementado** na página. Nenhuma regra, skill, sala ou demanda de outra sala foi alterada; nenhum crédito gasto. A skill `escritorio-vmf` não estava disponível nesta rodada; segui a `gerente-de-producao` e o doc do escritório.

## 1. A semana em números (banco)

| Indicador | Valor | Semana anterior |
|---|---|---|
| Demandas no banco | 63 (52 abertas, 11 concluídas) | 53 (42 / 11) |
| Entraram na semana | 10: VMF-054 a 063. **Todas registradas por rotina** (gerente lendo docs; a 056 pelo estudo do Editor). Nenhuma entrou pela sala que fez o trabalho | 9, todas pelo gerente |
| Concluídas na semana | **0** | 4 |
| Ajustes gravados em `ajustes` | **0** | 0 |
| Na mesa da reunião (`entregue`) | **10**: VMF-003, 007, 022, 027, 052, 053, 054, 055, 061, 063 | 6 |
| Entregues sem `entrega` preenchida | 3: VMF-003, 022, 027 (há 17 dias) | 3 (as mesmas) |
| Entregues com vídeo que toca na reunião | **0 de 10** (nenhuma mídia subida como asset) | 0 de 6 |
| Aguardando você | 26 | 20 |
| **Dependem de você no total** | **36** (26 aguardando + 10 na mesa) | 26 |
| Paradas há 7+ dias | 40 de 52 abertas (77%); 30 há 14+ dias. Mais velhas: VMF-033 e 034 (36 d), 039 (33 d) | 30 de 42 (71%) |
| Em execução | 5: VMF-001, 002, 045, 048, 058 | 4 |
| Mexidas na semana | 15 demandas | — |
| Abertas por cliente | GoX Franquias 16 · **VMF 15** (era 8) · Imobiliário 7 · GoX Loja 6 · GoX Assinaturas 4 · Altera Garage 3 · GoX Invest 1 | — |
| Portfólio | 48 itens (sem item novo há 2 semanas) | 48 |

**Carga por sala (abertas):** 3D 7 (todas paradas, nenhuma em execução) · dev 5 · motion 5 · designer 5 · gerente 4 · som 4 · editor 4 · estrategista 4 · diretor 3 · prompter 3 · voz 3 · pesquisa 2 · videomaker 1 · VFX 1 · copywriter 1 · roteirista 0.
- **Onde o trabalho real esteve:** Future Sound (som, dev, designer: motor de trilha v4, aba Efeitos, venda por assinatura, logo, painel no Premiere), VMF Legendas (dev, designer), voz (clone do Thiago), editor (trilhas dos criativos) e motion (Odonto Rio). Quase tudo é produto da VMF; GoX andou pouco.
- **Vazias ou paradas de fato:** roteirista (0), VFX e videomaker (1 cada, paradas há 17 dias), 3D (7 paradas), Imobiliário inteiro (7 demandas, 26 a 36 dias).

## 2. Padrões de ajuste por sala

No banco: nenhum ajuste novo. Nos docs, pelo menos **12 rodadas de reprovação** e **4 aprovações** aconteceram nos chats:

| Sala | O que aconteceu | Motivo que se repete | Fonte |
|---|---|---|---|
| som / editor | Bittersweet reprovada ("o início do vídeo está ficando sem trilha") + voz crua usada | começo sem corpo; voz não tratada | editor-vmf-aula-trilha (aula 1) |
| som / editor | Somewhere v1 ("não combinou", "corte perceptível no 19"), v2 ("tira essa pausa") → **v3 aprovada** | pausa no meio da frase; volta em ponto qualquer | idem |
| som | Sweet Disposition v1 (pausa + música com voz) e v2 (final); Imperius, Somewhere B e Numina (final seco); What a Wonderful World (começo mudo até 26 s) | **final** (6 de 8 reprovações da validação de ouvido); pausa; começo | editor-vmf-aula-trilha (aula 2); future-sound-motor-trilha-v4-licoes |
| som | **Rodada final 05/11: 7 de 7 passaram** → cerne do motor | — | idem |
| prompter / dev | Fundo do login (Seedance 2.5) "travado": movimento aos trancos | gerador entrega pulos a cada 4 quadros; corrigido em pós sem crédito | future-sound-venda |
| designer / dev | Painel do VMF Legendas "muito poluído" | excesso de controles à vista | vmf-legendas-visual-future-sound |
| designer | Logo Future Sound: tipografia aprovada 04/11; **logo fechada 05/11, 07h39** ("Vai ser essa com o ícone") | — | future-sound-logo-esbocos |

**Padrão:** o ajuste da semana se concentrou em **som (trilha)**, e o motivo número 1 foi o **final** (seco, fade, respiro curto), seguido do **começo sem corpo**. Isso virou regra escrita (o cerne) e 7 de 7 passaram depois, ou seja, a sala aprendeu dentro da semana. O problema é que **nada disso chegou ao banco**: o medidor "aprovadas de primeira" continua em 8 de 11 (73%), congelado desde 30/10.

**Quadro fora de sincronia (achado novo):** a VMF-060 ainda diz "Eduardo escolher o símbolo", mas o doc diz que a logo foi fechada em 05/11 e o pacote foi entregue. O motivo provável: o quadro diário procura docs **novos** pela data de criação, e o `future-sound-logo-esbocos` foi **atualizado** depois de criado (a lista do projeto só mostra a data de criação). Mesma coisa pode acontecer com qualquer doc reescrito.

## 3. Gargalos

1. **Suas decisões não passam pelo escritório.** Você aprovou a logo, o cerne do motor e a Somewhere v3 nos chats, e reprovou 12 rodadas também nos chats. No banco: 0 concluídas, 0 ajustes. A mesa da reunião só cresce (6 → 10) e ninguém a usa.
2. **36 itens dependem de você**, 77% das abertas paradas há 7+ dias. Várias já foram superadas (lista na proposta 2). O próprio estudo anterior está há 7 dias na mesa sem resposta.
3. **A mesa não tem nada para assistir:** 0 de 10 com vídeo que toca; 3 sem `entrega` há 17 dias; VMF-063 sem dizer onde está o arquivo; VMF-055 com o .mov só no Mac.
4. **Docs reescritos não são lidos pelo quadro diário** (VMF-060 ficou para trás).
5. Créditos da semana (dos docs): 12.400 Magnific no fundo do login (com o fluxo completo e seu ok) e ~466 Magnific nos testes de voz do Thiago. Sem gasto fora da regra.

## 4. O que aprendi do seu critério, por função

| Função | Aprendizado da semana | Fonte |
|---|---|---|
| estrategista | Sem sinal novo. Pendente desde 31/10: 2,7% é só do 718 Boxster, o site anuncia 1,9–2,5%; o 2,7% vale **só no criativo**. | gox-motion-assinaturas-para-invest; gox-voz-thiago-guia-de-fala |
| roteirista | Sem demanda na semana. | banco |
| copywriter | Texto para o clone do Thiago: sem "vocabulário de prospecto" ("disponibilizamos", "previamente estabelecidos"); estrutura dele (sujeito repetido, "E" encadeando, pergunta e resposta), não vícios. Aguarda seu OK. | gox-voz-thiago-guia-de-fala |
| pesquisa | Sem demanda na semana; VMF-039 e 051 paradas. | banco |
| diretor | Sem demanda na semana. | banco |
| videomaker | Sem demanda na semana; VMF-002 em "execução" há 17 dias sem mexer. | banco |
| prompter | Fluxo obrigatório seguido no fundo do login (storyboard → animático → ok → quadros-chave → mapas → rascunho 720p → 1080p). "Travado" reprova: movimento do Seedance aos trancos se corrige em pós (velocidade constante, fechar o loop), nunca com crossfade. | future-sound-venda |
| 3D | Sem sinal na semana; 7 demandas paradas. | banco |
| editor | Voz sempre a tratada (`*-esv2-speech-50p`), nunca a crua; a "curta" é a MINI (77 s); cada hook tem a sua trilha; ouvir os primeiros 8 s e os últimos 3 s antes de mandar. | editor-vmf-aula-trilha |
| VFX | Sem sinal na semana; VMF-006 parada há 17 dias. | banco |
| som | **Cerne aprovado:** só instrumental; sem pausa por padrão; corpo nos primeiros 8 s; final de verdade (parada ≥ 1 s, acorde final ou fim do arquivo), nunca seco nem fade; pico no CTA; trilha a 12,9 LU da voz, −6 dB nas partes explicativas. | editor-vmf-aula-trilha; future-sound-motor-trilha-v4-licoes |
| voz | Clone: GOX escrito "Goéks", valores e porcentagens por extenso ("dois vírgula sete por cento"), ~3 marcadores por minuto, nunca 13. Aguarda seu OK nas grafias. | gox-voz-thiago-guia-de-fala |
| motion | Odonto Rio: sem trilha sintetizada (só SFX); publicidade odontológica precisa de autorização da paciente e CRO do responsável antes de publicar. | odonto-rio-antes-e-depois-15s |
| designer | Painel "poluído" reprova: menos controles à vista, ação aparece no item escolhido. Logo: você decide pelo símbolo que você criou (gota com keyframe); limão é do app, não da logo; versão pequena própria para 16–32 px. | vmf-legendas-visual-future-sound; future-sound-logo-esbocos |
| dev | Teste só no projeto de teste, com trava; com vários projetos abertos, mostrar projeto + sequência e pedir confirmação. Venda: hospedagem e Beat This só com seu ok. | vmf-legendas-verificacao-0-3-0; future-sound-venda; editor-vmf-aula-trilha |

**Regras novas que ainda não estão na tabela "O Eduardo reprova quando…" da skill `gerente-de-producao`:**
- som: final seco, fade ou respiro curto como final; começo sem corpo nos 8 s; música com voz; pausa sem o editor pedir.
- editor: voz crua no lugar da tratada.
- prompter: movimento aos trancos entregue sem correção.
- designer: painel poluído.
- voz: número escrito em algarismo no texto do clone; texto de prospecto.
- motion: peça de saúde sem autorização e responsável técnico.

## 5. Pesquisa (sugestão, não regra)

Três buscas sobre o maior gargalo (decisões que acontecem fora do lugar onde são contadas):
- O tema que se repete nos guias de agência é que, quando a produção acelera, o gargalo passa da execução para a aprovação, e que feedback espalhado em canais diferentes custa mais rodadas do que a própria execução. A prática comum é um lugar só para registrar a decisão, mesmo quando a conversa acontece em outro canal ([Creative Profusion Shifts the Bottleneck to Approval](https://mtm-website-3y8.pages.dev/blog/the-cost-of-tool-fatigue), [GoProof](https://www.goproof.net/blog/how-to-diagnose-whats-slowing-down-your-creative-workflow), [Connexify](https://www.connexify.io/blog/creative-approvals-workflow-that-doesn-t-slow-production), [Q1Media](https://www.q1media.com/pages/case-studies-blogs/creative-revision-vortex)).
- Ferramentas de revisão de vídeo (Frame.io e similares) tratam a versão como unidade de aprovação, com comentário no tempo e histórico ([fast.io](https://www.fast.io/resources/video-review-and-approval.md), [Frame.io](https://frame.io/creative-management-platform)). O escritório já tem o [m:ss]; o que falta é a decisão do chat cair na versão certa.
- Gamificação de painel: os guias recomendam premiar qualidade e fechamento (o que foi resolvido), não volume ([Geckoboard](https://www.geckoboard.com/blog/zendesk-gamification-how-to-boost-morale-without-the-gimmicks), [Plecto](https://www.plecto.com/blog/gamification/team-engagement-and-gamification-dashboards/)).

## 6. Implementado nesta rodada

Nada. O estudo anterior (VMF-054) não foi aprovado nem comentado, então não havia melhoria aprovada para implementar.

## 7. Propostas (até 5; 2 de gamificação)

As 5 propostas de 31/10 continuam sem resposta. As três primeiras abaixo atualizam as de lá com os dados desta semana; as de gamificação foram trocadas por duas que atacam o problema real desta semana.

**1. Decisão do chat vira registro no banco (fluxo + rotina + skills)**
- Problema: 12 reprovações e 4 aprovações da semana ficaram só nos docs; 0 concluídas e 0 ajustes no banco; VMF-060 ficou para trás porque o doc foi reescrito.
- Mudança:
  - (a) o quadro diário das 23h47 passa a reler **todo doc ligado a uma demanda aberta** (campo `doc`), não só os docs novos;
  - (b) linha de reprovação no doc vira item em `ajustes` com prefixo "Doc:"; aprovação no doc vira o campo `decidido_no_chat` (data, frase sua, fonte), sem concluir;
  - (c) regra na skill `escritorio-vmf`: o chat que recebe "aprovado / reprovado / refaz" grava na demanda na hora;
  - (d) a tabela "O Eduardo reprova quando…" da skill do gerente ganha as linhas da seção 4.
- Esforço: baixo (prompt da rotina + texto de duas skills).
- Você decide: se a rotina pode escrever em `ajustes` e `decidido_no_chat` das salas, e se aprova a tabela nova.

**2. Mutirão de decisão + status `pausada` (estrutura)**
- Problema: 36 itens dependem de você; 40 de 52 abertas paradas há 7+ dias.
- Mudança: uma sessão de 15 min na reunião só para isto, com 3 botões por item (decidir, pausar, juntar) e o status novo `pausada` (sai da esteira e da contagem de paradas). Lista sugerida:
  - **fechar o que você já aprovou no chat:** VMF-060 (logo fechada em 05/11) e o cerne do motor na VMF-049;
  - **juntar:** 010, 011 e 012 → 045; 016 → 044/045; 005 → 049 (o motor v4 substitui a trilha refeita à mão); 024 → 042;
  - **pausar:** Imobiliário (028 a 034, 26 a 36 dias), 017, 018, 019 e 021 (ciclo 02 de 06/10), 037, 039.
- Esforço: médio (status novo na página + uma rodada de quadro).
- Você decide: quais ids fechar, juntar ou pausar, e se cria o `pausada`.

**3. Mesa da reunião só com entrega completa (fluxo)**
- Problema: 0 de 10 entregas com vídeo que toca; 3 sem `entrega` há 17 dias; 063 sem dizer onde está o arquivo; 055 com o .mov só no Mac.
- Mudança: a revisão do gerente devolve para `execucao` (motivo "Gerente: falta entrega/prévia") toda `entregue` sem resumo ou, quando é vídeo, sem prévia de até 20 MB. Aplicar já em 003, 022 e 027; pedir prévia da 055 e da 063.
- Esforço: baixo.
- Você decide: ok para devolver 003, 022 e 027 e para pedir as prévias.

**4. Gamificação: "Reunião de 10 minutos" (visual + fluxo)**
- Problema: a mesa cresceu de 6 para 10 e nenhuma foi decidida; entrar na reunião parece longo.
- Mudança: na estação Reunião, o botão vira "Reunião de 10 min · N prontas". Ele passa só as entregas completas (com resumo e prévia), mostra um cronômetro e "3 de 7 decididas". As incompletas aparecem desbotadas com o selo "falta prévia" e não entram. Ao zerar, a mesa mostra "Mesa limpa" com a data e o tempo da reunião, e a pilha de aprovadas da semana cresce na hora.
- Esforço: médio (uma tela na reunião que já existe, sem mexer na planta 3D).
- Você decide: aprovar o formato e o limite (10 min, sugerido).

**5. Gamificação: "Eco do chat" + placar honesto por sala (visual)**
- Problema: o que você aprova nos chats não aparece no escritório, e o medidor "de primeira" está congelado em 73% desde 30/10.
- Mudança: depende da proposta 1. A claquete com `decidido_no_chat` ganha um selo "você aprovou no chat · confirmar" com a sua frase; um clique conclui (é você quem conclui, não o gerente). A placa de cada estação mostra "de primeira: x/y" dos últimos 30 dias, contando também os `ajustes` vindos dos docs, e um selo quando a sala tem 3 aprovações seguidas sem ajuste; o selo cai no primeiro ajuste. Exemplo desta semana: som teria 0 de primeira na validação e depois 7 de 7 na rodada final.
- Esforço: baixo a médio (cálculo do banco + selo na claquete e na placa).
- Você decide: aprovar o selo de confirmar e a regra do placar (3 seguidas).

## Fontes no projeto
00-escritorio-vmf · 00-regra-obrigatoria-video-ia · vmf-ferramentas-ia-higgsfield-e-magnific · escritorio-estudo-semanal-2026-10-31 · editor-vmf-aula-trilha · future-sound-motor-trilha-v4-licoes · gox-trilha-criativos-bittersweet · future-sound-logo-esbocos · future-sound-venda · gox-voz-thiago-guia-de-fala · vmf-legendas-visual-future-sound · vmf-legendas-verificacao-0-3-0 · editor-vmf-estudo-semanal-2026-11-01 · odonto-rio-antes-e-depois-15s. Banco: https://claude.ai/artifact/KbzdLLkVpkDku6Je37VFKD (coleções `demandas` e `portfolio`).
