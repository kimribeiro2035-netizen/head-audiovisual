# VMF · ferramentas de IA da equipe: Higgsfield e Magnific (21/10/2026)

Decisão do Eduardo (21/10, 15:44): o dev deixa a API do Magnific e o MCP do Higgsfield instalados para a equipe usar.
- **Higgsfield:** produções com **Genjutsu** e **narração**.
- **Magnific:** a parte de **imagem** e o fluxo de **geração de vídeo no Space**, que gera takes a partir de referências, prompt e Seedance.

## Quem usa o quê

| Trabalho | Ferramenta | Sala |
|---|---|---|
| Trocar carro, objeto ou pessoa num vídeo (replace object) | Higgsfield · Genjutsu | VFX |
| Copiar câmera e movimento de um take aprovado com carro ou cenário novos (motion control) | Higgsfield · Genjutsu | VFX |
| Narração (vozes do catálogo, tomadas) | Higgsfield · áudio/voz | Voz |
| Imagem: foto de referência, quadro inicial, cena, upscale, remover fundo | Magnific · imagem | Designer, prompter |
| Take novo a partir de referências + prompt + Seedance (template Genjutsu no Space) | Magnific · Space | Prompter, videomaker |
| Trilha e efeitos sonoros | nenhuma das duas: feitos à mão (decisão de 20/10) | Som |
| Render de motion | nenhuma das duas: motor próprio (decisão de 20/10) | Motion |

O método do Space já está escrito em [[magnific-genjutsu-workflow]] (nós, portas, prompt e modos).

## Instalação (situação em 21/10, 15:50)
- **Higgsfield:** já conectado na organização do claude.ai (conector `higgsfield`, conectado e ativo nos chats). Endereço do servidor: `https://mcp.higgsfield.ai/mcp`. Cada pessoa da equipe precisa entrar com a conta Higgsfield no primeiro uso.
- **Magnific:** tem MCP oficial, remoto, em `https://mcp.magnific.com`. O login é OAuth com a conta Magnific, sem chave de API. Ele ainda não está no diretório de conectores do Claude, então entra como conector personalizado:
  - claude.ai: Personalizar → Conectores → Adicionar conector → Adicionar conector personalizado → nome `Magnific`, URL `https://mcp.magnific.com` → entrar na conta. Num plano de equipe, o dono da organização adiciona uma vez e cada pessoa faz o login.
  - Claude Code (Mac): `claude mcp add --transport http magnific https://mcp.magnific.com`.
  - Ferramentas, segundo a documentação: `images_generate`, `images_upscale`, `video_generate`, `video_models_list`, `spaces_create`, `spaces_run`, `flows_run` e `simulate_cost` (estima o custo de graça antes de rodar). Os créditos são os mesmos do app. Algumas ferramentas pedem plano Premium ou superior.
  - **Ainda não conferido daqui:** se o Seedance aparece em `video_models_list` e se a conta da VMF tem o plano que libera os Spaces pelo MCP. Conferir no primeiro uso.
- **API REST do Magnific (chave):** só é necessária se uma ferramenta nossa (página, script) for chamar o Magnific sem o Claude no meio. A chave nunca entra em nota, chat, print ou página. Ela fica no cofre de senhas do Mac ou em variável de ambiente, e no cofre fica só o inventário (`chaves-de-api-hub`). Em 21/10 o Eduardo marcou como concluída a VMF-020 (troca da chave que apareceu num print), com a nota "pode usar a chave api disponibilizada". Onde a chave fica guardada ainda precisa ser registrado no inventário.

## Regras de uso
- **Crédito, nas duas:** antes de gerar, dizer o que vai ser feito, o modelo, quantas gerações, duração e resolução, e quantos créditos. No Magnific, o número sai do `simulate_cost`. Esperar o "sim" do Eduardo. A permissão vale só para aquela ação. A regra obrigatória de vídeo IA continua valendo: storyboard → animático → aprovação → mapas → geração.
- Rascunho primeiro (720p ou o modo de rascunho do modelo). O 1080p é só para o take aprovado.
- No Higgsfield, recusar os presets sugeridos e gerar o prompt literal.
- Todo resultado aprovado entra na entrega da demanda no escritório (prévia de até 20 MB) com os créditos gastos.

## Relacionadas
- [[00-escritorio-vmf]] · [[00-regra-obrigatoria-video-ia]] · [[magnific-genjutsu-workflow]] · [[gox-troca-de-carro-7-dias]] · [[gox-chave-no-ceu]] · [[modelo-de-trilha-motion-e-conteudo]]
