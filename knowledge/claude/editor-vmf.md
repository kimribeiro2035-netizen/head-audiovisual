# Editor VMF (Sunday Cut + Premiere)

Chat de edição na aba **Code** do app Claude, aberto na pasta `~/Movies/Edicao` (Filmes > Edicao). Não precisa de Terminal. Quem edita, corrige e aprova é o **VMF** (Videomaker do Futuro); Eduardo é só o gerente da conta.

## O que está instalado no Mac (28/10/2026)
- **Sunday Cut** (plugin `video-editor`, timknoedler/video-editing-kit), com atualização automática.
- **Ponte do Premiere** (`premiere-pro-mcp` 1.26.0) + painel em Premiere: Janela > Extensões > MCP for Adobe Premiere Pro (precisa mostrar "Connector running").
- Homebrew, ffmpeg 9.0.2, whisper-cli + modelo large-v3-turbo (transcrição), Python do kit.
- Caderno de preferências: `~/Editing-Notes/MY_PREFERENCES.md`:
  - Trilha: Future Sound (o VMF escolhe; o editor nunca escolhe música).
  - Legendas: plugin VMF Legendas. Motivacional 1 = padrão (2 linhas, entrelinha menor); Manchete = 2 linhas, usar menos; Fint = 1 linha, conteúdo simples. A ponte não estiliza legenda: o editor entrega texto e tempos.
  - Volume: -14 LUFS redes sociais.
- Mac liga/acorda todo domingo 16h10 (`pmset repeat wakeorpoweron U 16:10:00`); Claude nos Itens de Início. Estudo semanal do Editor VMF: domingo 16h23 (tarefa agendada).

## Regras padrão do Editor VMF (valem em toda demanda)
1. **Decupagem inclui as sequências:** decupar = transcrever, casar take × fala, bins, marcadores **e montar as sequências** com os melhores takes na ordem do roteiro, com marcadores de código de fala na timeline. Sequência no formato do material (9:16 ou 16:9), sem reenquadrar. (29/10, 00:20.)
2. **Tempo:** antes de começar, dizer quanto tempo estima para cada etapa e o total. Ao terminar cada etapa, dizer o tempo real. No fim, comparar estimado × real.
3. **Progresso:** lista de tarefas com as etapas e, a cada atualização, `Etapa X — N/M — P% da demanda — faltam ~T min`. O VMF acompanha só pelo chat; o Premiere ele abre no fim.
4. **Roteiro sempre em PDF** dentro da pasta da demanda, no template VMF:
   - número = bloco.fala (3.2; no criativo 01B.7, 05.2) → casar cada take com a fala;
   - PAUSA = ponto de corte previsto; quebra de linha = respiro curto;
   - [ ] / "Confirmar" / laranja = pendência → sinalizar;
   - "Na tela:" = lettering; "Apoio:" = imagem de cobertura; "Cena" e "Tom" = direção;
   - "Gancho/Hook alternativo" e hooks 01A–01D = versões separadas.
5. **Correção:** o VMF duplica a sequência do editor e corrige na cópia com sufixo **`_VMF`**. Depois manda: "compare a sua versão com a _VMF e aprenda" + o porquê. O editor tira a regra (não só o caso) e grava no caderno.
6. **Legenda depois da decupagem:** depois de decupar e montar as sequências, o editor já pode legendar, seguindo o padrão das sequências _VMF da 1ª aula (VMF Legendas; Motivacional 1 padrão). O briefing de cada demanda pode pedir algo a mais depois da legenda. (1ª aula, 29/10, 19:30.)
7. Nunca alterar, mover ou reenquadrar originais; nunca escolher música.
8. **Uma conversa nova por demanda** (o contexto cheio gasta mais limite); as lições ficam no caderno.

## Aulas
- **1ª aula (29/10, 19:30):** o VMF revisou todas as sequências, legendou e aplicou **J-cut** nas correções (o áudio da fala seguinte entra antes do corte de imagem). Pediu ao editor para comparar tudo com as cópias _VMF, anotar no caderno e tomar como padrão: decupagem intencional + legenda no padrão desses conteúdos.

Ponto fraco conhecido (1ª demanda): o editor escolhe o "melhor take" pelo áudio (texto fiel, nível do microfone, aprovação da direção no set), não pela imagem (olhar, expressão, gesto). Esperar correções desse tipo.

## Ritual de cada demanda
1. Subir a pasta do conteúdo dentro de `~/Movies/Edicao`, com o PDF do roteiro dentro.
2. Premiere aberto num projeto, painel MCP rodando.
3. Abrir uma conversa nova na aba Code (pasta Edicao) e mandar o briefing curto.
4. VMF revisa e corrige na cópia `_VMF` (legenda, J-cuts, letterings, trilha).
5. No mesmo chat: "compare com a _VMF e aprenda" + o porquê.

## Modelo de briefing curto
```
DEMANDA NOVA – trabalhe só na pasta "[NOME DA PASTA]" (em ~/Movies/Edicao). Ignore as outras pastas. Use a skill video-editor.
Roteiro em PDF dentro da pasta (template VMF).
Antes de começar, me diga o tempo estimado de cada etapa e o total, e mostre o progresso em % a cada atualização.

Decupe e monte as sequências (uma por vídeo/versão, na ordem do roteiro, com marcadores de código de fala). Depois, legende no padrão VMF.
O que muda desta vez: [ex.: hooks 30/70/150/300, versões longa e curta]
Nomes de sequência: [ex.: CRIATIVO_HOOK30_LONGA, V01_NOME]
Bins: BRUTOS / SELECTS / SEQUENCIAS.
Não colocar lettering nem música. Não alterar os originais. No fim: lista de sequências com duração, tempo real × estimado e o que ficou em dúvida.
```

## Primeira demanda (28–29/10/2026): "conteudos e criativos novos"
- 18 arquivos (~60 GB, ~78 min de áudio). C2182–C2186 horizontais (16:9; inclui o vídeo 06, que o roteiro pedia 9:16); o resto vertical.
- Decupagem: 141 marcadores, 105 subclips, DECUPAGEM.md + _edit/HANDOFF.md. Conferência por amostra: 7 de 8 marcadores exatos; V06 1.1–1.4 impreciso (takes colados).
- Não gravados: hook R$ 300 mil; vídeo 07; vídeo 06 blocos 08–11. O hook de R$ 150 mil foi gravado (C2182 ~3:05–3:13): a 1ª transcrição errou e marcou como 30 mil.
- Lição: quando a mesma frase se repete mudando só um número, conferir cada take palavra por palavra (o Whisper copia o take anterior).
- Número do vídeo 02 gravado como 140 milhões (roteiro 160 [Confirmar]); "125%" num extra a confirmar; CTAs dos vídeos 01, 04 e 05 mudaram no set.
- Sequências montadas: V01–V06 e CRIATIVO_HOOK30/70/150 × LONGA/CURTA. VMF corrigiu nas cópias _VMF, legendou e fez J-cuts (1ª aula).
- Formas de onda não apareciam (clipes importados pela ponte): Clipe > Gerar a forma de onda do áudio; e chave inglesa da timeline > Mostrar forma de onda de áudio.

## Próximo passo (depois de 2–3 demandas reais)
Fazer o editor gravar um relatório por demanda e ligar ao Escritório VMF, para acompanhar sem abrir o Premiere.
