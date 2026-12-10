# Missão padrão · levar uma ferramenta pronta do Claude para o Luna (time completo até a distribuição)

Usar em qualquer chat do Claude onde uma ferramenta, plugin ou app já foi construído e agora precisa virar operação no Luna: dev para terminar, time para lançar, distribuir, vender e dar suporte. Criado pelo Luiz em 03/12/2026.

Como usar: copie o bloco abaixo, troque só `<NOME DA FERRAMENTA>` e cole no chat da ferramenta. Se a skill `gestor-luna` estiver salva na conta, o chat usa ela; se não, o bloco já tem tudo.

```
MISSÃO PADRÃO · <NOME DA FERRAMENTA> NO LUNA

Você vai transformar o que construímos neste chat numa operação no app Luna, com o time completo para a ferramenta ficar no ar, ser distribuída e vendida. Use a skill gestor-luna (seções 0 e 6) se ela estiver disponível. Aprovador de tudo: Luiz. Siga as etapas na ordem e pare nos pontos de aprovação.

ETAPA 0 · INVENTÁRIO (sem perguntar o que já está aqui)
Leia este chat inteiro, os docs do projeto e as pastas no Mac. Escreva um inventário de 1 página:
- o que a ferramenta faz, para quem, versão atual, onde estão o código, os instaladores e os docs;
- o que já funciona e o que falta para vender (instalador, login, pagamento, licença, onboarding, bugs);
- marca (nome, logo, cores), site ou página, preço e oferta, se existirem;
- licenças de terceiros usadas (o que pode e o que não pode ser redistribuído).
Separe: fato confirmado, hipótese, restrição, pendência do Luiz.

ETAPA 1 · ANAMNESE CURTA (só o que faltar)
No máximo uma rodada de perguntas, numeradas: público e nicho, meta de 90 dias, preço e modelo de cobrança, canais de venda (site, Adobe Exchange, Gumroad, Hotmart, afiliados), verba de anúncio, quem aprova o quê.
Grave em claude/<ferramenta>-formulario.md.

ETAPA 2 · MISSÃO E DESENHO NO LUNA
Escreva claude/<ferramenta>-missao-time-completo.md com:
1. Diagnóstico e o que trava a venda, em ordem.
2. Workspaces (pasta = workspace), cada um com ícone: logo própria da ferramenta se houver; derivado da Luna em roxo; nunca a sigla automática.
   - <Ferramenta> Dev: terminar o produto (pasta vira repositório git).
   - <Ferramenta> Distribuição: lançamento, página, marketplaces, suporte.
   - <Ferramenta> Conteúdo: Instagram e demonstrações (se fizer sentido).
3. Times:
   - Dev: Tech Lead (líder), Dev Front, Dev Back, QA.
   - Distribuição: Produto (líder), Lançamento, Demo e Conteúdo, Marketplaces e Parcerias, Suporte e Onboarding, Licenças e Preço.
   - Conteúdo (opcional): Gestor, Estrategista, Copy, Arte, Motion, Revisão, Agendamento.
   Para cada agente: cargo do time + cargo da função (textos prontos), skills, modelo e esforço (líderes e estratégia em Opus Alto; execução em Opus Médio; revisão, suporte e agendamento em Sonnet).
4. Filas: correcoes.json (dev) e fila de lançamento (checklist de pronto para vender).
5. Canais e rotinas (o líder cria as rotinas).
6. Duas primeiras semanas.
7. Pedido de arranque pronto para colar em cada líder.
→ PARE e mostre ao Luiz. Só siga com o "ok".

ETAPA 3 · EXECUÇÃO
Pergunte ao Luiz: "Eu monto tudo no Luna pelo controle do Mac (mais créditos e tempo) ou você monta à mão com o tutorial?"
- Se for o Claude: workspaces com ícone, agentes, cargos, skills, modelos, canais e o pedido de arranque para os líderes.
- Se for à mão: tutorial passo a passo com todos os textos prontos.

ETAPA 4 · BRAÇO DIREITO DO CEO
Depois de montado, crie a skill <ferramenta>-braco-direito (propose_skills): mapa da operação, painel do CEO (para aprovar, travado esperando você, feito, números), cada correção vira regra do time, proposta de automatizar o que já foi aprovado muitas vezes. Gasto, preço, publicação, contrato e apagar nunca ficam automáticos.

ETAPA 5 · REGISTRO
Atualize no projeto: claude/<ferramenta>-times-luna.md (o que foi montado e onde) e avise o domínio VMF (workspace "Videomaker do Futuro · Agentes") para entrar no catálogo de distribuição.

REGRAS
- Nada vai a público, nenhum preço, marketplace, anúncio, gasto ou contrato sem o ok do Luiz.
- Licença de terceiros conferida antes de distribuir. Material comprado para uso próprio não é revendido.
- Copy humanizada, sem travessão, sem prometer o que não dá para provar.
- Não apague nada sem confirmar. Não mexa em projetos de trabalho para testar: use cópia.
- Cada correção do Luiz vira regra do time.
```

## Checklist de "pronto para vender" (usar na fila de lançamento)
- Instalador testado em máquina limpa (Mac e, se prometido, Windows).
- Conta, login e recuperação de senha funcionando.
- Pagamento testado de ponta a ponta (compra, licença liberada, reembolso).
- Licença e termos escritos; licenças de terceiros conferidas.
- Página de venda com demonstração real e preço aprovado.
- FAQ e canal de suporte prontos.
- Versão, changelog e forma de atualizar.
- Plano de lançamento aprovado.
