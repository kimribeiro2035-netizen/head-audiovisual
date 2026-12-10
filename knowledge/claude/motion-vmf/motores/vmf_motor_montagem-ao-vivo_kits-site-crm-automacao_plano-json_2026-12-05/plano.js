/* Motor Montagem ao Vivo · carrega o plano JSON e aplica no kit antes do molde rodar.
   textos: texto do molde -> texto da peça · imagens: caminho do molde -> caminho da peça · cores: cor do molde -> cor da peça */
const url = new URLSearchParams(location.search).get('plano');
export const P = url ? await (await fetch(url)).json() : { textos: {}, imagens: {}, cores: {} };
export const TX = (s) => (P.textos && P.textos[s] != null ? P.textos[s] : s);
export const IMG = (s) => (P.imagens && P.imagens[s]) || s;
export const COR = (s) => (P.cores && P.cores[s]) || s;
export const ACENTO = P.acento || '#C8E06A';
{
  const hx = ACENTO.replace('#', ''); const rgb = [0, 2, 4].map((i) => parseInt(hx.slice(i, i + 2), 16)).join(',');
  document.documentElement.style.setProperty('--g', ACENTO); document.documentElement.style.setProperty('--gr', rgb);
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const nos = [];
  while (w.nextNode()) nos.push(w.currentNode);
  for (const n of nos) { const t = n.nodeValue.trim(); if (t && P.textos && P.textos[t] != null && P.textos[t] !== t) n.nodeValue = n.nodeValue.replace(t, P.textos[t]); }
  for (const im of document.querySelectorAll('img')) { const s = im.getAttribute('src'); if (P.imagens && P.imagens[s]) im.setAttribute('src', P.imagens[s]); }
}
