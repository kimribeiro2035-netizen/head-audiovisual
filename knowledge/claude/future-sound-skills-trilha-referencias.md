# Future Sound · skills e referências de trilha sonora (pesquisa de 05/11/2026)

> ↑ [[future-sound-motor-trilha-v4]] · aula: [[editor-vmf-aula-trilha]]

Pedido do VMF (05/11, 07:57): achar skills de criação de trilha cinematográfica (o olhar do compositor, do music editor e do sound designer) para melhorar o motor.

**Conclusão: não existe skill pronta de music editor.** Ou seja, nenhuma encaixa música existente no corte, com pico no momento, final de verdade, voz por cima e emendas invisíveis. O que existe é skill de compor trilha com IA (quase toda em volta do Suno) e alguns MCPs de geração. A skill de edição vamos escrever nós mesmos.

## Para aproveitar agora (motor atual)
- **Disney Research, "Scalable Music" (2013):** caminho de saltos mais barato até a duração alvo, com as partes importantes fixas. É o modelo teórico do nosso motor. https://studios.disneyresearch.com/2013/05/06/scalable-music-automatic-music-retargeting-and-synthesis/
- **PyMusicLooper** (MIT): acha pontos de loop sem emenda audível. Serve para comparar com as nossas emendas. https://pypi.org/project/pymusiclooper
- **Sound Design Direction (a5c-ai/babysitter):** ficha de música, pontos de sincronia, prioridade de mixagem ("diálogo primeiro"). Bom como checklist. https://agent-skills.md/skills/a5c-ai/babysitter/sound-design-direction
- **Técnica de music editor (base da nossa skill):**
  - Frame.io, final verdadeiro levado ao ponto de saída: https://blog.frame.io/2017/11/08/make-music-fit-your-video/
  - PremiumBeat, "cap your music": https://www.premiumbeat.com/blog/cap-your-music-tracks-for-a-smooth-ending/
  - MusicTech, hit points (1–2 BPM passa despercebido): https://www.musictech.net/tutorials/logic-tutorial-producing-music-to-picture-part-two-working-with-hit-points/
  - TAXI, spotting e música que "edita fácil": https://TAXI.com/music-business-faq/home-recording/music-editing/

## Para depois (gerar trilha do zero por IA)
- **ElevenLabs `music`** (skill oficial, MIT): blocos com duração em ms, o que permite pedir "pico em X s, fim em Y s". https://claudeskills.info/skills/elevenlabs/skills/music/
- **AlterLab GenAI Soundtrack Composer** (SKILL.md, MIT): spotting, curva de energia, stingers (Suno v5). Atenção: sugere terminar com fade, o que é proibido aqui. https://claudskills.com/skills/alterlab-genai-soundtrack-composer/
- **MCPs de geração:**
  - SongForge-MCP (ACE-Step 1.5, local, Apache-2.0): https://pypi.org/project/songforge-mcp/
  - ace-step-mcp: https://lobehub.com/mcp/non906-ace-step-mcp
  - SunoMCP (API paga): https://github.com/AceDataCloud/SunoMCP
  - Já existe uma pasta `ACE-Step-1.5` no Mac.

## Proposta
Escrever a skill **`music-editor-vmf`** com três partes:
1. as regras de edição (fontes acima + o cerne aprovado pelo VMF em [[editor-vmf-aula-trilha]]);
2. as prioridades de mixagem, com os nossos números (12,9 LU, −6 dB nas partes explicativas);
3. o processo de spotting de cada vídeo: momentos, hits, final na última palavra.

A ElevenLabs e o ACE-Step entram na fase de gerar trilha.
