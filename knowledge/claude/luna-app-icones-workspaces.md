
# Luna app · ícones dos workspaces

Regra (Luiz, 03/12/2026): todo workspace novo ganha ícone próprio na hora em que é criado. A sigla automática não identifica nada.

## Regras novas do Kim (03/12/2026, 01h46 a 01h49)
Estas regras valem no lugar das anteriores onde as duas discordarem. Antes, roxo era "derivado da Luna"; agora roxo é frente compartilhada.

- **Antes de criar:**
  - pergunte "esse projeto já existe no Luna?" e confira a coluna de workspaces;
  - um negócio é um projeto só no Luna;
  - pergunte a cor do ícone quando não estiver claro.
- **Formato:** todos os ícones são **redondos**, com o desenho preenchendo o círculo, sem borda sobrando.

| Cor | Para quê | Exemplos |
|---|---|---|
| **Verde** | Tudo que é da Luna, ou em que a Luna está envolvida | LUNA VMF, INSTA LUNA, Publicidade |
| **Preto** | Ferramentas do Videomaker do Futuro | Future Sound |
| **Roxo** | Frentes que servem à Luna e ao Videomaker do Futuro e podem ser distribuídas fora da Luna | Produção e gravação, CRM, Liquid Glass, Future Refs |
| **Preto com desfoque roxo** | O projeto Videomaker do Futuro: o professor dos agentes da Luna, ligado aos projetos roxos e pretos | Videomaker do Futuro · Agentes |

Por que cada uma é roxa, nas palavras do Kim:
- **Produção e gravação:** vai planejar, gravar e editar conteúdo para qualquer empresa, não só para a Luna.
- **CRM:** é distribuído pela Luna, mas também pode ser usado fora dela.
- **Liquid Glass (Future Glass):** é da Luna e também do Videomaker do Futuro.
- **Future Refs** (03/12, 17h44): o app de referências serve ao VMF e à Luna (manda referência para o braço direito da Luna) e pode ser vendido fora dela. O Luiz escolheu roxo.

## Siglas geradas pelo app (Luiz, 03/12/2026, 04h17)
Quando o projeto não tem logo, o ícone é uma sigla. Sigla de 2 letras de uma palavra só (Financeiro = FN) não se lê: proibido.
- **Tamanho:** de 2 a 4 letras. Com 4 letras a fonte diminui para caber no círculo.
- **Sigla que já existe fica:** CRM, VMF.
- **Uma palavra:** o começo dela, com 3 ou 4 letras. Financeiro = FIN, Produção = PROD, Marketing = MKT.
- **Duas palavras ou mais:** as iniciais, até 4. Atendimento Cliente = AC.
- **Palavras da família saem do nome** (Luna, Projetos): a cor já diz a família.
- **Repetiu com outro projeto:** entra a próxima letra.
- **Com logo:** usa a logo.
- **Gerador:** `/home/claude/icones/siglas3.py` (círculo, 512 px, fonte 220/166/124 px para 2/3/4 letras).

## Cores e glifos
- **Tudo que é da Luna: verde** (degradê #9FD04C → #4E9A5B → #2E6B3F), glifo Lucide branco. A cor já diz que é da Luna: **sem selo do gato**.
- **Exceção: INSTA LUNA** (agência de produção de conteúdo) = celular com o gato da Luna na tela (ícone oficial escuro). Pela regra nova é verde e redondo; conferir com o Kim se o desenho fica.
- **Frentes compartilhadas (CRM, Produção, Liquid Glass, Future Refs): roxo** (#B79CFF → #7B4DE8 → #4B25A8), glifo branco.
- **Projeto com logo própria usa a logo dele**, dentro da regra de cor:
  - Future Sound (gota com keyframe, sobre o preto);
  - VMF (vmf com o ▶ no lugar do ponto, preto, agora com desfoque roxo).
- **LIQUID GLASS** ainda não tem logo: a palavra "Glass" dentro de um cartãozinho em vidro (blur com manchas ciano e rosa atrás), fundo roxo.
- **Arquivos:** 512 px, em `~/Downloads/Luna Projetos/3 Marca e site/icones-workspaces/`. Os ícones atuais têm cantos arredondados (raio 118); pela regra nova devem ser refeitos em **círculo**.
- **Geradores:** `/home/claude/icones/gera4.py` (Playwright + Lucide), `vmf.py` e `siglas3.py`.

| Workspace | Ícone | Cor | A fazer pela regra nova |
|---|---|---|---|
| LUNA VMF | prédio | verde | refazer redondo |
| INSTA LUNA | celular com o gato na tela | verde | refazer redondo |
| Publicidade | megafone | verde | refazer redondo |
| CRM | funil | roxo | refazer redondo |
| Produção/gravação | claquete | roxo | refazer redondo |
| LIQUID GLASS | "Glass" em cartão de vidro | roxo | refazer redondo |
| Future Refs | marcador branco com play vazado, círculo em degradê com brilho de vidro (`~/Downloads/Future Refs Projetos/2 Marca e design/icone-workspace-future-refs.png`) | roxo | feito redondo em 03/12; provisório até a logo |
| Future Sound (projeto único) | logo da gota (`future-sound.png`) | preto | conferir se preenche o círculo |
| Videomaker do Futuro · Agentes | "vmf▶" (`vmf-icone.png`; versão clara `vmf-claro.png`) | preto e branco | trocar para preto com desfoque roxo, redondo |
| PROJETO LUNA IA | não aplicado: workspace compartilhado de outra conta, o menu não oferece "Escolher logo" | — | — |

**Ícone VMF:** segue a direção da logo VMF (`claude/vmf-logo.md`): minúscula, Poppins pesada, preto e branco, um truque só (o ponto final vira ▶, conceito 1 "Play"). A logo oficial ainda não foi escolhida; se for outro conceito, trocar o ícone.

**Como aplicar no app:** clique direito no ícone do workspace > Escolher logo… > escolher o PNG > Abrir > Salvar no "Ajustar logo".
- A posição do menu muda conforme o ícone: conferir com screenshot antes de clicar.
- Ao reenviar um arquivo para o Mac, usar nome novo: o mesmo caminho em outputs pode chegar com a versão antiga.
- Workspace importado por zip já vem com o ícone do zip (`files/workspace-logos/`): não precisa do "Escolher logo".
