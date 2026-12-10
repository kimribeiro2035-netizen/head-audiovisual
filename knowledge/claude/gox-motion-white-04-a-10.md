# GoX Franquias · versão white dos motions 04, 05, 06, 07, 09 e 10 (20/10/2026)

Pedido do Eduardo (20/10): "gere uma versão white desses conteúdos", com os prints dos motions 04, 05, 06, 07, 09 e 10 da ferramenta Motion GoX Franquias. Formato escolhido por ele: vídeos de prévia.

## O que foi entregue no chat
- `GoX-Franquias-NN-white-previa.mp4` para 04, 05, 06, 07, 09 e 10. São MP4 de 1080×1920 a 30 qps, H.264 em duas passadas, com até 27 MiB cada. Não têm narração (a trilha de áudio é muda) e a fala aparece em legenda.
- `GoX-white-storyboard-04-a-10.jpg`: um quadro por cena dos seis vídeos.
- Motor usado: o da página do Modelo de Design (`motionlib/engine.js` do artifact 3PpVtmbLF2osNygYD8tNSM), que já traz a correção do cue com o logotipo e o fecho novo do 10 ("um carro GOX em qualquer lugar"). Carros: 911 em malha completa (`p911_full`) e Range Rover `rr_full`.

## Paleta white (mesma regra do modo clean de 16 e 17/10)
- **Estúdio:** branco azulado, sem branco puro. Fundo #e9edf3. As placas do estúdio (`studio.jpg` e `studio_wall.jpg`) foram refeitas por remapeamento de luminância: degradê #f2f5f9 → #dae1eb, piso #c8d0dd, e os fachos viram luz branca.
- **Cores:** texto em azul-marinho #13263F, destaque em azul #2F6FB3, dourado escuro #A3864A só em valor, vidro branco, botão "link na bio" em azul-marinho.
- **3D:**
  - sala de reflexo #5d6676 e chão #353b45;
  - renderizador #e9edf3, topo do ciclorama #f0f3f8;
  - piso #d9dfe8 → #c6ced9, com reflexo a 45%;
  - luz hemisférica clara.
- **Ilustrações 3D:**
  - vidro branco (#f2f5fa) e tela clara;
  - as luzes por soma viraram tinta (mistura normal, cor escurecida), porque a luz somada some no fundo claro;
  - os letreiros em canvas ficam em azul-marinho.
- **Carros:**
  - o carro de destaque é sempre o **911 preto**: prata e branco viram preto no `CARPLAN`;
  - o prata das cenas vira grafite, porque o prata fica lavado no claro;
  - no ciclo do 10, o carro preto vira a Range Rover branca.
- **Cores escritas no HTML e cores animadas pelo GSAP:** são trocadas por papel por um script em tempo de execução (`clean_rt.js`, abaixo). A cor clara de texto vira azul-marinho, ou dourado escuro quando é quente. A borda clara vira azul. O fundo escuro vira papel.
- **Celular 3D:** a tela fica clara e o aparelho escuro.

## Ajustes pedidos durante a entrega
- **05 (20/10):** "essa intro tá muito demorada, começar com o celular seria interessante e mais dinâmico de primeira".
  - As cenas 1 e 2 viraram o mesmo celular 3D flutuando desde o primeiro quadro, com as notificações caindo na tela dele, com tremor, nos tempos `tMsgs`.
  - A cena 3 continua no mesmo plano, sem o zoom de entrada: limpa as notificações, mostra "nenhuma notificação" e o celular sai pela esquerda.
  - A pose depende só do tempo do vídeo, então os cortes entre as três cenas não aparecem. No código, é `calmPhoneSeq` com `ph:'in'|'mid'|'out'`.
- **07 (20/10):** sobre o traço "já fez o dinheiro trabalhar": "essa animação tá acontecendo muito rápido".
  - Prédio, folha e colunas agora entram a cada 1 s (antes eram 0,74 s e 0,98 s), começando 0,7 s antes da palavra "imóvel".
  - Cada peça leva 1,9× o tempo que levava. A moeda pula mais devagar.
- **Regras que ficam:** abertura direto na ação, sem intro parada; animação de item com tempo para ser lida.

## 21/10 · números do site atualizados nos motions
Pedido do Eduardo: "atualize nos motions esses informativos, só se caso é falado" (números do site em [[gox-numeros-do-site-21-10]]).
- **Só o motion 03 fala os números.** Nele, 116 assinaturas rodando virou **64**, e 236 na fila virou **85**. Mudaram o texto de tela, a fala, a legenda, a frota 3D (`NA=64`, `NB=85` em `fila3D`), o contador do cartão "na fila" e a grade de pontos.
- **O motion 08** ("o investimento começa em trinta mil") continua certo, porque o plano Scale de entrada é de R$ 30 mil. Os outros oito motions não citam esses números.
- **A ferramenta (artifact Motion GoX Franquias) foi publicada na versão 12**, com os números novos e os quadros `frames/v03_s2.webp` e `v03_s3.webp` refeitos. A troca foi feita por `numfix.py`, que muda 116/236 e os números por extenso sem mexer em coordenadas de SVG nem no `calc(236`.
- **Entregue no chat:** `GoX-Franquias-03-white-previa.mp4` (30 s).
- **Pendente:** a narração do 03 gravada com o Alexey em 06/10 fala os números antigos. É preciso gerar uma tomada nova antes do render final.

## Como refazer (os arquivos da sessão somem)
1. Baixe o `index.html` da ferramenta, a `lib/` e as `plates/`. Do Modelo de Design, baixe o `engine.js`, o `meshopt_decoder.js` e os modelos `*_full`.
2. Monte uma página `render.html` com `.frame#gxframe` de 1080×1920 e o CSS do motor (o segundo `<style>` do `index.html` da ferramenta, que fica em `eng.css`). Por cima, carregue o `clean.css` e o `clean_rt.js` (carregado logo depois do GSAP).
3. Rode `GoxMotion.build(video,{frame,cap:true,beam,plates:'plates_clean/',look:'real'})`, depois `GXCLEANDOM(frame)` e `seek(t)`.
4. No Chromium headless, use swiftshader com `--disable-gpu-compositing`, `GXSCALE=1.5` e `GXAA=false`. A captura é feita por CDP (`Page.captureScreenshot`, jpeg). Fica em cerca de 2 s por quadro com 3D; com dois processos, sai perto de 1 quadro por segundo.
5. **Espere uns 2,5 s depois do build** antes do primeiro quadro: a textura da parede do estúdio carrega de forma assíncrona e, no claro, o atraso aparece como uma faixa preta.
6. O `engine_clean.js` sai do `engine.js` pelo `patch_clean.py` (abaixo).


### `patch_clean.py`
```
import sys,re
s=open('site/engine.js',encoding='utf8').read(); n=[0]
def rep(a,b,c=1):
    global s
    k=s.count(a); assert k==c,(k,a[:80]); s=s.replace(a,b); n[0]+=1
# ---- estúdio 3D claro ----
rep("new T.MeshBasicMaterial({color:0x05080d,side:T.BackSide})); room.position.y=14","new T.MeshBasicMaterial({color:0x5d6676,side:T.BackSide})); room.position.y=14")
rep("new T.MeshBasicMaterial({color:0x070b12})); fl.rotation.x=-Math.PI/2; fl.position.y=-.01;","new T.MeshBasicMaterial({color:0x353b45})); fl.rotation.x=-Math.PI/2; fl.position.y=-.01;")
rep("renderer.toneMappingExposure=1.12; renderer.setClearColor(0x04070c,1);","renderer.toneMappingExposure=1.12; renderer.setClearColor(0xe9edf3,1);")
rep("fg.addColorStop(0,'rgba(4,7,12,1)'); fg.addColorStop(.45,'rgba(4,7,12,.85)'); fg.addColorStop(1,'rgba(4,7,12,0)');","fg.addColorStop(0,'rgba(240,243,248,1)'); fg.addColorStop(.45,'rgba(240,243,248,.85)'); fg.addColorStop(1,'rgba(240,243,248,0)');")
rep("new T.MeshBasicMaterial({color:0x04070c,toneMapped:false})); top.rotation.x=Math.PI/2;","new T.MeshBasicMaterial({color:0xf0f3f8,toneMapped:false})); top.rotation.x=Math.PI/2;")
rep("cA:{value:new T.Color(0x0e1826)},cB:{value:new T.Color(0x070c15)}","cA:{value:new T.Color(0xd9dfe8)},cB:{value:new T.Color(0xc6ced9)}")
rep("r=(r*.62+st*.55)*reflK;","r=(r*.62+st*.55)*reflK*.45;")
rep("vec3 baseC=mix(cA,cB,clamp(d/42.,0.,1.))*(.82+.36*rough);","vec3 baseC=mix(cA,cB,clamp(d/42.,0.,1.))*(.97+.06*rough);")
rep("col=mix(col,cB*1.9,fog*.7); col=mix(col,vec3(.0012,.0021,.0037),","col=mix(col,cB*1.03,fog*.7); col=mix(col,cB,")
rep("scene.add(new T.HemisphereLight(0x9fb9e6,0x0a1220,.55));","scene.add(new T.HemisphereLight(0xeef3fa,0x9aa6b8,.7));")
open('site/engine_clean.js','w',encoding='utf8').write(s); print('trocas',n[0])
s=open('site/engine_clean.js',encoding='utf8').read()
rep("const P=PAINT[paint]||PAINT.prata,","const P=PAINT[paint==='prata'?'grafite':paint]||PAINT.grafite,")
rep("window.CARPLAN_ROT=[","for(const k in CARPLAN){ ['in','out'].forEach(w=>{ const a=CARPLAN[k][w]; if(a&&(a[2]==='prata'||a[2]==='branco')) a[2]='preto'; }); const c=CARPLAN[k].ciclo; if(c&&c[0]==='prata') c[0]='preto'; }\nwindow.CARPLAN_ROT=[")
# materiais das ilustrações 3D: vidro branco, tela clara, luz em tinta (sem soma de luz sobre o fundo claro)
rep("glass:(c=0x0d1a2c)=>new T.MeshPhysicalMaterial({color:c,metalness:.35,roughness:.2,","glass:(c=0x0d1a2c)=>new T.MeshPhysicalMaterial({color:(c===0x0d1a2c?0xf2f5fa:c),metalness:.08,roughness:.16,")
rep("screen:()=>new T.MeshStandardMaterial({color:0x091322,metalness:.25,roughness:.5,envMapIntensity:.3,emissive:0x0a1a30,emissiveIntensity:.35})","screen:()=>new T.MeshStandardMaterial({color:0xf4f7fb,metalness:.05,roughness:.5,envMapIntensity:.3,emissive:0xe8eef6,emissiveIntensity:.35})")
rep("glow:(c=BLUE)=>new T.MeshBasicMaterial({color:c,toneMapped:false}),","glow:(c=BLUE)=>new T.MeshBasicMaterial({color:GXINK(c,.78),toneMapped:false}),")
rep("add:(c=BLUE,o=1)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,","add:(c=BLUE,o=1)=>new T.MeshBasicMaterial({color:GXINK(c,.62),transparent:true,opacity:o*.85,blending:T.NormalBlending,")
rep("const M={\n    glass:","const GXINK=(c,k)=>{ const C=new T.Color(c); const hsl={}; C.getHSL(hsl); if(hsl.l<.45) return C; return C.multiplyScalar(k); };\n  const M={\n    glass:")
# letreiros desenhados em canvas dentro do 3D
rep("x.fillStyle='rgba(190,205,228,.92)'; x.font='400 54px Michroma","x.fillStyle='rgba(47,111,179,.92)'; x.font='400 54px Michroma")
rep("x.fillText(kk,512,120); x.fillStyle='#F4F6FA';","x.fillText(kk,512,120); x.fillStyle='#13263F';")
rep("const x=cv.getContext('2d'); x.fillStyle='#DCE7F6'; x.textBaseline='middle'; x.textAlign='center'; x.font='400 46px Michroma","const x=cv.getContext('2d'); x.fillStyle='#13263F'; x.textBaseline='middle'; x.textAlign='center'; x.font='400 46px Michroma")
rep("x.textBaseline='middle'; x.fillStyle='#F4F6FA'; x.font='800 210px Outfit","x.textBaseline='middle'; x.fillStyle='#13263F'; x.font='800 210px Outfit")
rep("x.textBaseline='middle'; x.fillStyle='#fff'; x.font='400 56px Michroma","x.textBaseline='middle'; x.fillStyle='#13263F'; x.font='400 56px Michroma")
rep("const x=cv.getContext('2d'); x.fillStyle='#DCE7F6'; x.textBaseline='middle'; x.font='600 54px Outfit","const x=cv.getContext('2d'); x.fillStyle='#13263F'; x.textBaseline='middle'; x.font='600 54px Outfit")
# logotipo e ícones em SVG
rep("const wordmark=(w,fill='#fff')=>","const wordmark=(w,fill='#13263F')=>")
s=s.replace('fill="#E4D9BC"','fill="#A3864A"').replace('fill="#EAF2FF"','fill="#13263F"').replace('fill="rgba(169,196,232,.55)"','fill="rgba(47,111,179,.45)"')
s=s.replace("xline(b.xh||900,b.xs||'rgba(169,196,232,.30)'","xline(b.xh||900,b.xs||'rgba(47,111,179,.22)'")
open('site/engine_clean.js','w',encoding='utf8').write(s); print('trocas',n[0])
s=open('site/engine_clean.js',encoding='utf8').read()
# ---- 20/10 (Eduardo, sobre o 05 white): "essa intro tá muito demorada, começar com o celular seria interessante e mais dinâmico de primeira" ----
# o vídeo 05 passa a abrir no celular 3D: as cenas 1 e 2 viram o mesmo celular flutuando, com as notificações caindo na tela dele;
# a cena 3 continua do mesmo plano (sem o zoom de entrada), limpa as notificações e o celular sai pela esquerda.
rep("""{t0:0,t1:3.3,type:'notifs',msgs:""","""{t0:0,t1:3.3,type:'calm',ph:'in',msgs:""")
rep("""{t0:3.3,t1:10.4,type:'notifs',msgs:""","""{t0:3.3,t1:10.4,type:'calm',ph:'mid',msgs:""")
rep("""{t0:10.4,t1:14.3,type:'calm',a:'aqui, o seu nome""","""{t0:10.4,t1:14.3,type:'calm',ph:'out',a:'aqui, o seu nome""")
rep("""  <div style="margin-top:230px">${hl(s.a,s.b,'m')}</div>`});""","""  ${s.a?`<div style="margin-top:230px">${hl(s.a,s.b,'m')}</div>`:''}`});""")
rep("X.calm=c=>{ if(","X.calm=c=>{ if(c.s.ph&&REAL3D&&window.GXITEMS&&GXITEMS.phone&&window.CARREAL&&CARREAL.ok&&CARREAL.prop) return calmPhoneSeq(c); if(")
rep("function calmPhone3D(c){", r"""function calmPhoneSeq(c){ const S=c.s, T0=c.T0, T1=c.T1, M=S.ph, cl=(x,a,b)=>Math.max(a,Math.min(b,x)), L=(a,b,u)=>a+(b-a)*u, ss=x=>{ x=cl(x,0,1); return x*x*(3-2*x); };
  if(S.msgs&&(!window.GXMSG05||S.msgs.length>GXMSG05.length)) window.GXMSG05=S.msgs; const all=window.GXMSG05||[];
  const A0=c.at?c.at(0):0, tm=(S.tMsgs||[]).map(x=>c.at?c.at(x):x), nPrev=M==='in'?0:(M==='mid'?(S.prev||2):all.length), nNow=M==='in'?(S.msgs||[]).length:(M==='mid'?(S.msgs||all).length:all.length);
  const top=c.content.children[0], hw=c.content.children[1]; c.take(top); top.style.display='none'; if(hw) hw.style.marginTop='0';
  c.content.style.top='352px'; c.content.querySelectorAll('*').forEach(e=>POS.set(e,measure(e)));
  const PH=GXITEMS.phone({}); CARREAL.prop(PH); const IW=1000, IH=Math.round(IW*PH.dh/PH.dw), scr=document.createElement('div'); scr.className='ph3s'; scr.style.cssText=`width:${IW}px;height:${IH}px;border-radius:${Math.round(PH.rc/PH.dw*IW)}px`;
  scr.innerHTML=`<i class="phi2"></i><div style="text-align:center;padding-top:190px"><div class="micro" style="font-size:26px">${S.day??'segunda-feira'}</div><div style="font:300 250px/1 Outfit;letter-spacing:-.04em;margin-top:6px;color:#fff">${S.clock??'23:07'}</div></div>
     <div class="phl" style="margin:34px 44px 0;display:flex;flex-direction:column;gap:18px">${all.map(m=>`<div class="glass dark phm" style="display:flex;gap:24px;align-items:center;padding:25px 29px;border-radius:32px">
        <div style="flex:none;width:77px;height:77px;border-radius:22px;background:linear-gradient(180deg,#2b4a6e,#1a3350);display:grid;place-items:center;color:#cfe0f6">${ic(m.i||'message-square',38)}</div>
        <div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;font:600 29px Inter;color:rgba(214,218,228,.85)"><span>${m.f}</span><span style="font-weight:500;opacity:.6">${m.h||'agora'}</span></div><div style="font:600 38px/1.18 Inter;margin-top:4px;color:#fff">${m.t}</div></div></div>`).join('')}</div>
     <div class="phq" style="position:absolute;left:0;right:0;top:640px;text-align:center"><span class="chip" style="font-size:58px;padding:26px 46px;gap:20px">${ic('moon',56)}nenhuma notificação</span></div><i class="phgl2"></i>`; c.sc.appendChild(scr);
  const cards=[...scr.querySelectorAll('.phm')], chip=scr.querySelector('.phq'), sheen=scr.querySelector('.phgl2'); if(M!=='out') gsap.set(chip,{opacity:0});
  /* um único plano para as três cenas: a pose depende só do tempo do vídeo, então o corte entre as cenas não aparece */
  const TAN=Math.tan(15*Math.PI/180), yc=3.9, D1=PH.H*.95/(2*TAN), k1=1080/(2*TAN*D1), ty1=yc+(1262-960)/k1;
  const arr=(window.GXARR05=window.GXARR05||[]); tm.forEach((t,i)=>{ if(i>=nPrev&&i<nNow&&!arr.includes(t)) arr.push(t); });
  const tIn=A0, e3=x=>{ x=cl(x,0,1); return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2; };
  const tX=M==='out'?T1-.6:1e9, buzz=t=>{ let b=0; arr.forEach(a=>{ const d=t-a; if(d>0&&d<.5) b+=Math.sin(d*62)*Math.exp(-d*9); }); return b; };
  PH.fn=t=>{ const u=e3((t-tIn)/1.1), x=Math.pow(cl((t-tX)/.6,0,1),2.4), f=ss((t-tIn)/14), bz=buzz(t);
    return {pos:[L(0,-7.4,x)+.035*bz,yc+.07*Math.sin((t-tIn)*1.3)+L(-1.6,0,u)+.5*x,L(0,2.6,x)],rot:[.16-.08*f+.1*x,L(-.95,-.5,u)+.74*f-1.05*x,-.07+.12*f-.22*x+.02*bz],k:1}; };
  const cam=t=>{ const d=D1*(1-.006*cl(t-tIn,0,30)); return {pos:[0,ty1,d],tgt:[0,ty1,0],hf:30,s:0,pool:[0,0,0],poolR:40,poolK:1.1}; };
  CARREAL.shot(M==='in'?0:T0,'hero',{fn:cam,abs:1,off:0});
  if(M==='in') c.raw.fromTo(PH,{vis:0},{vis:1,duration:.35,ease:'power1.out'},0); else c.raw.set(PH,{vis:1},T0);
  if(M==='out') c.raw.to(PH,{vis:0,duration:.16,ease:'power1.in'},T1-.1); else c.raw.set(PH,{vis:0},T1);
  if(M==='in') c.sfx('glide',0,{d:1.1});
  gsap.set(scr,{visibility:'hidden'}); FOLLOW.push(t=>{ if(t<(M==='in'?0:T0-.001)||t>=T1+(M==='out'?.05:0)||PH.vis<.01){ scr.style.visibility='hidden'; return; } const P4=PH.corners().map(q=>CARREAL.projNow(q)); if(P4.some(q=>q[2]>1||!isFinite(q[0]))){ scr.style.visibility='hidden'; return; }
      scr.style.visibility='visible'; scr.style.opacity=PH.vis.toFixed(3); scr.style.transform=quadMatrix(IW,IH,P4); const st=PH.fn(t); sheen.style.transform=`translateX(${(st.rot[1]*190).toFixed(1)}%)`; });
  /* notificações: as de antes já estão na tela; as desta cena caem com tremor no instante da fala */
  cards.forEach((m,i)=>{ if(i<nPrev) return; if(i>=nNow){ gsap.set(m,{opacity:0}); return; } const t=tm[i]!=null?tm[i]:T0+.3+i*.5; c.raw.fromTo(m,{opacity:0,y:-60,scale:.94},{opacity:1,y:0,scale:1,duration:.42,ease:'back.out(1.6)'},t); c.sfx('buzz',t); });
  if(M!=='out'){ c.mark(Math.max(T0+.6,...cards.slice(nPrev,nNow).map((_,j)=>(tm[nPrev+j]||T0)+.45))); return; }
  const cu=S.cues&&S.cues.h1, tSw=Math.max(T0+.6,(Array.isArray(cu)?c.at(cu[0]):T0+.4)+.85), stp=.13;
  cards.forEach((m,i)=>{ const t=tSw+(cards.length-1-i)*stp; c.raw.to(m,{x:820,opacity:0,rotationZ:4,duration:.34,ease:'power2.in'},t); c.sfx('strike',t); });
  const tC=tSw+cards.length*stp+.25; c.raw.fromTo(chip,{opacity:0,scale:.7,y:20},{opacity:1,scale:1,y:0,duration:.5,ease:'back.out(1.8)'},tC); c.raw.fromTo(scr,{'--calm':0},{'--calm':1,duration:.9,ease:'power2.out'},tC-.1); c.sfx('shine',tC+.05); c.mark(tC+.5); c.sfx('whoosh',tX+.1,{dir:-1}); }
function calmPhone3D(c){""")
open('site/engine_clean.js','w',encoding='utf8').write(s); print('trocas',n[0])
s=open('site/engine_clean.js',encoding='utf8').read()
# ---- 20/10 (Eduardo, 07 white, traço "já fez o dinheiro trabalhar"): "essa animação tá acontecendo muito rápido" ----
# prédio, folha e colunas passam a entrar a cada 1 s (antes 0,74 s), cada um no dobro de tempo; a moeda pula mais devagar.
rep("return {g,upd(tau,D,x,t,R){ const tc=k=>(R&&R.tChips&&R.tChips[k]!=null)?t-R.tChips[k]:tau-(1.2+k*.8), a=tc(0), b=tc(1), c2=tc(2);",
    "return {g,upd(tau,D,x,t,R){ const SL=1.9, tc=k=>((R&&R.tChips&&R.tChips[0]!=null)?t-(R.tChips[0]-.7+k*1.0):tau-(.6+k*1.0))/SL, a=tc(0), b=tc(1), c2=tc(2);")
open('site/engine_clean.js','w',encoding='utf8').write(s); print('trocas',n[0])
```

### `clean.css`
```
/* GoX motion · versão clara (white). Estúdio branco azulado, texto azul-marinho, destaque azul da marca, dourado escuro só em valor. */
.frame{--blue:#2F6FB3;--deep:#dfe6ef;--black:#13263F;--grey:#5B6B82;--gold:#A3864A;--gold-hi:#8C7039;--hl:#2F6FB3;--white:#13263F;
  --line:rgba(47,111,179,.22);--glass:linear-gradient(180deg,rgba(255,255,255,.86),rgba(255,255,255,.58));background:#e9edf3}
.frame.real{--hl:#2F6FB3}
.frame .bg,.frame.real .bg{background:#e9edf3}
.frame .beam,.frame .ray{opacity:.55}
.frame .fog{background:rgba(255,255,255,.35)}
.frame.anim .fog{background:radial-gradient(closest-side,rgba(255,255,255,.45),rgba(255,255,255,.12) 55%,transparent)}
.frame.anim .pool{background:radial-gradient(50% 50% at 50% 26%,rgba(255,255,255,.5),transparent 74%)}
.frame .vig{background:radial-gradient(90% 66% at 50% 45%,transparent 60%,rgba(120,138,165,.22) 100%)}
.frame .grain{opacity:.05}
.frame .dim{background:rgba(233,237,243,.45)}
.frame .sig{filter:none}
.frame .sig span{color:rgba(19,38,63,.62)}
.frame .eyebrow,.frame.real .eyebrow{color:#2F6FB3}
.frame .sub{color:rgba(19,38,63,.74)}
.frame .micro{color:rgba(19,38,63,.55)}
.frame .src{color:#A3864A}
.frame .num{background:linear-gradient(180deg,#C2A566 0%,#A3864A 52%,#7A6230 100%);-webkit-background-clip:text;background-clip:text}
.frame .glass{background:var(--glass);border-color:rgba(255,255,255,.95);box-shadow:0 30px 60px rgba(40,60,95,.16),inset 0 1px 0 #fff}
.frame .glass.dark{background:linear-gradient(180deg,rgba(255,255,255,.9),rgba(246,248,252,.75));border-color:rgba(47,111,179,.18)}
.frame .glass.goldg{background:linear-gradient(180deg,rgba(163,134,74,.16),rgba(255,255,255,.6));border-color:rgba(163,134,74,.5)}
.frame .glass.blueg{background:linear-gradient(180deg,rgba(47,111,179,.14),rgba(255,255,255,.6));border-color:rgba(47,111,179,.45)}
.frame .row .d{color:rgba(19,38,63,.68)}
.frame .badge{background:rgba(47,111,179,.10);border-color:rgba(47,111,179,.32);color:#2F6FB3}
.frame .badge.g{background:rgba(163,134,74,.14);border-color:rgba(163,134,74,.5);color:#8C7039}
.frame .badge.off{background:rgba(19,38,63,.04);border-color:rgba(19,38,63,.15);color:rgba(19,38,63,.4)}
.frame .chip{border-color:rgba(47,111,179,.32);background:rgba(255,255,255,.72);color:#13263F}
.frame .chip.g{border-color:rgba(163,134,74,.55);background:rgba(163,134,74,.12);color:#8C7039}
.frame .chip.off{border-color:rgba(19,38,63,.18);color:rgba(19,38,63,.42);text-decoration-color:rgba(47,111,179,.8)}
.frame .btn{border-color:#13263F;color:#fff;background:#13263F;box-shadow:0 18px 40px rgba(19,38,63,.25),inset 0 1px 0 rgba(255,255,255,.18)}
.frame .legal{color:rgba(19,38,63,.55)}
.frame .capbox{background:rgba(255,255,255,.78);border-color:rgba(47,111,179,.16)}
.frame .capt{color:rgba(19,38,63,.92)}
.frame .wall{background:repeating-linear-gradient(90deg,rgba(47,111,179,.12) 0 1.5px,transparent 1.5px 135px),repeating-linear-gradient(0deg,rgba(47,111,179,.12) 0 1.5px,transparent 1.5px 135px)}
.frame .grid3d i{background:repeating-linear-gradient(90deg,rgba(47,111,179,.45) 0 3px,transparent 3px 120px),repeating-linear-gradient(0deg,rgba(47,111,179,.45) 0 3px,transparent 3px 120px)}
.frame .tgold{background:radial-gradient(85% 55% at 50% 42%,rgba(214,190,130,.35),rgba(179,166,134,0) 72%)}
.frame .tlight{background:radial-gradient(80% 52% at 50% 40%,rgba(255,255,255,.7),rgba(255,255,255,0) 74%)}
.frame .dust i{background:rgba(47,111,179,.35)}
.frame .bokeh{mix-blend-mode:multiply}
.frame .sheen b{background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent)}
.frame .beamt{background:linear-gradient(100deg,transparent 28%,rgba(255,255,255,.96) 50%,transparent 72%)}
.frame .sweep{background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.7) 50%,transparent 65%)}
.frame .hudn{color:rgba(19,38,63,.7)}
.frame .huds>i{background:rgba(19,38,63,.12)}
.frame .huds>i b{background:#2F6FB3}
.frame .huds>i.done b{background:#A3864A}
.frame .wipe .w3{background:linear-gradient(90deg,#e4e9f0,#f4f6f9 50%,#e4e9f0)}
.frame .wipe .w2{background:linear-gradient(90deg,#2F6FB3,#4d8ac9 50%,#2F6FB3)}
.frame .wipe .w1{background:#fff;box-shadow:0 0 44px 10px rgba(255,255,255,.9)}
.frame .flash{background:radial-gradient(74% 52% at 50% 42%,rgba(255,255,255,.96),rgba(255,255,255,.45) 58%,rgba(255,255,255,0) 86%)}
.frame .tex:after{background:linear-gradient(180deg,rgba(242,245,249,.55) 0,rgba(242,245,249,.25) 30%,rgba(242,245,249,.3) 70%,rgba(233,237,243,.7) 100%)}
.frame .texlight{mix-blend-mode:normal;background:linear-gradient(112deg,transparent 36%,rgba(255,255,255,.45) 50%,transparent 64%) no-repeat;background-size:260% 100%}
.frame .cshad b{background:#2a3446}
.frame .cshad{opacity:.5}
.frame .fwrap .fbox{background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(246,248,252,.8));border-color:rgba(47,111,179,.35);box-shadow:0 18px 40px rgba(40,60,95,.18),inset 0 1px 0 #fff}
.frame .fwrap .fn{color:#13263F}
.frame .fwrap .fn small{color:rgba(19,38,63,.8)}
.frame .fwrap .fd .g{background:linear-gradient(180deg,#C2A566 0%,#A3864A 55%,#7A6230 100%);-webkit-background-clip:text;background-clip:text}
.frame .fwrap .fdiv{background:rgba(47,111,179,.3)}
.frame .fwrap .fy{color:rgba(19,38,63,.65)}
.frame .fwrap .fstem{background:linear-gradient(180deg,rgba(47,111,179,.7),rgba(47,111,179,0))}
.frame .fwrap.b .fbox{border-color:rgba(calc(47 + 116*var(--g)),calc(111 + 23*var(--g)),calc(179 - 105*var(--g)),.6);box-shadow:0 20px 46px rgba(40,60,95,.2),0 0 calc(30px*var(--g)) rgba(163,134,74,calc(.3*var(--g))),inset 0 1px 0 #fff}
.frame .swrap .sbox{color:#13263F;background:linear-gradient(180deg,rgba(255,255,255,.94),rgba(246,248,252,.82));border-color:rgba(47,111,179,calc(.22 + .5*var(--on)));box-shadow:0 14px 34px rgba(40,60,95,.16),0 0 calc(34px*var(--on)) rgba(47,111,179,calc(.25*var(--on))),inset 0 1px 0 #fff}
.frame .swrap .sic{color:#2F6FB3;background:rgba(47,111,179,calc(.08 + .14*var(--on)))}
.frame .swrap .sstem{background:linear-gradient(180deg,rgba(47,111,179,.7),rgba(47,111,179,.08))}
.frame .swrap.g .sbox{border-color:rgba(163,134,74,calc(.3 + .5*var(--on)));box-shadow:0 14px 34px rgba(40,60,95,.16),0 0 calc(34px*var(--on)) rgba(163,134,74,calc(.3*var(--on))),inset 0 1px 0 #fff}
.frame .swrap.g .sic{color:#8C7039;background:rgba(163,134,74,calc(.1 + .16*var(--on)))}
.frame .itn b{background:linear-gradient(180deg,#C2A566 0%,#A3864A 55%,#7A6230 100%);-webkit-background-clip:text;background-clip:text}
.frame .itof{color:rgba(19,38,63,.6)}
.frame .appui .ac{border-color:rgba(47,111,179,.6);filter:none}
.frame .appui .apill,.frame .appui .atab{background:rgba(255,255,255,.8);border-color:rgba(47,111,179,.25);color:#13263F}
.frame .appui .apill em{color:rgba(19,38,63,.55)}
.frame .appui .apill b{background:#A3864A;box-shadow:none}
.frame .ph3s{background:radial-gradient(120% 70% at 50% 0%,#ffffff,#e9eef5 72%),#eef2f7}
.frame .ph3s .phi2{background:#0b0e14}
```

### `clean_rt.js`
```
/* versão clara: troca de cores por papel nas cores escritas no HTML do motor e nas cores animadas pelo GSAP */
(function(){
  const NAVY=[19,38,63], BLUE=[47,111,179], GOLD=[140,112,57], GOLDB=[163,134,74];
  function parse(c){ c=c.trim(); let m;
    if(m=c.match(/^#([0-9a-f]{3})$/i)) return [...m[1]].map(h=>parseInt(h+h,16)).concat(1);
    if(m=c.match(/^#([0-9a-f]{6})$/i)) return [0,2,4].map(i=>parseInt(m[1].substr(i,2),16)).concat(1);
    if(m=c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i)) return [+m[1],+m[2],+m[3],m[4]==null?1:+m[4]];
    return null; }
  const lum=p=>(.2126*p[0]+.7152*p[1]+.0722*p[2])/255, warm=p=>p[0]-p[2]>25;
  const out=(p,a)=>`rgba(${p[0]},${p[1]},${p[2]},${(+a).toFixed(3)})`;
  function ink(c){ const p=parse(c); if(!p) return c; if(lum(p)<.5) return c; return out(warm(p)?GOLD:NAVY,p[3]); }
  function line(c){ const p=parse(c); if(!p) return c; if(lum(p)<.5) return c; return out(warm(p)?GOLDB:BLUE,Math.min(1,p[3]*.85)); }
  function paper(c){ const p=parse(c); if(!p) return c; const L=lum(p); if(L<.3) return out([250,251,253],Math.max(p[3],.85)); return c; }
  const TOK=/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|rgba?\([^)]*\)/gi;
  function mapVal(prop,v){ if(typeof v!=='string') return v; prop=prop.toLowerCase();
    if(prop==='color'||prop==='fill'||prop==='stroke'||prop==='-webkit-text-fill-color') return v.replace(TOK,ink);
    if(prop==='bordercolor'||prop==='border-color'||prop==='border'||/^border-(top|left|right|bottom)$/.test(prop)) return v.replace(TOK,line);
    if(prop==='background'||prop==='backgroundcolor'||prop==='background-color'||prop==='backgroundimage'||prop==='background-image'){ if(/text/.test(v)) return v; return v.replace(TOK,paper); }
    return v; }
  window.GXMAPCOLOR=mapVal;
  function fixVars(o){ if(!o||typeof o!=='object') return o; const r=Array.isArray(o)?o:Object.assign({},o);
    for(const k in r){ if(typeof r[k]==='string') r[k]=mapVal(k,r[k]); } return r; }
  const P=gsap.core.Timeline.prototype; const _to=P.to, _from=P.from, _ft=P.fromTo, _set=P.set;
  P.to=function(t,v,p){ return _to.call(this,t,fixVars(v),p); };
  P.from=function(t,v,p){ return _from.call(this,t,fixVars(v),p); };
  P.set=function(t,v,p){ return _set.call(this,t,fixVars(v),p); };
  P.fromTo=function(t,a,b,p){ return _ft.call(this,t,fixVars(a),fixVars(b),p); };
  /* HTML já montado: estilo em linha e atributos de SVG */
  window.GXCLEANDOM=function(root){
    root.querySelectorAll('[style]').forEach(el=>{ const st=el.getAttribute('style'); if(!st||!/#|rgb/.test(st)) return;
      const nv=st.replace(/([a-z-]+)\s*:\s*([^;]+)/gi,(m,k,v)=>k+':'+mapVal(k,v)); if(nv!==st) el.setAttribute('style',nv); });
    root.querySelectorAll('[fill],[stroke],stop[stop-color]').forEach(el=>{ ['fill','stroke'].forEach(a=>{ const v=el.getAttribute(a); if(v&&/#|rgb/.test(v)) el.setAttribute(a,mapVal(a,v)); });
      const sc=el.getAttribute('stop-color'); if(sc) el.setAttribute('stop-color',mapVal('color',sc)); });
  };
})();
```

### `plates.py`
```
from PIL import Image
import numpy as np
def remap(src,dst,hz=None):
    im=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)/255
    H,W,_=im.shape
    L=(0.2126*im[...,0]+0.7152*im[...,1]+0.0722*im[...,2])
    y=np.linspace(0,1,H)[:,None,None]
    top=np.array([242,245,249])/255; mid=np.array([218,225,235])/255; fl=np.array([200,208,221])/255; flb=np.array([222,227,236])/255
    if hz is None: base=top*(1-y)+mid*y
    else:
        base=np.where(y<hz, top*(1-y/hz)+mid*(y/hz), fl*(1-(y-hz)/(1-hz))+flb*((y-hz)/(1-hz)))
    p5,p99=np.percentile(L,5),np.percentile(L,99.7)
    w=np.clip((L-p5)/(p99-p5+1e-6),0,1)[...,None]
    out=base*(0.92+0.08*w)+(1-base*(0.92+0.08*w))*(w**1.25)*0.95
    Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8)).save(dst,quality=93)
remap('plates/studio.jpg','plates_clean/studio.jpg',hz=0.715)
remap('plates/studio_wall.jpg','plates_clean/studio_wall.jpg')
```
