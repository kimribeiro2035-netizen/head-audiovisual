# Skills do Videomaker do Futuro no GitHub (regra do Kim, 03/12/2026)

**Regra:** toda skill que criamos ou alteramos vai para o GitHub, num repositório **privado** só de skills: `kimribeiro2035-netizen/skills-videomaker-do-futuro`.

Vale para:
- skill da conta do Claude, de qualquer projeto (head audiovisual, GoX VMF, Luna, Future Sound, FutureCut, Future Club, CRM);
- skill escrita num projeto;
- skill instalada nos agentes do Luna.

## Nomes: nada com o mesmo nome (regra do Luiz Kim, 03/12/2026, 05h36)
Várias skills com o mesmo nome, ou com a mesma função e nomes parecidos, confundem o Claude e o Luna.
- **Braço direito geral só existe um:** `braco-direito-luna`, que leva os projetos para o Luna. O antigo `gestor-luna` virou ele.
- **Cada projeto tem o seu braço direito:**
  - o nome é `<projeto>-braco-direito`: `future-sound-braco-direito`, `futurecut-braco-direito`, `future-club-braco-direito`, `crm-braco-direito`;
  - o título é "Braço direito do <Projeto>";
  - a descrição diz que vale só para aquele projeto.
- **Skills do time:** `<função>-<projeto>`, como `marca-future-sound`, `copy-futurecut` e `dev-future-club`. Nunca `marca`, `copy`, `dev` ou `braco-direito` soltos.
- **Agentes no Luna:** levam a sigla do projeto, como FS Braço Direito, FC Gestor e Cut Tech Lead.
- **Antes de criar uma skill:**
  - confira o nome na conta do Claude, neste repositório e nas skills do workspace no Luna;
  - se já existe uma com a mesma função, atualize essa.
- **Ao renomear:** a skill do nome antigo sai da conta do Claude e do agente no Luna, senão ficam duas.
- **Pendências de nomes em 03/12, 05h40:**
  - `gestor-luna` ainda está na conta do Claude ao lado do `braco-direito-luna`, e no pacote do agente VMF Diretor em `Luna Projetos/6 Videomaker do Futuro/pacote-dominio-vmf/01-vmf-diretor/skills/`. Saem só com o OK do Luiz.
  - Propostas de atualização mandadas ao Luiz no chat head audiovisual:
    - `future-sound-braco-direito`: título "Braço direito do Future Sound", descrição só do Future Sound e o estado depois da consolidação;
    - `braco-direito-luna`: a regra de nomes e as cores dos ícones.

## Como o repositório é organizado
- **Uma pasta por skill**, com o nome exato da skill (o mesmo do `name:` do `SKILL.md`).
- **Pastas por área:**
  - `01-vmf-doutrina-e-gestao`
  - `02-copy-e-estrategia`
  - `03-cinema-ia-e-takes`
  - `04-edicao-roteiro-e-voz`
  - `05-motion-e-3d`
  - `06-ferramentas-e-dev`
  - `clientes/gox`
  - `produtos/luna`
  - `produtos/future-sound`
  - `produtos/futurecut`
  - `produtos/future-club`
  - `produtos/crm`
- **Arquivos na raiz:**
  - `README.md`: a regra, os nomes e como instalar;
  - `CATALOGO.md` e `catalogo.json`: o índice;
  - `TERCEIROS.md`: as skills de terceiros que usamos, que não vão para o repositório;
  - `scripts/montar.py`: refaz tudo a partir das fontes e procura chave ou senha antes de copiar. Ele **trava** se achar nome repetido, nome solto ou braço direito fora do padrão, e tira do repositório a pasta de uma skill que saiu do catálogo.

## Fontes que o montar.py lê
- **`--conta`:** as skills da conta do Claude (cópia sincronizada da sessão).
- **`--projeto`:** as skills escritas nos projetos e nas pastas do Mac, como `claude/luna-inst-kit/skills/*`, o kit do Future Sound e `FutureCut Projetos/skills/` e `Future Club Projetos/skills/`.
- **`--mac`:** `~/Downloads/Luna Projetos/1 Conteúdo Instagram/skills/instalar/`, com doutrina-vmf, ganchos-luna e liquid-glass-luna.

## O que fica de fora
- Skills de fábrica do Claude: docx, pdf, pptx, xlsx, skill-creator e as outras.
- Skills de terceiros, listadas em `TERCEIROS.md`.
- `agentic-liquid-glass`: é paga e a licença proíbe redistribuir.

## Estado em 03/12/2026, 05h40
- 60 skills, sem nome repetido, com 2 commits feitos na nuvem da sessão do chat head audiovisual.
- Cópia de segurança no Mac: `~/Downloads/_fs_transferencia/skills-videomaker-do-futuro.bundle`.
  - Para restaurar: `git clone skills-videomaker-do-futuro.bundle`.
- O repositório ainda não existe no GitHub. A sessão do Claude não cria repositório: o Kim cria vazio e privado, e o Claude sobe.

## Toda vez que criar ou mudar uma skill
1. Acrescente a skill no `CATALOGO` de `scripts/montar.py`, na área certa, com o nome do projeto.
2. Rode o `montar.py`.
3. Faça o commit e o push.
