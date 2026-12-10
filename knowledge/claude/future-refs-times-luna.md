# Future Refs · o time no app Luna (03/12/2026)

Pedido do Luiz Kim, no chat head audiovisual:
- **17h44:** baixar vídeo do Instagram fora da biblioteca, com histórico e 1 hora para salvar; ferramenta mobile de referências com o Liquid Glass.
- **17h46:** "mandar para o braço direito desenvolver".
- **20h56:** playlist "Meu Insta" com as músicas salvas no Instagram.

- **Missão:** `claude/future-refs-missao-time-completo.md`. No Mac: `~/Downloads/Future Refs Projetos/00-MISSAO.md`.
- **Missão irmã do Future Sound:** `~/Downloads/Future Sound Projetos/missoes/2026-12-03-instagram-1-hora.md`, com os itens C-015, C-016 e C-017 no `1 App/correcoes.json` do Future Sound.

## Decisões do Luiz
- **Nome:** Future Refs. A sigla dos agentes é "Refs".
- **No Luna:** projeto novo, roxo e redondo.
- **No celular:** app web instalável **com** download e app de loja **sem** download (App Store 5.2.3 e Google Play).
- **Ordem:** a regra de 1 hora entra primeiro no Future Sound do Mac, depois no Future Refs.
- **Execução:** missão para o braço direito; o time no Luna desenvolve.

## O que foi montado
- **Workspace:** "Future Refs", importado às 21h05 por Importar workspace… a partir de `~/Downloads/_fs_transferencia/future-refs/future-refs-workspace.zip`.
  - Pasta raiz: `~/Downloads/Future Refs Projetos/`.
  - Antes, a coluna foi conferida: não existia projeto do Future Refs.
- **Ícone:** roxo e redondo, um marcador branco com o play vazado, preenchendo o círculo. Arquivo: `2 Marca e design/icone-workspace-future-refs.png`. É provisório até a logo.
- **Time:** 12 agentes e 13 cargos (o "Time Future Refs" e um por função), 9 canais, 18 skills ligadas.
  - **Gestão:** Refs Braço Direito (líder), Refs Produto e Licenças, Refs Consultor VMF.
  - **Design:** Refs Designer Liquid Glass, com a skill `agentic-liquid-glass`. É o agente que o Luiz pediu para esta demanda.
  - **Dev:** Refs Tech Lead, Refs Dev Front, Refs Dev Back, Refs Dev App de Loja, Refs QA.
  - **Lançamento:** Refs Estrategista, Refs Copy, Refs Motion.
- **Canais:** #geral, #painel-do-ceo, #reuniao, #produto-e-licencas, #design-liquid-glass, #dev-e-automacao, #releases, #ponte-com-a-luna, #lancamento. O Braço Direito está em todos.
- **Skills novas:** `marca-future-refs`, `produto-future-refs` e `dev-future-refs`, em `Future Refs Projetos/skills/`.
- **Fila:** `1 App/correcoes.json`, REFS-01 a REFS-15.
- **Gerador:** `Future Refs Projetos/gera_refs.py`, no modelo do `gera_fg.py`.

## Mensagens enviadas no Luna (21h06 e 21h07)
- **Refs Braço Direito:**
  - o que fazer: ler `03-ARRANQUE.md` e executar;
  - primeira entrega: o plano da semana 1 no #painel-do-ceo, até 04/12 às 12h.
- **FS Braço Direito** (workspace Future Sound Projetos):
  - o que fazer: ler a missão irmã e passar ao FS Tech Lead;
  - o que devolver ao Kim: o desenho do C-015, o plano do C-017 e a data da release.

## Achados que entraram na missão
- **Anúncios:** a API oficial da Biblioteca de Anúncios da Meta não traz anúncio comercial que rodou só no Brasil. A busca vai pelo site oficial, sem raspar.
- **Repositórios no GitHub:** nenhum deles busca na biblioteca. O `rastreamentodeanuncios` é o rastreador estilo Tintim; o `LOOPLY` é a automação de comentário → DM. O Luiz diz qual ele quis dizer.
- **Músicas salvas:** não há API oficial dos áudios salvos no Instagram. Os caminhos são o link do reel ou do áudio e a exportação de dados, que traz os salvos como links. O reconhecimento é pelo ShazamKit, ligado na conta Apple.
- **Licença do Liquid Glass 1.7.2:** permite uso nos próprios projetos e nos dos clientes, e proíbe redistribuir os arquivos.
  - No app, os arquivos do plugin só entram depois do G-L do Luiz; até lá, renders e vidro feito pelo time.
  - Em 03/12 o FS Dev Front pôs pacotes de vidro em `site/vendor/` do site do Future Sound, que vai ao Netlify. É a mesma pergunta para o G-L.

## Pendente
1. **Logo** do Future Refs: 3 direções do Designer.
2. **G2:**
   - design (8 telas);
   - caminho do download (prova técnica REFS-02);
   - ponte com a Luna (REFS-07);
   - reconhecimento de música no app web;
   - oferta.
3. **G-L:** plugin no app, termos de uso, download de anúncio.
4. **Contas e gasto:** contas Apple e Google, com o ShazamKit ligado, e o servidor.
5. **Repositório** da "busca e corte de anúncio".
