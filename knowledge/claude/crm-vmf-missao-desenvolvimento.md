# CRM do Videomaker do Futuro · missão de desenvolvimento (aberta em 04/12/2026, 23h10)

## Ordem
1. Primeiro termina o CRM da Ribeiro Advocacia (time CRM, Maia).
2. Depois começa o CRM do Videomaker do Futuro.
3. Já agora: o Dev Secret constrói a Central de aprovação e a Biblioteca, que viram módulos desse CRM.

## O que é
A ferramenta em que o Luiz acompanha tudo dos projetos dele, cada um tratado como uma empresa: Luna, VMF, Future Sound, Future Club (com Future Glass e os plugins), FutureCut, Future Refs, CRM e os que vierem. O Claude (Head audiovisual) e os agentes do Luna atualizam o Luiz por ela.

## Módulos já pedidos pelo Luiz
- **Fila de aprovação, o centro do jogo e gamificada.** Entram arte, vídeo, post, copy, roteiro, agendamento, calendário, automação de Instagram e entrega de dev. Versão 0: https://claude.ai/artifact/3xuxRyvDrrZ9M91zS6xeGb
- **Demandas por projeto e por agente,** com status, prazo e quem trava.
- **Biblioteca, com um dashboard dedicado a tudo que se liga a ela:**
  - produção (o que cada agente entregou);
  - referências de copy, estilo visual, legenda e motion, com o motivo da escolha e onde foram usadas;
  - anúncios, a partir do `rastreamentodeanuncios` funcional, da Biblioteca de Anúncios da Meta e do TikTok Creative Center;
  - anúncios de concorrentes;
  - aviso do que envelheceu: criativo novo todo mês.
- **Leads e funil:**
  - o LOOPLY faz o comentário com palavra-chave, a resposta pública e a DM com algo grátis;
  - depois vêm o cadastro com WhatsApp, melhor e-mail e SMS, e a nutrição;
  - aparecem a quantidade de leads, os ativos, os bons leads e o momento de iniciar a automação de funil.
- **Dinheiro por empresa:** quanto entra, onde mais vende e quais leads mais compram, com todos os dados do lead guardados.
- **Estrategistas com time próprio:** funil de produto para todos os nichos (empresarial, marketing, dev, SaaS), ligado ao que roda em anúncio nas redes.
- **O CEO conversa por ela:** resumo do dia, o que mudou e as perguntas pendentes do Head audiovisual, para o Luiz não depender de abrir o chat.

## Princípios
- O Luiz é autista: tudo visual, dinâmico, em biblioteca com filtros, com uma decisão por vez e pouco texto.
- Ambicioso e bonito, com o Liquid Glass do Future Glass.
- App no Mac + web.
- O dev pesquisador busca repositórios prontos antes de construir, para gastar menos crédito e ir mais rápido.
- A ferramenta usa o que já existe no Luna: agentes, plugins, skills e motores.
- Infra pé no chão, até R$ 150 por mês (ver `~/Downloads/Dev Secret/00-MISSAO.md`).

## Insumo do GPT VMF
O GPT VMF é o Chief Innovation Officer do Videomaker do Futuro no ChatGPT. Ele diz o que precisa ver e como; os devs decidem layout e código. O pedido mandado a ele está abaixo, e a resposta entra na seção seguinte.

### Pedido ao GPT VMF
```
VMF, quero que você me ajude a pensar o CRM do Videomaker do Futuro do jeito que você, como Chief Innovation Officer da empresa, gostaria de usar no dia a dia. Você não precisa pensar em layout nem em código: quem desenha e programa é o nosso time de dev. Eu quero saber o que você precisa ver, em que ordem, com que destaque e para tomar qual decisão.

CONTEXTO
O Videomaker do Futuro virou um grupo: agência, produto, SaaS e publicidade. Cada projeto é uma empresa com faturamento próprio: Luna (a plataforma de agentes de IA), VMF, Future Sound, Future Club (que tem o Future Glass, o FutureCut e vários plugins dentro), Future Refs e os próximos. Cada empresa tem um time de agentes de IA trabalhando no app Luna: estrategista, copy, arte, motion, revisão, agendamento, devs, QA. Um CEO de IA (o Head audiovisual) recebe as demandas, distribui para os líderes de cada projeto e cobra.
O problema: numa empresa grande o dono fica sabendo de pouca coisa. Aqui o dono aprova quase tudo: arte, vídeo, copy, agendamento, calendário, automação de resposta no Instagram (a pessoa comenta uma palavra, a automação responde e manda uma DM com algo grátis para ela se cadastrar com WhatsApp, e-mail e telefone). Se não estiver num lugar só e visual, eu esqueço o que precisa ser atualizado, melhorado ou trocado. Anúncio que antes durava meses hoje pede criativo novo todo mês.
Eu sou autista e preciso de informação visual, organizada em biblioteca e filtros, uma decisão de cada vez e pouco texto. Muita informação ao mesmo tempo me trava.

O QUE O CRM JÁ PRECISA TER (pedidos meus)
1. Fila de aprovação como centro do jogo, gamificada, com tudo o que espera a minha decisão.
2. Demandas por empresa e por agente: o que está comigo, pronto para aprovar, fazendo, na fila, resolvido, e quem está travando.
3. Biblioteca com um dashboard próprio para tudo que se liga a ela: produção (o que cada agente entregou), referências escolhidas para copy, estilo visual, legenda e motion, biblioteca de anúncios, anúncios de concorrentes, e o que está velho e precisa ser renovado.
4. Leads e funil: quantos entraram, quem está ativo, quem tem cara de bom lead, em que etapa está, quando iniciar a automação de funil, e todos os dados do lead guardados.
5. Dinheiro por empresa: quanto entra, onde mais vende, quais leads mais compram.
6. Estrategistas de funil por nicho (empresarial, marketing digital, dev, SaaS), cada um com o seu time, sabendo o que está rodando em anúncio nas redes.
7. O CEO de IA me atualiza por ali: resumo do dia, o que mudou e as perguntas que ele precisa que eu responda, sem eu ter que abrir chat nenhum.

O QUE EU QUERO DE VOCÊ (responda nesta estrutura)
A. Sua visão em 5 linhas: para que esse CRM existe e como ele muda o meu dia.
B. A tela de abertura: as 5 a 7 coisas que eu tenho que ver primeiro quando abro, em ordem de importância, e por quê.
C. Os módulos: para cada um (aprovação, demandas, biblioteca e o dashboard dela, anúncios e concorrentes, leads e funil, dinheiro por empresa, estrategistas, conversa com o CEO de IA e o que mais você achar que falta), diga:
   - o que eu vejo em destaque;
   - que decisão eu tomo ali;
   - com que frequência eu entro (várias vezes ao dia, diário, semanal, mensal);
   - que alerta me chama para lá;
   - quais filtros eu preciso.
D. Gamificação: como transformar aprovar, decidir e acompanhar num jogo que me faça querer zerar a fila, sem virar infantil. Diga o que medir, o que premiar e o que mostrar.
E. Os números que importam: os 10 indicadores que um dono de grupo como o nosso precisa acompanhar, com a fórmula em palavras e de onde o dado vem. Não invente valores.
F. Como organizar várias empresas sem misturar: o que é comum a todas, o que é próprio de cada uma, e como eu comparo uma com a outra.
G. O que um CRM comum não tem e o nosso precisa ter por ser o Videomaker do Futuro (agentes de IA, audiovisual, referências, motion, criativo renovado todo mês).
H. Prioridade: separe tudo em "versão 1, para começar a usar já" e "depois", em no máximo 10 itens na versão 1.
I. Perguntas que você me faria antes de fechar o desenho, no máximo 5.

Escreva direto, sem enrolação, em tópicos curtos. Pense no futuro: como esse CRM vai precisar ser daqui a 1 ano, quando cada empresa estiver vendendo de verdade.
```

### Resposta do GPT VMF
Recebida em 04/12 às 23h25. O original em PDF, de 16 páginas, está em `~/Downloads/Dev Secret/3 CRM VMF/CRM_VMF_Visao_Estrategica_Completa.pdf` e é a referência oficial do que o dono precisa ver.

**Ideia central:** o sistema organiza a complexidade e o dono recebe decisões. A Luna é o cérebro (os agentes executam), o CRM é o sistema nervoso (comanda, supervisiona, mede) e as empresas são o corpo.

**Tela de abertura, em ordem:**
1. Fila de aprovação
2. CEO de IA
3. Radar de problemas
4. Dinheiro
5. Oportunidades comerciais
6. Radar criativo
7. Operação dos agentes

A informação vem em três níveis: decidir, acompanhar e explorar. O **Modo Foco** mostra uma decisão por vez e esconde o resto.

**Os 15 módulos** (cada um com a pergunta que responde, o que fica em destaque, a decisão, a frequência, o alerta e os filtros):
1. **Central de aprovação.** Material, prévia, objetivo, referência, justificativa do agente, o que mudou desde a versão anterior, impacto e recomendação do líder. Decisões: aprovar, ajustar, rejeitar, adiar ou delegar. O fluxo é agente → QA → líder → dono. Aprovar conteúdo, publicação e investimento são três autorizações diferentes.
2. **Demandas e gestão operacional.** Status: comigo, pronto para aprovar, em revisão, produzindo, na fila, bloqueado, resolvido. Cada bloqueio mostra quem trava, desde quando e a solução sugerida.
3. **Biblioteca central de inteligência criativa.** Categorias: audiovisual, identidade, copy e roteiros, motion, anúncios, concorrentes, sound design, automações, prompts, vencedores, tecnologia e conhecimento. Cada material tem ficha com autoria, empresa, versões, referências, data, direitos de uso, aprovação, performance e histórico.
4. **Dashboard da biblioteca.** Ciclo de vida: novo → validado → vencedor → em observação → renovar → arquivado. Sugere demandas a partir da biblioteca.
5. **Anúncios e concorrentes.** Decisões: manter, testar, pausar, substituir ou escalar. Os criativos ativos são revistos a cada 30 dias. Estimativa de concorrente não é resultado comprovado.
6. **Leads e funil.** Etapas: audiência → capturado → qualificado → intenção → cliente → recompra. Perfil 360° com consentimentos e a próxima ação.
7. **Dinheiro por empresa.** Faturamento, valor recebido e lucro aparecem separados, com o custo de produzir na Luna.
8. **Central de estrategistas.** Um estrategista por nicho, cada um com o seu time.
9. **Central do CEO de IA.** Briefing: o que foi resolvido, o que mudou, o que preocupa, onde há oportunidade e o que precisa de decisão (pergunta, opções e recomendação). Cada resposta do dono vira decisão registrada ou demanda.
10. **Calendário e distribuição.**
11. **Central de automações.** Comentário → resposta → DM → captura → CRM → qualificação → funil → venda.
12. **Gestão e performance dos agentes.** Custo por entrega aprovada, aprovação de primeira e versão das instruções.
13. **Memória e governança.** Separa a orientação pontual de uma regra nova da marca.
14. **Laboratório de inovação.**
15. **Clientes, produtos e expansão.**

**Gamificação.** Uma missão do dia com barra de progresso e "missão cumprida". Mede decisões resolvidas, demandas destravadas, tempo economizado, empresas em dia, qualidade e autonomia. Premia fila zerada, operação desbloqueada, autonomia conquistada e inovação aplicada. Não penaliza descanso nem incentiva aprovar com pressa. O objetivo é precisar aprovar cada vez menos.

**Os 10 indicadores:** receita líquida, crescimento, margem operacional, MRR, CAC, LTV, conversão do funil, churn, aprovação de primeira e autonomia operacional. Sem dado, aparece "Sem dados", nunca um zero inventado.

**Multiempresa.**
- O grupo compartilha: infraestrutura da Luna, aprovação, governança, cadastro mestre autorizado, tecnologia, referências compartilháveis e inteligência de mercado.
- Cada empresa tem o seu: faturamento, custos, branding, estratégia, equipe de agentes, funis, produtos, metas e calendário.
- Há um comparador de empresas, e a receita entre empresas do grupo é eliminada na consolidação.

**Diferenciais:**
- DNA criativo por empresa
- memória das preferências do dono
- genealogia criativa
- motor de renovação criativa
- versionamento com comentário no quadro do vídeo
- busca inteligente
- economia dos agentes
- autonomia progressiva em 5 níveis: assistente, executor, operador, gestor e autonomia supervisionada
- inteligência entre empresas
- rastreabilidade completa
- alertas em 4 níveis
- ciclo que aprende com o resultado

**Versão 1 (10 itens):**
1. Estrutura multiempresa e permissões
2. Central de comando com Modo Foco
3. Fila de aprovação com versões
4. Demandas integradas ao Luna
5. Biblioteca central
6. Briefing e perguntas do CEO de IA
7. Leads, funil e origem
8. Calendário, anúncios ativos e inventário de automações
9. Financeiro básico por empresa
10. Alertas, histórico de decisões e gamificação inicial

**Depois, em 12 meses:**
- meses 1 a 3: centralização;
- meses 4 a 6: inteligência comercial;
- meses 7 a 9: concorrência, busca semântica e renovação criativa;
- meses 10 a 12: autonomia supervisionada e previsões.

**Exigência técnica.** Os registros ficam ligados a empresa, projeto, produto, agente, versões, permissões e eventos. Cada informação tem uma fonte oficial definida. O GPT sugere tratar o CRM como produto do grupo, que mais tarde pode ser vendido junto com a Luna.

### Decisões do Luiz sobre as 5 perguntas do GPT (04/12, 23h30)
| Pergunta | Decisão |
| --- | --- |
| Autonomia dos agentes | **Aumentar aos poucos.** Começa aprovando quase tudo, e cada agente sobe de nível quando prova qualidade. |
| Fonte oficial | **O Luna executa e o CRM comanda.** |
| Como aprovar | **A qualquer momento.** Cada peça chega e ele já vê. |
| Clientes entre empresas | **Só os clientes da Luna circulam.** |
| Prioridade em 12 meses | **Escalar empresas, reduzir a dependência dele e equilibrar.** Automatizar tarefas repetitivas ajuda muito. Cabe ao Head audiovisual identificar todas as prioridades e apresentá-las em formulários e painéis. |


## Regra de fluxo livre e os CIOs (Luiz, 04/12, 23h43)
- **Agente principal:** o chat Head audiovisual é o agente principal do CRM do Videomaker do Futuro.
- **Um CIO por projeto:** cada chat (squad) do projeto "head audiovisual" é o CIO de um projeto no Luna. Ele delega ao time e devolve a informação para o CRM.
- **Nada espera à toa:** nenhum chat, agente ou projeto fica parado esperando algo que não precisa do Luiz. Só esperam os gates: direção, publicação, gasto, mensagem para fora, acesso e o que é irreversível.
- **Protocolo e registro dos CIOs:** `claude/cios/LEIA-PRIMEIRO.md`.
- **Módulo novo no CRM, a Central dos CIOs:**
  - um cartão por projeto com o CIO, a missão, o último status, o que travou e por quê, e o que espera gate;
  - alerta quando um CIO fica sem missão ou parado há mais de 1 dia sem estar num gate;
  - o fluxo de crescimento de cada projeto e de cada agente (time, esquadrões, nível de autonomia) aparece de forma visual.
