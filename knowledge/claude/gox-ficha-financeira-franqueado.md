---
tags: [cliente/gox, ferramenta, franquias, financeiro]
criado: 2026-10-15
atualizado: 2026-10-15
---

# GoX · Ficha financeira do franqueado (gerador)

Ferramenta que monta a ficha "Informações financeiras da franquia." e exporta em PNG (2104 × 2988) ou PDF A4. Refeita em 15/10/2026 a partir da ficha do Tiago Calisto Gehrke dos Santos. A versão original não foi encontrada nos chats do projeto, nos artefatos recentes nem na Mesa do Mac.

- **Página no Claude:** https://claude.ai/artifact/XdThcJrUQfeiwThAwVDc8T (capacidade `downloads`).
- **Netlify:** pacote `ficha-financeira-gox-netlify.zip` com um `index.html` completo. Fora do Claude, o PNG e o PDF baixam direto pelo navegador.
- **Campos:** nome do franqueado; taxas de royalty, administração e marketing; total; chave PIX (uma linha por item); veículo; observações. Título, subtítulo e rodapé ficam em "Título, subtítulo e rodapé".
- **Total:** soma automática de royalty, administração e marketing. Quem preenche pode digitar outro valor por cima. No exemplo do Tiago, dá 276,97.
- **Layout:** grade 2 × 2 com royalty e administração em cima, marketing e o total (em destaque) embaixo.
- **Decisões do Eduardo em 15/10/2026:** pediu um campo de reembolso e, logo depois, mandou tirar e deixar só o total.
- **Como foi feita:** a ficha é desenhada num canvas com as mesmas medidas da original. O fundo é a foto original sem textos e sem cartões, e o logo foi recortado da própria ficha. A fonte é Inter Tight. O PDF é gerado pelo jsPDF 2.5.1.
- Nome e veículo saem sempre em maiúsculas. O rascunho fica salvo só no navegador de quem preencheu.
- Se o texto passar do espaço da página, a ferramenta avisa.
