# 🔴 Como registrar um pedido ao Kim na Central · Central Luna (Mac) · atualizado 2026-12-09

> ⛔ **A Central antiga do claude.ai (3xuxRyvDrrZ9M91zS6xeGb) foi APAGADA em 2026-12-09, a pedido do Kim.** Não use `db_write` nela.
> 🟢 **Única Central agora:** a Central Luna, no Mac do Kim. Ela abre em http://127.0.0.1:4747 e no app Central VMF.

## 🔁 O fluxo novo

```
Conversa precisa do Kim
   │  1. Monte o pedido completo: título com o nome completo do material,
   │     o contexto, o material visível (vídeo, prévia, texto exato) e as opções
   ▼
Mande à conversa "Central Luna" (Remote Control no Mac),
ou peça ao coordenador para encaminhar
   │  2. O Mac grava o pedido em Ferramentas/central-luna/dados
   │     e confere na tela, em 1440 e 390
   ▼
🔴 A Central Luna mostra o pedido → o Kim toca no botão
   │  3. A resposta fica em dados/respostas/<id>
   ▼
🟢 A Central Luna avisa a conversa de origem
```

## ✅ As regras continuam valendo
- O material aprovável vai **dentro** do cartão. Nunca peça aprovação de algo que não aparece.
- Use o nome completo do material (ex.: "Criativo 01 · O dono faz tudo · direção de cena · v2"), nunca só "v2".
- Passo sem volta: confirme também por cartão no chat.

---
_Abaixo: o guia antigo (Central do claude.ai), mantido só como histórico. Não siga._

# 🔴 Como registrar um pedido ao Kim na Central

> Regra: **tudo que precisa do Kim entra na Central.** Ele resolve lá com um toque, no celular ou no Mac.
> Central: https://claude.ai/artifact/3xuxRyvDrrZ9M91zS6xeGb · slug `3xuxRyvDrrZ9M91zS6xeGb`

## ⛔ Regra nº 1: o material aprovável vai DENTRO do pedido

Nenhum pedido entra sem o Kim **ver** o que está aprovando, no próprio cartão:
- 🎬 vídeo/prévia, imagem, página ou plano → campo `materiais`
- 🧩 se ainda **não existe** nada para ver (ex.: um motor que ninguém fez), **diga isso no `contexto`** e mostre o que existe (base, etapas com 🟢🟡🔴). Nunca peça "aprovar o motor" sem o motor à vista.

## 🔁 O fluxo

```
Conversa precisa do Kim
   │  1. db_write  pedidos/<id>
   ▼
🔴 Central (aparece ao vivo, sem republicar)
   │  2. Kim toca no botão
   ▼
respostas/<id>  (escolha + nota)
   │  3. Rotina da Central (de hora em hora) OU a própria conversa lê
   ▼
🟢 Conversa recebe a resposta e segue
```

## 1️⃣ Registrar (ferramenta `db_write`, `op: set`)

| Campo | O que pôr | Exemplo |
|---|---|---|
| `titulo` | Projeto · o que é (nunca só "v2") | `Animação Luna · gatinhos 4:5 · v2` |
| `emp` | Empresa | `Luna`, `VMF`, `Future Sound`… |
| `tipo` | `Trava`, `Decisão`, `Aprovar peça` ou `Perguntas` | `Decisão` |
| `ag` | Quem pede | `Animação 3D do site Luna` |
| `thread` | id da sua conversa (`cmsg_…`) | para a resposta voltar a você |
| `thread_nome` | título da sua conversa | |
| `contexto` | **Conteúdo completo**: texto exato da mensagem, perguntas exatas, para que serve, riscos, custos | |
| `opcoes` | lista `[{l: rótulo curto, c: o que acontece}]` | 2 a 4 |
| `rec` | índice da opção recomendada (0 = primeira) | `0` |
| `perguntas` | (opcional) `[{q, opcoes:[…]}]` para várias perguntas | |
| `materiais` | **obrigatório em aprovação**: `[{t: título, video, img, link, d: descrição}]` | `{t:"Motor X · prévia 9:16", video:"https://…", link:"https://claude.ai/artifact/…"}` |
| `link` / `video` / `img` | atalho para 1 material só (só `https://`) | |
| `ordem`, `criado` | número e data ISO | |

**id:** `p-<projeto>-<assunto>` (ex.: `p-gato-github`).

## 2️⃣ Ler a resposta

`db_get` em `respostas/<id>` → `escolha`, `nota`, `perguntas`, `em`.
- Rotina da Central repassa de hora em hora para a conversa do campo `thread` (vazio = coordenador).
- Com pressa? Agende você mesmo um `send_later` e leia `respostas/<id>`.

## 3️⃣ Fechar

Quando agir: `db_write` `merge` em `pedidos/<id>` com `{fechado: true}`.

## ⚠️ Limite

🔵 A resposta na Central vale como resposta do Kim para passos **reversíveis**. Para passo **sem volta** (mandar algo para fora do projeto, gastar dinheiro, apagar), a conversa ainda confirma com cartão de decisão no chat.

## 🔴 Regra do Kim (05/12, 16h49): sem material à vista, o cartão não aparece
- Todo pedido de **aprovar peça** precisa de `img` ou `video` em `materiais`, servido pela Central (pasta `mat/`) ou por URL https que abre direto.
- Link para outra página **não basta**: tire print da página (jpg) e ponha como `img`; o link fica depois.
- Nunca escreva "não dá para mostrar" ou "pedir a prévia". Busque o arquivo (Mac, Drive, Magnific), gere a prévia e só então registre.
- A Central esconde sozinha cartão de "Aprovar peça" sem img/video.
- Vídeo: a prévia é o vídeo **inteiro** (sem corte), 360 px.

## 🔴 Regra nova (05/12, 18h40): nada de página inteira encolhida
- ❌ Nunca mande uma captura de página longa como uma imagem só. O Kim não consegue ler.
- ✅ Quebre em blocos: um material por seção (ex.: "1 · A base", "2 · A mecânica", "3 · A peça"), cada um como imagem larga.
- ✅ O que a página pergunta ao Kim vira `perguntas` com botões, não texto dentro da imagem.
- 🔵 Na Central, imagem sem vídeo ocupa a largura toda e abre em tela cheia ao toque.
- 🔵 Vídeos tocam sozinhos, mudos e em loop: mande o vídeo inteiro em versão leve (360 px).

## 🔵 Regra · 05/12 19h28 · Liquid Glass é nosso
- 🟢 **Liquid Glass = Grupo Future** (desenvolvido pelo Kim). **Future Glass** é só o nome novo. **Não é licenciado.**
- Em vídeo, usar o agente **agentic-liquid-glass** (MP4 e ProRes 4444 com transparência): `Luna Projetos/1 Conteúdo Instagram/skills/instalar/agentic-liquid-glass`.
- 🔴 Antes de chamar algo de "licenciado", confira o nome da pasta (`licenciado_..._so-uso-interno`) ou pergunte.
- 🟢 **Agentic Motion Designer (Tappa, p05) = Grupo Future** também (Kim, 05/12 19h31). A pasta `licenciado_agentic-motion-designer_so-uso-interno` tem nome antigo: **não é licenciado**.

## 🟢 Regra · 06/12 00h40 · Antes de perguntar, consulte as Decisões do Kim
Kim: "alimente a Central pra você ficar menos dependente de mim".

```
pedido novo ──► 1. db_query regras where {vale:true}
                   │
       ┌───────────┴───────────┐
   🟢 caso parecido        🔴 caso novo
       │                       │
 decide sozinho          registra card em pedidos
 + registra em           (com material dentro)
 autodecisoes                  │
       │                 Kim responde ──► rodada leva a resposta
 Kim vê na aba 📘              e, se virar regra, grava em regras
 e pode "Desfazer"
```

| Coleção | Para quê | Campos |
|---|---|---|
| `regras` | Decisões que valem como regra | `area, regra, vale_para, times, origem, em, vale` |
| `autodecisoes` | O que um time decidiu sozinho com base numa regra | `titulo, decisao, regra, time, thread, em, desfeito, repassado:false` |

- ✅ Grave em `autodecisoes/<id>` toda vez que decidir sozinho. O Kim vê na aba **📘 Decisões** e pode desfazer.
- 🔴 Se `desfeito:true`, a rodada de hora em hora avisa o time e o caso vira card para o Kim.
- 🔴 Regra com `vale:false` não vale mais: pergunte de novo.
- 🔵 Quando o Kim responder algo que serve para casos futuros, a rodada grava uma regra nova em `regras`.
