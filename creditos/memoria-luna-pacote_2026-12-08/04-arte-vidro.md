# 🧊 Vidro (Liquid Glass) na Luna · padrão Apple
- Toda arte para postar leva vidro líquido de verdade em notificações, cartões, pílulas, balões, botões (Aprovar, Publicar), chips, barras, contadores, lentes.
- Ferramentas: skill liquid-glass-luna (estático com fundos da marca) e agentic-liquid-glass (objeto 3D, vidro escorrendo, interface, vídeo).
- Vidro de verdade: refrata o que está atrás, borda de luz (1 px + brilho 1,5 px em cima), fio de cor na borda, reflexo diagonal, sombra macia, desfoque com saturação 165 a 190%. Retângulo branco translúcido ou blur de CSS não conta.
- Camada de controle (dock, pílula, botão, cartão flutuante): vidro-liquido regular (padrão com texto); vidro-claro só sobre fundo rico, com escurecimento 35% atrás do texto.
- Camada de conteúdo: ultrafino 8 px separa áreas · fino 16 px é o padrão dos cartões · regular 22 px muito texto · grosso 30 px moldura das telas.
- Regras: vidro sempre sobre algo com luz · nada de vidro dentro de vidro · se a leitura cai, sobe um material · texto nítido por cima, nunca refratado · um vidro em destaque por peça.
- Revisão confere em tamanho de celular: refração, borda e sombra visíveis. Sem vidro, volta para a Arte.
- Design system: https://claude.ai/artifact/VejMPSDrepyytvx6VQbuWQ
