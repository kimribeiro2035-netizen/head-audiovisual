# Central do Luna · trechos do servidor · 08/12/2026 (só leitura)

## servidor/central.mjs (552 linhas) · config, arquivos, timers, rotas novas
```js
const DECISOES_REAL = path.join(HOME, 'Downloads', 'Central de Aprovação', 'decisoes.json');
function config(env) { porta: CENTRAL_PORTA||4747, host:'127.0.0.1', raiz: CENTRAL_RAIZ||~/Downloads,
  dados: CENTRAL_DADOS||'1 Central/dados', web: app/web, decisoes: CENTRAL_DECISOES||DECISOES_REAL,
  cache: ~/Library/Caches/CentralVMF, maxFfmpeg: 3, posterFundo: env!=='0' }
// iniciar():
const decisoes = await new Decisoes(cfg.decisoes).carregar();        // lê decisoes.json 1x
const pedidos = await new Pedidos(cfg.dados).iniciar();              // mkdir pedidos/ respostas/
const midia = new Midia({ cache, raiz, maxFfmpeg }); await midia.iniciar();
reindexar() → construirIndice({raiz, dados}) // lê pecas.json, demandas.json, fontes.json (globs), _arquivo.json
            → aquecerPosters() // ffmpeg em segundo plano
await reindexar();   // SÓ no início e no POST /api/reindexar. Sem watcher.
// /api/eventos (l.413): setInterval(() => res.write(': vivo\n\n'), 25000)
// POST /api/decisoes (l.447) → decisoes.registrar() → gravarAtomico(decisoes.json) + historico/decisoes-<dia>.json
// pedidos (l.472-503):
if (G && caminho === '/api/pedidos') return json(res, 200, await pedidos.listas());
if (G && caminho === '/api/decisoes-kim') return json(res, 200, await pedidos.decisoesKim());
if (P && caminho === '/api/pedidos/responder') { r = await pedidos.responder(corpo); emitir('pedido', {id, estado:'respondido'}); }
if (P && caminho === '/api/pedidos/fechar') { await pedidos.fechar(corpo.id); emitir('pedido', {id, estado:'fechado'}); }
if (P && caminho === '/api/decisoes-kim/desfazer') { await pedidos.desfazerAuto(id, corpo.desfeito !== false); }
if (G && caminho === '/pedido-midia') { /* realpath dentro de ~/Downloads ou ~/Documents/Projetos Luna → enviarArquivo */ }
// segurança: Host 127.0.0.1/localhost:4747; POST exige Content-Type JSON + X-Central: 1
```

## servidor/motor/pedidos.mjs (103 linhas) · leitura e escrita
```js
// dados/pedidos/<id>.json (agentes criam) · dados/respostas/<id>.json (Central grava) · dados/decisoes-do-kim.json
export const ID_PEDIDO = /^[a-z0-9][a-z0-9-]{1,90}$/;
const prioritario = (p) => p.prioridade === 1 || (/luna/i.test(p.emp) && /motion|motor/i.test(titulo+thread_nome+ag));
class Pedidos {
  constructor(dados) { dirP = dados/pedidos; dirR = dados/respostas; arqD = dados/decisoes-do-kim.json }
  iniciar()  → mkdir -p dirP, dirR
  todos()    → readdir(dirP) *.json → lerJson cada + lerJson(dirR/<mesmo nome>) como p.resposta
  listas()   → estado = fechado ? 'fechado' : (resposta || estado==='respondido') ? 'respondido' : (estado||'aberto')
               → {abertos (prioritário, depois criado ↑), antigos, pausados, respondidos (em ↓)}  // fechados somem
  responder({id, escolha, perguntas, nota}) → exige escolha, nota ou pergunta respondida
     gravarAtomico(dirR/<id>.json, {id, titulo, escolha, perguntas, nota, em: isoLocal(), para: thread_nome||ag, origem:'central-luna'})
     gravarAtomico(dirP/<id>.json, {...p, estado:'respondido', respondido_em})
  fechar(id)  → gravarAtomico(dirP/<id>.json, {...p, fechado:true, fechado_em})
  decisoesKim() → lerJson(arqD, {regras:[], autodecisoes:[]})
  desfazerAuto(id, desfeito) → marca/desmarca desfeito → gravarAtomico(arqD)
}
```
Sem timer, sem watcher, sem IA. Cada GET /api/pedidos lê os 63 arquivos (~250 KB).
