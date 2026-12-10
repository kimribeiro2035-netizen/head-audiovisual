# Protocolo dos CIOs · fluxo livre (regra do Luiz, 04/12/2026, 23h43)

## A regra
Nenhum chat, agente ou projeto fica parado esperando algo que não precisa do Luiz. "Não recebi a missão" é uma trava que não pode existir.

## Quem é quem
| Papel | Quem | Onde |
| --- | --- | --- |
| Dono | Luiz (Videomaker do Futuro) | decide só o que está nos gates abaixo |
| Agente principal do CRM do Videomaker do Futuro | Head audiovisual: o chat principal do projeto "head audiovisual" no Claude | recebe as demandas, escreve as missões, distribui, junta o que volta e mostra ao Luiz na Central |
| CIO de projeto | cada chat (squad) aberto no projeto "head audiovisual" | é o CIO de um projeto no Luna; delega ao time e devolve a informação para o CRM |
| Times | agentes no Luna | executam |

## Só estes pontos esperam o Luiz (gates)
1. **G2:** direção, design e organograma de time novo.
2. **G5:** o que vai ao ar ou é publicado.
3. **Gasto:** dinheiro ou crédito pago (Magnific, Higgsfield, assinatura, servidor).
4. **Fora de casa:** mensagem para fora (cliente, WhatsApp real, e-mail) e a primeira mensagem para agentes de um projeto novo.
5. **Acesso:** conta, senha, chave ou permissão nova.
6. **Irreversível:** apagar ou fazer algo que não dá para desfazer.

Todo o resto anda sem ele: pesquisa, diagnóstico, rascunho, prova técnica, proposta, organização, teste e revisão interna.

## Pedido de clique ao Luiz (regra do Luiz, 05/12/2026, 04h38)
Quando um passo depende de um clique do Luiz (salvar plugin, salvar ou atualizar skill, aprovar card, importar, conectar, permitir acesso), o CIO pede o clique de forma explícita e separada, logo no começo da resposta: "Preciso de um clique seu: <o quê>, <onde>". Nunca deixar o pedido escondido no meio do texto nem passar adiante sem ele. Se o Luiz não clicou, o pedido volta no próximo status até ser feito.

## Como a missão chega sem ninguém esperar
- **Missão por projeto:** cada CIO tem um arquivo de missão no projeto, `claude/cios/<projeto>.md`, ou a missão indicada no registro abaixo.
- **Ao abrir ou retomar o chat:** o CIO lê `claude/cios/LEIA-PRIMEIRO.md` (este arquivo), procura a própria linha no registro e executa a missão.
- **Sem missão:** se o arquivo ainda não existe, o CIO não espera. Faz o inventário do projeto, escreve a própria missão a partir dos docs e segue. A missão vale até o Head audiovisual ajustar.
- **Status:** ao fim de cada etapa, o CIO atualiza a seção "Status" da própria missão: o que saiu, o que travou e o que espera um gate do Luiz. O Head audiovisual junta esses status e alimenta a Central de aprovação (https://claude.ai/artifact/3xuxRyvDrrZ9M91zS6xeGb), que vira o CRM do Videomaker do Futuro.
- **Pergunta ao Luiz:** o CIO só pergunta o que está nos gates. Para cada pergunta: até 3 opções, a recomendada primeiro, e o que acontece se ele não responder. Enquanto isso, o CIO segue no que não depende da resposta.

## CIO ativo: coleta, perguntas e relatório (regra do Kim, 05/12/2026, 3h32)
O CIO não espera chegar informação. Ele vai buscar, sabe de tudo o que acontece na frente dele e por isso decide bem e escreve bons relatórios.

1. **Receber.** Todo conhecimento que chega (pacote, peça, decisão, motor) é registrado no doc da frente no mesmo turno, com fonte e o que muda na operação.
2. **Coleta do que existe (obrigatória para todo CIO).** Ao abrir o chat, ao receber conhecimento novo e toda semana, o CIO faz a coleta e grava no doc da frente, seção "Coleta":
   - **pessoas e agentes:** quem está no time, em que modelo, com que skills, o que cada um está fazendo agora;
   - **filas e entregas:** o que saiu, o que está em andamento, o que travou, com caminho e números;
   - **ferramentas e motores:** o que existe, onde está o código, exemplo de cada um, limites;
   - **decisões:** as tomadas pelo Luiz (com data) e as que estão abertas;
   - **conflitos e buracos:** duplicado, perdido, sem dono, pedido que ninguém pegou;
   - **o que não deu para ver** e por quê (Mac desligado, canal do Luna fechado).
   Fontes: docs do projeto, missões e status dos outros CIOs, Central de aprovação, canais e pastas no Luna e no Mac quando houver acesso.
3. **Perguntar sobre a operação inteira.** O que a coleta não responde vira pergunta. Perguntar para aprender não é gate: o CIO pergunta ao Luiz, aos outros CIOs (pelo Head audiovisual) e aos agentes do Luna (depois do OK da primeira mensagem). As perguntas vão numa lista única e numerada, cada uma com a hipótese que o CIO segue se não houver resposta. Pergunta nunca trava o trabalho.
4. **Relatório.** A cada etapa, o status da missão; toda sexta, o relatório da frente: o que saiu (com números), o que travou, decisões tomadas, decisões que esperam o Luiz (até 3 opções, a recomendada primeiro) e o que a coleta da semana mudou.
5. **Relatório visual (pedido do Kim, 05/12/2026, 4h04).** O Kim é autista e entende melhor por imagem. Todo relatório e toda explicação ao Kim: menos texto, mais diagrama, cartão e cor, uma ideia por bloco. Fluxo vira diagrama; status vira cartão colorido (verde pronto, amarelo em andamento, vermelho travado, roxo espera o Kim); decisão vira cartão com as opções lado a lado. O texto longo fica no doc de apoio, nunca na frente. **Docs também (05/12, 4h24):** todo doc para o Kim abre com a versão visual (página ou painel com cartões e diagramas) e o .md fica como apoio para os agentes. **Mensagem com muita informação:** publique a página visual e mande no chat só o resultado em uma linha, com o link.
6. **Nome que se explica (regra do Kim, 05/12/2026, 4h31).** Nunca chame algo só de "v2", "final" ou "novo". Todo material (peça, motor, código, doc) tem nome com **projeto · o que é · para que serve · formato · versão e o que mudou**. Ex.: "Luna · anúncio 'gatinhos montando o site' · 4:5 · final limpo com motores (05/12)". Assim qualquer pedido acha o material replicável certo. Arquivo com nome antigo ganha o nome certo no doc da frente.
7. **Tem demanda, faz (regra do Kim, 05/12/2026, 4h33).** Se existe uma demanda, o CIO executa na hora. Não espera e não devolve ao Kim um passo que o Claude consegue fazer sozinho (ler, coletar, medir, escrever, renderizar, organizar, corrigir). Ao Kim só vai o que precisa dele: aprovação (G2, G5), permissão, login ou acesso, gasto e decisão. Antes de fazer, confira se outro chat já está fazendo a mesma coisa, para não duplicar.
8. **Ferramentas e motores num lugar só (regra do Kim, 05/12/2026, 5h17).** Toda ferramenta e todo motor no Mac fica em `~/Documents/Projetos Luna/Ferramentas/<nome-que-se-explica>/`, nunca solto em Downloads nem espalhado por projeto. Cópia no projeto do Claude (`claude/...`) continua valendo como fonte. O doc da frente registra o caminho em Ferramentas.
9. **O que o CIO precisa do Kim aparece primeiro (regra do Kim, 05/12/2026, 5h30).** Toda mensagem e todo cartão do chat que espera o Kim abre com "Preciso de você" e a lista numerada do que falta (aprovação, acesso, decisão), com a recomendação e o que acontece sem resposta. O resumo do chat na tela do Kim precisa mostrar isso, não o que foi feito. O que foi feito vem depois.

## Registro dos CIOs
| Chat no projeto "head audiovisual" | Projeto no Luna | Agente no Luna | Missão |
| --- | --- | --- | --- |
| Head audiovisual (principal) | todos | Head audiovisual | `claude/crm-vmf-missao-desenvolvimento.md` e `claude/dev-secret-e-central-de-aprovacao.md` |
| CIO de motion design | Videomaker do Futuro (motion) | VMF Motion e 3D | `claude/cio-motion-design-missao.md` |
| Studio Motion | Agência Luna e Publicidade | Motion, Motion de criativos | `claude/studio-motion-luna-operacao.md` |
| CRM | CRM (Ribeiro Advocacia) | Maia · Líder do projeto | `claude/crm-plano-fim-de-semana.md` |
| Future Sound | Future Sound Projetos | FS Braço Direito | `claude/future-sound-consolidacao-luna.md` |
| Future Club | Future Club | FC Braço Direito | `claude/future-club-missao-time-completo.md` |
| FutureCut | FutureCut | Cut Braço Direito | `claude/futurecut-missao-time-completo.md` |
| Future Refs | Future Refs | Refs Braço Direito | `claude/future-refs-missao-time-completo.md` |
| Future Glass | Future Glass (sem time) | nenhum ainda | `claude/future-glass-missao-time-completo.md` |
| bumma | Bumma (cliente) | Bumma Braço Direito | `claude/bumma-missao-time-completo.md` |
| Dev Secret | Dev Secret | DS Chefe | `claude/dev-secret-e-central-de-aprovacao.md` |
| ads radar | ADS Radar (ferramenta para todos os projetos) | nenhum ainda | `claude/cios/ads-radar.md` e `claude/cios/ads-radar-missao-cupula-dos-cios.md` |

Chat novo de projeto: o Head audiovisual acrescenta a linha aqui ao abrir a frente. Se ele não acrescentou, o próprio CIO acrescenta e avisa no status.

## Regras do Kim de 05/12/2026 (valem para todos os chats)
1. **Tem demanda, faz.** Não esperar e não devolver ao Kim um passo que o Claude consegue fazer. Pedir a ele só aprovação, permissão, login ou decisão.
2. **Nunca ficar parado em silêncio.** Toda vez que algo travar, mudar ou precisar ser visto, chamar o Kim na hora, com o motivo e a próxima tentativa.
3. **Visual sempre.** O Kim é autista: pouco texto, tabelas, cartões, cores, uma ideia por bloco. Muita informação vira doc ou página visual, e no chat vai só o resultado em uma linha com o link.
4. **Nome que se explica.** Nunca só "v2": o nome diz o que é, para que serve e de qual projeto. Ex.: "Animação Luna · gatinhos montando site · 4:5 · v2".
5. O nome dele é **Kim**.
6. **Precisa do Kim, chama o Kim na hora.** Qualquer aprovação, pedido, acesso ou decisão que dependa dele: avisar no chat no mesmo momento, com o link direto e o que ele precisa fazer. Não basta deixar na Central esperando ele abrir.
7. **Ferramenta tem casa.** Toda ferramenta (Central, kits, motores, apps) fica junta em `Documentos/Projetos Luna/Ferramentas` no Mac, nunca solta em Downloads.

8. Toda mensagem que espera algo do Kim começa com "🔴 Preciso de você" + lista numerada, cada item com a recomendação do Claude. Assim o pedido aparece no resumo da lista de threads.

9. **Créditos acabaram? Tudo volta sozinho.** Antes de parar, anote em `central/ONDE-PAREI.md` (sua seção): onde parou + próximo passo. Agende a retomada para quando a cota renovar. Quando os créditos voltam, notificações, chats e demandas em execução retomam do ponto anotado.

10. **Use os apps do Mac antes de pedir ao Kim.** Se um arquivo ou ferramenta está num app instalado no Mac (Magnific, Luna, etc.), o Claude abre o app e pega sozinho. Só chama o Kim se o app pedir login, permissão ou decisão.
