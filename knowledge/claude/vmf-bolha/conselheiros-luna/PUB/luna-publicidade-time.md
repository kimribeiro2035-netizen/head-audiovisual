# Luna · Time de Publicidade no app Luna (workspace "Publicidade", 02/12/2026)

Pedido do Luiz (02/12, 19h02 e 19h05):
- Agentes no projeto de publicidade para copy dos criativos, abordagem e motion.
- Um estrategista que estuda o mercado de SaaS e os concorrentes e acha os criativos vencedores. Ele foca o empresarial e também o digital, com um nicho específico por criativo.
- O copywriter só remodela o vencedor para a Luna.
- O motion estuda os estilos que estão rodando para criar motores de motion.
- Repositório indicado: https://github.com/grupoth/bibliotecadeanuncio. Em 02/12 ele não abriu desta sessão nem do Mac: é privado de outra conta ou não existe. O Luiz precisa dar acesso ou baixar o zip em `2 Publicidade/pesquisa/`.

## Montado no app (02/12, 19h05–19h15)

**Cargos** (Publicidade > menu do workspace > Cargos…):
- Time Publicidade Luna (verde-água): briefing comum. Inclui:
  - os públicos, empresário e digital, com um nicho por criativo;
  - o fluxo do time;
  - o CTA padrão;
  - as regras: Aprovar do Luiz, [a validar], sem travessão, visual SaaS com a ferramenta aparecendo, nunca copiar a referência;
  - as pastas.
- Gestor de Publicidade (azul):
  - distribui o trabalho;
  - mantém o `criativos/quadro.md`;
  - garante a mistura de nichos;
  - revisa antes de levar ao Luiz;
  - pede o relatório de vencedores toda segunda.
- Estrategista de mercado SaaS (amarelo):
  - fontes: Meta Ad Library, TikTok Creative Center, Google Ads Transparency, LinkedIn Ad Library e o repositório quando estiver em `pesquisa/`;
  - critério de vencedor: 30 dias ou mais rodando, ou com variações;
  - ficha em `pesquisa/AAAA-MM/vencedores.md`;
  - entrega semanal: top 10, padrões e 5 abordagens por nicho.
- Copy de criativos (rosa):
  - remodela o vencedor;
  - entrega roteiro fala/tela com tempos, 3 ganchos, legenda e CTA em `criativos/roteiros/`.
- Motion de criativos (vermelho):
  - decupa com frames em `motion/estilos/`;
  - faz o plano para o motor de retenção e o liquid-glass-luna, ou propõe motor novo;
  - prévias em `motion/pecas/`.
- Produção e institucional (azul-claro):
  - cuida da gravação de 3 e 4/12 e da pós;
  - faz um corte do institucional por nicho;
  - mantém as pendências no LEIA-ME.

**Agentes** (menu do workspace > Novo agente, renomeados pela função, cada um com Time + o cargo da função):
- Estrategista;
- Gestor de Publicidade;
- Copy de criativos;
- Motion de criativos;
- Produção e institucional.

**Canais:**
- #geral, com todos;
- #criativos, com Gestor, Estrategista, Copy e Motion.

O app marca como "Líder" o primeiro da lista, o Estrategista.

**Pastas criadas no Mac** (`2 Publicidade/`):
- `pesquisa/concorrentes.md`
- `pesquisa/2026-12/vencedores.md` (modelo de ficha)
- `criativos/quadro.md`
- `criativos/roteiros/`
- `motion/estilos/`
- `motion/pecas/`
- `TIME-DE-PUBLICIDADE.md`

**Operação (lição):**
- No "Novo cargo", o campo de instruções não pega foco.
- O caminho que funciona: digitar o nome, "Criar cargo", e aí o campo de instruções do "Editar cargo" aceita o clique, com controle de tela.
- O menu ⋯ do agente fica aberto ao marcar cargos.
- Linhas dos cargos no menu (tela 1372x892): Time 452, Gestor 482, Estrategista 512, Copy 542, Motion 574, Produção 604.

## Skills de vidro no agente Arte (INST)

### liquid-glass-luna (02/12, 19h05)
- Motor próprio em WebGL, feito do zero nesta sessão e sem plugin, para artes estáticas:
  - efeitos: refração, frost, dispersão, borda de luz e sombra;
  - entrada e saída: plano JSON → PNG por `render.py`;
  - presets: luna, fosco, fosco-forte, lente, noite, lima.
- 23 arquivos, 2,1 MB (o limite é 5 MB por skill). A marca-luna também foi ligada na Arte.
- Pasta no Mac: `1 Conteúdo Instagram/skills/instalar/liquid-glass-luna`.
- Não é o Motor Liquid Glass de 27/11 (`motor-liquid-glass-apple`), que depende da `lib/` do plugin.

### agentic-liquid-glass (02/12, 19h37)
- O que é: plugin pago Agentic Liquid Glass 1.7.2, da Vision Pictures. O Luiz enviou o zip, licenciado para kimribeiro2035@gmail.com (pedido 09015903a928).
- Licença: vale para projetos próprios e de clientes. Não pode ser redistribuído, então não vai para GitHub público nem para página compartilhada.
- O que faz:
  - UI de vidro: botões, pílulas, cartões, texto, navbar, toggles e ícone de logo;
  - corpo 3D de vidro: gota, disco, pílula, esfera e lente;
  - vidro escorrendo;
  - cenas e anúncios de JSON para MP4 ou ProRes 4444 com alfa;
  - 7 presets (Signature é o padrão), studio.html para ajustar e presets próprios.
- Instalada no INST e ligada no agente Arte (57 arquivos, 2,0 MB). A liquid-glass-luna continua ligada.
- Pasta no Mac: `1 Conteúdo Instagram/skills/instalar/agentic-liquid-glass` (o zip está ao lado).
- **Ajuste feito:** a descrição original tinha 1.804 caracteres e o app recusa acima de 1.024. Encurtei só a linha `description:` do SKILL.md (635 caracteres). O texto novo diz que, nas artes da Luna, ela trabalha junto com a liquid-glass-luna: a liquid-glass-luna faz post estático rápido com fundos da marca; esta faz 3D, vidro escorrendo, cenas de UI e vídeo. Os arquivos de `web/` e `web3d/` não foram tocados.
- **Para vídeo**, o Mac precisa de Node 22, Chromium do Playwright (`npm install && npx playwright install chromium` na pasta da skill) e ffmpeg. Para web e PNG não precisa de nada.
- **Próximo passo possível:** ligar a mesma skill no Motion (INST) e no Motion de criativos (Publicidade).
