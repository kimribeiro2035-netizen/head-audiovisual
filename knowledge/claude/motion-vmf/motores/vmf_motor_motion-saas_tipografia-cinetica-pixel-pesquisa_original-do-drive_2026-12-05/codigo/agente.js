// PACOTE "DESIGN AGENTE" do motor SaaS. Engenharia reversa da promo de um app de design com IA (Pinterest, 27/11/2026, 80 s, ~118 BPM):
// preto com fitas de cromo nos cantos; frases curtas que entram palavra por palavra com uma palavra em degradê; palavra gigante com
// desfoque de movimento; ícone ou avatares dentro da frase; palavra que troca com rastro de luz; barra de ferramentas com clique;
// o app inclinado em 3D com cursores do time (pílula com nome); caixa de prompt; resultado se montando em pixels; comentário com
// aprovação; nós de resultados ligados em 3D; frase final digitada; logo com as letras se juntando.
// Tudo função pura de t (tempo local da cena). Recebe os utilitários do motor.js.
export function blocosAgente(K) {
  const { W, H, U, VERT, M, ev, h, tf, seg, lerp, clamp, expoOut, backOut, inOut, hash, ser, limpo, cursorEl, poseCursor } = K;
  const CLARO = M.tintaClara || '#F2F3F0', CINZA = 'rgba(242,243,240,.55)', COR = M.cor, COR2 = M.corDegrade || '#F4FBD8';
  const FONTE = M.fonteFrase || 'GSans', ITENS = K.itens || [];
  const grad = `background:linear-gradient(92deg,${COR} 0%,${COR2} 55%,${COR} 100%);-webkit-background-clip:text;background-clip:text;color:transparent`;
  const metal = 'background:linear-gradient(180deg,#ffffff 0%,#d9dcd6 45%,#8e928b 100%);-webkit-background-clip:text;background-clip:text;color:transparent';
  const cena = () => h(`<div class="cena"></div>`);
  const avatar = (img, sz, borda = '#0b0c0e') => `<img src="${img}" style="width:${sz}px;height:${sz}px;border-radius:${sz * 0.3}px;box-shadow:0 0 0 ${Math.max(2, sz * 0.06)}px ${borda};background:#fff;object-fit:cover">`;
  // cursor do time: seta cheia na cor + pílula com o nome (como Sarah/Robert)
  const cursorNome = (cor, nome, img) => h(`<div class="abs" style="left:0;top:0;transform-origin:0 0">
    <svg width="${34 * U}" height="${34 * U}" viewBox="0 0 24 24" style="filter:drop-shadow(0 4px 10px rgba(0,0,0,.45))"><path d="M3 2 L21 9.5 L12.6 12.6 L9.5 21 Z" fill="${cor}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>
    <div style="position:absolute;left:${28 * U}px;top:${26 * U}px;display:flex;align-items:center;gap:${8 * U}px;padding:${6 * U}px ${18 * U}px ${6 * U}px ${img ? 6 * U : 18 * U}px;border-radius:999px;background:${cor};color:#fff;font:600 ${24 * U}px ${FONTE};white-space:nowrap;box-shadow:0 8px 24px ${cor}66">${img ? `<img src="${img}" style="width:${32 * U}px;height:${32 * U}px;border-radius:50%;background:#fff">` : ''}${nome}</div></div>`);
  const posePonto = (el, kf, lt) => {   // trilha [{t,x,y}] sem arco, para cursores dentro do app
    let a = kf[0], b = kf[0]; for (let i = 0; i < kf.length; i++) if (kf[i].t <= lt) { a = kf[i]; b = kf[Math.min(i + 1, kf.length - 1)]; }
    const k = a === b ? 0 : inOut(seg(lt, a.t, b.t)); const x = lerp(a.x, b.x, k), y = lerp(a.y, b.y, k);
    el.style.transform = `translate(${x}px,${y}px)`; el.style.opacity = seg(lt, kf[0].t - 0.2, kf[0].t); return [x, y];
  };

  // ---------- texto: [palavra] = degradê da marca, *palavra* = serifa, {gatos} = avatares, {img:caminho} = ícone, | = quebra de linha ----------
  function tokens(txt) {
    const out = []; const re = /\[([^\]]+)\]([.,!?:;]*)|\{gatos\}|\{img:([^}]+)\}|(\*[^*]+\*)|([^\s|[{*]+)|(\|)/g; let m;
    while ((m = re.exec(txt))) {
      if (m[1]) out.push({ tipo: 'dest', txt: m[1], pont: m[2] || '' }); else if (m[0] === '{gatos}') out.push({ tipo: 'gatos' }); else if (m[3]) out.push({ tipo: 'img', src: m[3] });
      else if (m[4]) out.push({ tipo: 'ser', txt: m[4] }); else if (m[5]) out.push({ tipo: 'pal', txt: m[5] }); else if (m[6]) out.push({ tipo: 'br' });
    }
    return out;
  }
  function htmlTok(t, tam) {
    if (t.tipo === 'dest') return `<span style="${grad};padding:0 .04em">${t.txt}</span>${t.pont || ''}`;
    if (t.tipo === 'ser') return ser(t.txt);
    if (t.tipo === 'gatos') { const g = (K.gatos || ITENS.map((i) => i.imagem)).slice(0, 3); return `<span style="display:inline-flex;vertical-align:-0.18em">${g.map((s, i) => `<span style="margin-left:${i ? -tam * 0.2 : 0}px">${avatar(s, tam * 0.95)}</span>`).join('')}</span>`; }
    if (t.tipo === 'img') return `<img src="${t.src}" style="height:${tam * 1.05}px;vertical-align:-0.22em;filter:drop-shadow(0 0 ${14 * U}px ${COR}66)">`;
    return t.txt;
  }

  const B = {};
  // frase: modos 'palavras' (padrão), 'grande' (palavra gigante com desfoque de movimento), 'digitar' (com cursor de texto), 'troca' (linha fixa + palavra que troca com rastro de luz)
  B.frase = (c) => {
    const el = cena(), modo = c.modo || 'palavras', tam = (c.tamanho || (modo === 'grande' ? 250 : 92)) * U, peso = c.peso || (modo === 'grande' ? 600 : 500);
    const estilo = `font:${peso} ${tam}px ${c.fonte || FONTE};letter-spacing:-0.025em;line-height:1.12;color:${c.cor || CLARO};text-align:center`;
    const caixa = h(`<div class="abs" style="left:${W * 0.06}px;width:${W * 0.88}px;top:0;${estilo}"></div>`); el.appendChild(caixa);
    const yC = (c.y ?? 0.5) * H, sai = (lt) => seg(lt, c.dur - 0.22, c.dur);
    if (modo === 'grande') {
      const txt = c.texto, copias = [0, 1, 2, 3, 4].map((i) => { const d = h(`<div class="abs" style="left:0;width:100%;top:0;white-space:nowrap;${metal}">${txt}</div>`); caixa.appendChild(d); return d; });
      ev(c.ini - 0.03, 'whoosh', 1); ev(c.ini + 0.22, 'impacto', 0.7);
      const xAt = (t) => (1 - expoOut(seg(t, 0, 0.5))) * W * 0.55 * (c.lado || 1);
      return { el, update(lt) {
        const v = Math.abs(xAt(lt - 1 / 60) - xAt(lt)) * 60, x = xAt(lt), hh = copias[0].offsetHeight;
        copias.forEach((d, i) => tf(d, { x: x + i * Math.min(90, v * 0.03) * U * (c.lado || 1), o: i ? Math.min(0.4, v / 3000) / i : 1, blur: i ? 6 : Math.min(18, v / 250) }));
        tf(caixa, { y: yC - hh / 2, s: 1 + 0.06 * seg(lt, 0.3, c.dur), o: 1 - sai(lt), blur: sai(lt) * 20 });
      } };
    }
    if (modo === 'troca') {
      const fixo = h(`<div>${tokens(c.texto).map((t) => htmlTok(t, tam)).join(' ')}</div>`), lin2 = h(`<div style="position:relative;height:${tam * 1.25}px"></div>`); caixa.append(fixo, lin2);
      const trocas = c.trocas || [], dT = (c.dur - 0.5) / trocas.length;
      const ws = trocas.map((w) => { const d = h(`<div class="abs" style="left:0;right:0;top:0"><div class="r abs" style="left:20%;right:20%;top:55%;height:${tam * 0.42}px;border-radius:50%;background:radial-gradient(ellipse at center,${COR}cc,${COR}00 70%);filter:blur(${10 * U}px)"></div><span style="position:relative;${grad};font-weight:600">${w}</span></div>`); lin2.appendChild(d); return d; });
      trocas.forEach((_, i) => { ev(c.ini + 0.5 + i * dT, 'whoosh', 0.55); ev(c.ini + 0.55 + i * dT, 'pop', 0.5); });
      return { el, update(lt) {
        tf(fixo, { y: (1 - expoOut(seg(lt, 0, 0.35))) * 30 * U, o: seg(lt, 0, 0.25), blur: (1 - seg(lt, 0, 0.3)) * 10 });
        ws.forEach((d, i) => { const t0 = 0.5 + i * dT, e = expoOut(seg(lt, t0, t0 + 0.35)), fora = i < ws.length - 1 ? seg(lt, t0 + dT - 0.12, t0 + dT) : 0;
          tf(d, { x: (1 - e) * 160 * U - fora * 160 * U, o: (lt >= t0 ? e : 0) * (1 - fora), blur: (1 - e) * 16 + fora * 16 });
          const r = d.querySelector('.r'); tf(r, { sx: 0.3 + 1.6 * (1 - e) + 0.7 * e, x: (1 - e) * -120 * U, o: 0.25 + 0.75 * (1 - e) * (lt >= t0) }); });
        tf(caixa, { y: yC - caixa.offsetHeight / 2, s: 1 + 0.03 * seg(lt, 0, c.dur), o: 1 - sai(lt) });
      } };
    }
    if (modo === 'digitar') {
      const ts = tokens(c.texto), letras = []; let html = '';
      ts.forEach((t, k) => { if (t.tipo === 'br') { html += '<br>'; return; }
        const s = (t.txt ?? '') + (t.pont || ''); const est = t.tipo === 'dest' ? grad : '';
        html += [...s].map((ch) => { letras.push(ch); return `<span class="l" style="${est};display:none">${ch}</span>`; }).join('') + (k < ts.length - 1 ? '<span class="l" style="display:none"> </span>' : ''); if (k < ts.length - 1) letras.push(' '); });
      caixa.innerHTML = `<span>${html}</span><span class="caret" style="display:inline-block;width:${Math.max(3, tam * 0.06)}px;height:${tam * 0.95}px;margin-left:${tam * 0.05}px;vertical-align:-0.12em;background:${COR};box-shadow:0 0 ${12 * U}px ${COR}"></span>`;
      const t0 = 0.15, dt = c.porLetra ?? Math.min(0.06, (c.dur * 0.6) / letras.length); letras.forEach((ch, j) => { if (ch !== ' ') ev(c.ini + t0 + j * dt, 'tecla', 0.6); });
      const spans = [...caixa.querySelectorAll('.l')], car = caixa.querySelector('.caret');
      return { el, update(lt) { const n = clamp(Math.floor((lt - t0) / dt) + 1, 0, spans.length); spans.forEach((s, j) => (s.style.display = j < n ? 'inline' : 'none'));
        car.style.opacity = n < spans.length || Math.floor(lt * 2.2) % 2 === 0 ? 1 : 0;
        tf(caixa, { y: yC - caixa.offsetHeight / 2, s: 1 + 0.04 * seg(lt, 0, c.dur), o: 1 - sai(lt) }); } };
    }
    // palavras: cada palavra chega desfocada e sobe um pouco, em cascata
    const ts = tokens(c.texto); caixa.innerHTML = ts.map((t) => (t.tipo === 'br' ? '<br>' : `<span class="w" style="display:inline-block;margin:0 ${tam * 0.12}px">${htmlTok(t, tam)}</span>`)).join('');
    const ws = [...caixa.querySelectorAll('.w')], passo = c.passo ?? Math.min(0.16, (c.dur * 0.5) / ws.length);
    ws.forEach((_, i) => ev(c.ini + 0.05 + i * passo, i === 0 ? 'whoosh' : 'pop', i === 0 ? 0.5 : 0.35));
    return { el, update(lt) {
      ws.forEach((w, i) => { const e = expoOut(seg(lt, 0.05 + i * passo, 0.5 + i * passo)); tf(w, { y: (1 - e) * 26 * U, x: (1 - e) * 30 * U, o: seg(lt, 0.05 + i * passo, 0.25 + i * passo), blur: (1 - e) * 14 }); });
      tf(caixa, { y: yC - caixa.offsetHeight / 2, s: 1 + 0.035 * seg(lt, 0, c.dur), o: 1 - sai(lt), blur: sai(lt) * 12 });
    } };
  };

  // marca: ícone entra com brilho e as letras do nome caem espalhadas e se juntam; frase e botão embaixo
  B.marca = (c) => {
    const el = cena(), tam = (c.tamanho || 190) * U, nome = c.nome || M.nome;
    const caixa = h(`<div class="abs" style="left:0;width:${W}px;top:0;text-align:center"></div>`); el.appendChild(caixa);
    const linha = h(`<div style="display:inline-flex;align-items:center;gap:${tam * 0.22}px"><div class="m">${M.marcaImg ? `<img src="${M.marcaImg}" style="width:${tam * 0.95}px;height:${tam * 0.95}px;border-radius:${tam * 0.22}px;display:block">` : ''}</div>
      <div class="n" style="font:${M.pesoLogo || 600} ${tam}px ${M.fonteLogo || FONTE};letter-spacing:-0.03em;color:${CLARO};white-space:nowrap">${[...nome].map((ch) => `<span style="display:inline-block">${ch}</span>`).join('')}</div></div>`); caixa.appendChild(linha);
    const tag = c.tagline ? h(`<div style="margin-top:${tam * 0.3}px;font:500 ${54 * U}px ${FONTE};color:${CINZA};letter-spacing:-0.01em">${tokens(c.tagline).map((t) => htmlTok(t, 54 * U)).join(' ')}</div>`) : null; if (tag) caixa.appendChild(tag);
    const cta = c.cta ? h(`<div style="margin-top:${44 * U}px"><span style="display:inline-flex;align-items:center;gap:${12 * U}px;padding:${22 * U}px ${44 * U}px;border-radius:999px;background:${M.botaoCor || COR};color:${M.botaoTexto || '#0E0E10'};font:600 ${40 * U}px ${FONTE};box-shadow:0 0 ${50 * U}px ${COR}55">${c.cta}<span style="font-size:.9em">→</span></span></div>`) : null; if (cta) caixa.appendChild(cta);
    const letras = [...linha.querySelectorAll('.n span')], tL = c.letrasEm ?? 0.35, tT = c.tagEm ?? 1.3, tC = c.ctaEm ?? 1.9;
    ev(c.ini, 'impacto', 1); letras.forEach((_, i) => ev(c.ini + tL + i * 0.08, 'pop', 0.45)); if (tag) ev(c.ini + tT, 'whoosh', 0.4); if (cta) { ev(c.ini + tC, 'pop', 1); ev(c.ini + tC + 0.05, 'clique', 0.6); }
    return { el, update(lt) {
      const m = linha.querySelector('.m'), e = seg(lt, 0, 0.45);
      tf(m, { s: backOut(e, 1.6), rz: -20 * (1 - expoOut(e)), o: seg(lt, 0, 0.12) }); m.style.filter = `drop-shadow(0 0 ${lerp(70, 26, expoOut(e)) * U}px ${COR}${expoOut(e) < 0.98 ? 'aa' : '66'})`;
      letras.forEach((s, i) => { const k = expoOut(seg(lt, tL + i * 0.08, tL + i * 0.08 + 0.5)), dx = (hash(i * 3.1) - 0.3) * 260 * U, dy = (hash(i * 5.3) - 0.5) * 300 * U;
        tf(s, { x: dx * (1 - k), y: dy * (1 - k), rz: (hash(i) - 0.5) * 50 * (1 - k), o: seg(lt, tL + i * 0.08, tL + i * 0.08 + 0.12), blur: (1 - k) * 10 }); });
      if (tag) tf(tag, { y: (1 - expoOut(seg(lt, tT, tT + 0.5))) * 24 * U, o: seg(lt, tT, tT + 0.3) });
      if (cta) tf(cta, { s: backOut(seg(lt, tC, tC + 0.4), 2), o: seg(lt, tC, tC + 0.1) });
      tf(caixa, { y: (c.y ?? 0.5) * H - caixa.offsetHeight / 2, s: 1 + 0.03 * seg(lt, 0, c.dur) });
    } };
  };

  // ferramentas: barra escura de botões; o cursor vai até um, clica, ele acende com anel da marca; a câmera chega perto
  B.ferramentas = (c) => {
    const el = cena(), ics = c.icones || ['➤', '◆', '▣', '●', 'T'], bs = 112 * U, gap = 18 * U, n = ics.length, alvo = c.alvo ?? 2;
    const bar = h(`<div class="abs" style="left:0;top:0;display:flex;gap:${gap}px;padding:${18 * U}px;border-radius:${40 * U}px;background:#121316;box-shadow:0 0 0 ${1.5 * U}px #23252a,0 30px 80px rgba(0,0,0,.6)">${ics.map((ic) => `<div class="b" style="width:${bs}px;height:${bs}px;border-radius:${28 * U}px;background:#1c1e22;display:flex;align-items:center;justify-content:center;color:#9a9d97;font:600 ${44 * U}px ${FONTE};position:relative">${/\.(png|svg|jpg|webp)$/.test(ic) ? `<img src="${ic}" style="width:${bs * 0.72}px;height:${bs * 0.72}px;border-radius:${18 * U}px;filter:grayscale(.85) brightness(.75)">` : ic}</div>`).join('')}</div>`); el.appendChild(bar);
    const cur = cursorEl('#ffffff', '#0b0b0f'); el.appendChild(cur); const tC = c.clique ?? c.dur * 0.45; ev(c.ini + tC, 'clique', 1); ev(c.ini + tC + 0.04, 'pop', 0.8); ev(c.ini, 'whoosh', 0.5);
    const bw = n * bs + (n - 1) * gap + 36 * U;
    return { el, update(lt) {
      const zoom = 1 + (c.zoom ?? 0.55) * inOut(seg(lt, tC + 0.1, c.dur)), e = expoOut(seg(lt, 0, 0.45));
      const ox = (alvo - (n - 1) / 2) * (bs + gap) * inOut(seg(lt, tC + 0.1, c.dur)) * zoom;
      tf(bar, { x: W / 2 - (bw / 2) * zoom - ox, y: H / 2 - ((bs + 36 * U) / 2) * zoom + (1 - e) * 60 * U, s: (0.9 + 0.1 * e) * zoom, o: e });
      bar.style.transformOrigin = '0 0';
      const b = bar.querySelectorAll('.b')[alvo], on = lt >= tC, k = seg(lt, tC, tC + 0.25);
      b.style.background = on ? '#2a2d31' : '#1c1e22'; b.style.color = on ? '#fff' : '#9a9d97';
      b.style.boxShadow = on ? `0 0 0 ${3 * U}px ${COR}, 0 0 ${40 * U * (1 + (1 - k))}px ${COR}aa` : 'none'; b.style.transform = `scale(${on ? 1 + 0.12 * Math.sin(Math.PI * k) : 1})`;
      const img = b.querySelector('img'); if (img) img.style.filter = on ? 'none' : 'grayscale(.85) brightness(.75)';
      const r = b.getBoundingClientRect();
      poseCursor(cur, [{ t: 0.15, x: W * 0.7, y: H * 0.62 }, { t: tC, x: r.left + r.width * 0.55, y: r.top + r.height * 0.6, clique: true }, { t: c.dur, x: r.left + r.width * 0.75, y: r.top + r.height * 0.95 }], lt);
    } };
  };

  // app: o painel do produto (escuro) inclinado em 3D; cursores do time com nome passeiam, um arrasta um card de coluna; câmera voa por cima
  B.app = (c) => {
    const el = cena(), aw = 1500 * U, ah = 840 * U, cols = c.colunas || ['Pesquisa', 'Criando', 'Revisão', 'Pronto'], cards = c.cards || [];
    const agentes = c.agentes || ITENS.slice(0, 7);
    const app = h(`<div class="abs" style="left:0;top:0;width:${aw}px;height:${ah}px;border-radius:${28 * U}px;background:#0f1012;box-shadow:0 0 0 ${2 * U}px #22242a,0 60px 160px rgba(0,0,0,.7);overflow:hidden;font-family:${FONTE};color:${CLARO};transform-origin:50% 50%"></div>`); el.appendChild(app);
    app.innerHTML = `<div style="height:${78 * U}px;display:flex;align-items:center;justify-content:space-between;padding:0 ${28 * U}px;border-bottom:1px solid #1f2125">
        <div style="display:flex;align-items:center;gap:${14 * U}px;font:600 ${28 * U}px ${FONTE}">${M.marcaImg ? `<img src="${M.marcaImg}" style="width:${40 * U}px;height:${40 * U}px;border-radius:${10 * U}px">` : ''}${M.nome}<span style="color:#6b6e68;font-weight:500;margin-left:${10 * U}px">/ ${c.projeto || 'Campanha de dezembro'}</span></div>
        <div style="display:flex;align-items:center;gap:${16 * U}px"><span style="display:inline-flex">${agentes.slice(0, 4).map((a, i) => `<span style="margin-left:${i ? -10 * U : 0}px">${avatar(a.imagem, 40 * U, '#0f1012')}</span>`).join('')}</span><span style="padding:${10 * U}px ${22 * U}px;border-radius:999px;background:${COR};color:#0E0E10;font:600 ${22 * U}px ${FONTE}">Compartilhar</span></div></div>
      <div style="display:flex;height:${ah - 78 * U}px">
        <div style="width:${250 * U}px;border-right:1px solid #1f2125;padding:${22 * U}px ${18 * U}px">${['Agentes'].map((t) => `<div style="font:600 ${18 * U}px ${FONTE};color:#6b6e68;letter-spacing:.06em;margin-bottom:${16 * U}px">${t.toUpperCase()}</div>`).join('')}
          ${agentes.map((a, i) => `<div style="display:flex;align-items:center;gap:${12 * U}px;padding:${10 * U}px;border-radius:${14 * U}px;margin-bottom:${6 * U}px;${i === 0 ? 'background:#1b1d21' : ''}">${avatar(a.imagem, 40 * U, '#0f1012')}<div style="flex:1"><div style="font:600 ${21 * U}px ${FONTE}">${a.titulo}</div><div style="font:500 ${16 * U}px ${FONTE};color:#6b6e68">${a.funcao || ''}</div></div><span style="width:${10 * U}px;height:${10 * U}px;border-radius:50%;background:${a.cor || COR}"></span></div>`).join('')}</div>
        <div class="quadro" style="flex:1;position:relative;background-image:radial-gradient(#ffffff14 1.2px,transparent 1.2px);background-size:${26 * U}px ${26 * U}px"></div></div>`;
    const quadro = app.querySelector('.quadro'), qw = aw - 250 * U, cw = (qw - 50 * U) / cols.length;
    cols.forEach((t, i) => quadro.appendChild(h(`<div class="abs" style="left:${25 * U + i * cw}px;top:${22 * U}px;width:${cw - 18 * U}px;font:600 ${22 * U}px ${FONTE};color:#9a9d97;display:flex;justify-content:space-between">${t}<span style="color:#5b5e58">${cards.filter((k) => k.col === i).length}</span></div>`)));
    const cardEl = (k) => h(`<div class="abs" style="width:${cw - 18 * U}px;padding:${18 * U}px;border-radius:${18 * U}px;background:#17191c;box-shadow:0 0 0 1px #24262b;font-family:${FONTE}">
      ${k.imagem2 ? `<div style="height:${110 * U}px;border-radius:${12 * U}px;margin-bottom:${14 * U}px;background:linear-gradient(135deg,${k.cor || COR}55,#17191c);display:flex;align-items:center;justify-content:center"><img src="${k.imagem2}" style="height:${80 * U}px"></div>` : ''}
      <div style="font:600 ${22 * U}px ${FONTE};color:${CLARO};line-height:1.2">${k.titulo}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:${14 * U}px">${k.imagem ? avatar(k.imagem, 34 * U, '#17191c') : '<span></span>'}<span style="padding:${5 * U}px ${12 * U}px;border-radius:999px;background:${k.cor || COR}22;color:${k.cor || COR};font:600 ${16 * U}px ${FONTE}">${k.tag || ''}</span></div></div>`);
    const alturas = cols.map(() => 74 * U), els = cards.map((k) => { const d = cardEl(k); quadro.appendChild(d); d.style.left = 25 * U + k.col * cw + 'px'; d.style.top = alturas[k.col] + 'px'; alturas[k.col] += (k.imagem2 ? 250 : 130) * U; return d; });
    // arrasto: card c.arrasto.card vai para a coluna c.arrasto.col, levado pelo cursor c.arrasto.cursor
    const arr = c.arrasto; let arrDe = null, arrPara = null;
    if (arr) { const d = els[arr.card]; arrDe = [parseFloat(d.style.left), parseFloat(d.style.top)]; arrPara = [25 * U + arr.col * cw, alturas[arr.col]]; ev(c.ini + arr.t0, 'clique', 0.8); ev(c.ini + arr.t1, 'pop', 0.8); }
    const curs = (c.cursores || []).map((k) => { const d = cursorNome(k.cor, k.nome, k.imagem); d.style.zIndex = 20; quadro.appendChild(d); return d; });
    els.forEach((_, i) => { if (i % 2 === 0) ev(c.ini + 0.15 + i * 0.06, 'ponto', 0.3); }); ev(c.ini, 'whoosh', 0.9);
    const cam = c.camera || [{ t: 0, x: 0.1, y: 0.1, s: 0.75, rx: 42, ry: 0, rz: -24 }, { t: c.dur, x: -0.1, y: -0.05, s: 1.0, rx: 30, ry: 0, rz: -14 }];
    return { el, update(lt) {
      els.forEach((d, i) => { const e = expoOut(seg(lt, 0.1 + i * 0.06, 0.5 + i * 0.06)); d.style.opacity = e; d.style.transform = `translateY(${(1 - e) * 30 * U}px)`; });
      if (arr) { const d = els[arr.card], k = inOut(seg(lt, arr.t0, arr.t1)), lev = Math.sin(Math.PI * k);
        d.style.left = lerp(arrDe[0], arrPara[0], k) + 'px'; d.style.top = lerp(arrDe[1], arrPara[1], k) + 'px'; d.style.transform = `rotate(${3 * lev}deg) scale(${1 + 0.06 * lev})`; d.style.boxShadow = `0 0 0 ${lt > arr.t0 ? 2 * U : 1}px ${lt > arr.t0 && lt < arr.t1 + 0.4 ? COR : '#24262b'}, 0 ${30 * lev * U}px ${60 * U}px rgba(0,0,0,.5)`; d.style.zIndex = 5; }
      (c.cursores || []).forEach((k, i) => { let kf = k.rota.map(([x, y, t]) => ({ t, x: x * qw, y: y * (ah - 78 * U) }));
        if (arr && arr.cursor === i) { const d = els[arr.card]; kf = [kf[0], { t: arr.t0, x: arrDe[0] + cw * 0.6, y: arrDe[1] + 40 * U }, { t: arr.t1, x: arrPara[0] + cw * 0.6, y: arrPara[1] + 40 * U }, ...kf.slice(1)].sort((a, b) => a.t - b.t); }
        posePonto(curs[i], kf, lt); });
      let a = cam[0], b = cam[0]; for (let i = 0; i < cam.length; i++) if (cam[i].t <= lt) { a = cam[i]; b = cam[Math.min(i + 1, cam.length - 1)]; }
      const k = a === b ? 0 : inOut(seg(lt, a.t, b.t)), L = (p) => lerp(a[p] ?? 0, b[p] ?? 0, k), e = expoOut(seg(lt, 0, 0.5));
      tf(app, { x: W / 2 - aw / 2 + L('x') * aw, y: H / 2 - ah / 2 + L('y') * ah + (1 - e) * 200 * U, z: -500 * (1 - e), s: L('s'), rx: L('rx'), ry: L('ry'), rz: L('rz'), o: e });
    } };
  };

  // prompt escuro: digita o pedido, chips embaixo, botão de enviar grande acende e o cursor clica (Generate a 2-bedroom...)
  B.pedido = (c) => {
    const el = cena(), w = W * (VERT ? 0.9 : 0.6), hh = 330 * U, txt = c.texto;
    const caixa = h(`<div class="abs" style="left:${(W - w) / 2}px;top:${H / 2 - hh / 2}px;width:${w}px;height:${hh}px;border-radius:${40 * U}px;background:linear-gradient(180deg,#1a1c1f,#121315);box-shadow:0 0 0 ${1.5 * U}px #2a2c31,0 40px 120px rgba(0,0,0,.65);font-family:${FONTE};color:${CLARO}">
      <div style="padding:${44 * U}px ${46 * U}px 0;font:500 ${44 * U}px ${FONTE};line-height:1.3;letter-spacing:-0.01em;min-height:${150 * U}px"><span class="t"></span><span class="caret" style="display:inline-block;width:${3 * U}px;height:${48 * U}px;vertical-align:-0.18em;margin-left:${3 * U}px;background:${CLARO}"></span></div>
      <div style="position:absolute;left:${36 * U}px;bottom:${34 * U}px;display:flex;gap:${14 * U}px;align-items:center">
        <span style="width:${64 * U}px;height:${64 * U}px;border-radius:${18 * U}px;background:#24262a;display:flex;align-items:center;justify-content:center;font:500 ${38 * U}px ${FONTE};color:${COR}">+</span>
        ${(c.chips || []).map((k) => `<span style="display:inline-flex;align-items:center;gap:${10 * U}px;height:${64 * U}px;padding:0 ${22 * U}px;border-radius:${18 * U}px;background:#24262a;font:500 ${26 * U}px ${FONTE};color:#c9ccc5">${k.imagem ? `<img src="${k.imagem}" style="width:${34 * U}px;height:${34 * U}px;border-radius:50%">` : `<span style="width:${16 * U}px;height:${16 * U}px;border-radius:${4 * U}px;background:${COR}"></span>`}${k.texto || k}</span>`).join('')}</div>
      <div class="env abs" style="right:${32 * U}px;bottom:${28 * U}px;width:${84 * U}px;height:${84 * U}px;border-radius:${24 * U}px;background:${COR};color:#0E0E10;display:flex;align-items:center;justify-content:center;font:700 ${40 * U}px ${FONTE}">↑</div></div>`); el.appendChild(caixa);
    const cur = cursorEl('#ffffff', '#0b0b0f'); el.appendChild(cur);
    const t0 = 0.3, dt = Math.min(0.05, (c.dur * 0.5) / txt.length), tC = Math.max(t0 + txt.length * dt + 0.25, c.dur * 0.75);
    for (let j = 0; j < txt.length; j++) if (txt[j] !== ' ') ev(c.ini + t0 + j * dt, 'tecla', 0.6); ev(c.ini + tC, 'clique', 1.1); ev(c.ini + tC + 0.06, 'whoosh', 0.7);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.45)), z = 1 + 0.18 * inOut(seg(lt, tC - 0.6, tC));
      const n = clamp(Math.floor((lt - t0) / dt) + 1, 0, txt.length); caixa.querySelector('.t').textContent = txt.slice(0, n);
      caixa.querySelector('.caret').style.opacity = lt < tC && (n < txt.length || Math.floor(lt * 2.2) % 2 === 0) ? 1 : 0;
      const env = caixa.querySelector('.env'), k = seg(lt, tC, tC + 0.3);
      env.style.boxShadow = `0 0 ${(20 + 60 * Math.sin(Math.PI * k)) * U}px ${COR}${lt > tC - 0.6 ? 'cc' : '44'}`; env.style.transform = `scale(${1 - 0.12 * Math.sin(Math.PI * k)})`;
      caixa.style.transformOrigin = '88% 80%'; tf(caixa, { y: (1 - e) * 80 * U, s: (0.94 + 0.06 * e) * z, o: e * (1 - seg(lt, c.dur - 0.2, c.dur)) });
      const r = env.getBoundingClientRect();
      poseCursor(cur, [{ t: 0.4, x: W * 0.75, y: H * 0.72 }, { t: tC, x: r.left + r.width * 0.5, y: r.top + r.height * 0.55, clique: true }, { t: c.dur, x: r.left + r.width * 0.7, y: r.top + r.height * 1.2 }], lt);
    } };
  };

  // gerar: o resultado se monta em pixels da marca (como a planta se formando) e vira os cards prontos
  B.gerar = (c) => {
    const el = cena(), itens = c.itens || ITENS.slice(0, 6), cols = c.colunas || (VERT ? 2 : 3), cw = (VERT ? 430 : 400) * U, ch = cw * 1.18, gap = 34 * U;
    const rows = Math.ceil(itens.length / cols), gw = cols * cw + (cols - 1) * gap, gh = rows * ch + (rows - 1) * gap, x0 = (W - gw) / 2, y0 = (H - gh) / 2;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.style.cssText = 'position:absolute;left:0;top:0'; el.appendChild(cv); const g = cv.getContext('2d');
    const pos = itens.map((_, i) => [x0 + (i % cols) * (cw + gap), y0 + Math.floor(i / cols) * (ch + gap)]);
    const cards = itens.map((it, i) => { const d = h(`<div class="abs" style="left:${pos[i][0]}px;top:${pos[i][1]}px;width:${cw}px;height:${ch}px;border-radius:${26 * U}px;overflow:hidden;background:#141518;box-shadow:0 0 0 ${1.5 * U}px #26282d;font-family:${FONTE}">
      <div style="height:${ch * 0.64}px;background:linear-gradient(140deg,${it.cor || COR}, ${it.cor2 || '#141518'});position:relative"><div style="position:absolute;inset:0;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.45),transparent 55%)"></div>${it.imagem ? `<img src="${it.imagem}" style="position:absolute;left:50%;top:50%;width:${ch * 0.42}px;transform:translate(-50%,-50%);filter:drop-shadow(0 10px 20px rgba(0,0,0,.35))">` : ''}</div>
      <div style="padding:${20 * U}px ${22 * U}px"><div style="font:600 ${30 * U}px ${FONTE};color:${CLARO}">${it.titulo || ''}</div><div style="display:flex;justify-content:space-between;margin-top:${10 * U}px;font:500 ${22 * U}px ${FONTE};color:#7d807a">${it.sub || ''}<span style="color:${COR}">✓ pronto</span></div></div></div>`); el.appendChild(d); return d; });
    const PX = 14 * U, quad = pos.map(([x, y]) => { const q = []; for (let yy = 0; yy < ch; yy += PX) for (let xx = 0; xx < cw; xx += PX) q.push([x + xx, y + yy, hash(xx * 0.13 + yy * 0.71 + x)]); return q; });
    const tM = c.montar ?? Math.min(1.4, c.dur * 0.5); for (let k = 0; k < 10; k++) ev(c.ini + 0.1 + (k / 10) * tM, 'decode', 0.6); itens.forEach((_, i) => ev(c.ini + tM + 0.1 + i * 0.07, 'pop', 0.5));
    return { el, update(lt) {
      g.clearRect(0, 0, W, H);
      quad.forEach((q, i) => { const d0 = 0.1 + i * 0.08, rev = seg(lt, tM + i * 0.07, tM + 0.35 + i * 0.07);
        for (const [x, y, r] of q) { const on = lt > d0 + r * (tM - 0.1); if (!on || r < rev) continue; const fl = hash(r * 99 + Math.floor(lt * 14)); g.globalAlpha = 0.35 + 0.65 * fl; g.fillStyle = fl > 0.85 ? '#ffffff' : COR; g.fillRect(x + 1, y + 1, PX - 2, PX - 2); } });
      g.globalAlpha = 1;
      cards.forEach((d, i) => { const k = seg(lt, tM + i * 0.07, tM + 0.4 + i * 0.07); tf(d, { o: k, s: 0.97 + 0.03 * expoOut(k) }); });
      el.style.perspective = 'none'; tf(cv, { o: 1 - seg(lt, c.dur - 0.2, c.dur) });
      const z = 1 + 0.06 * seg(lt, 0, c.dur); el.style.transform = `scale(${z})`;
    } };
  };

  // comentario: mensagem de um agente chega digitando, com botões; o cursor aprova e vira selo
  B.comentario = (c) => {
    const el = cena(), w = W * (VERT ? 0.86 : 0.5), a = c.autor || ITENS[0] || {};
    const card = h(`<div class="abs" style="left:${(W - w) / 2}px;top:0;width:${w}px;border-radius:${34 * U}px;background:#17181b;box-shadow:0 0 0 ${1.5 * U}px #2a2c31,0 40px 120px rgba(0,0,0,.65);padding:${36 * U}px;font-family:${FONTE};color:${CLARO}">
      <div style="display:flex;align-items:center;gap:${18 * U}px">${a.imagem ? avatar(a.imagem, 76 * U, '#17181b') : ''}<div><div style="font:600 ${34 * U}px ${FONTE}">${a.titulo || ''} <span style="font-weight:500;color:#7d807a;font-size:.8em">${c.quando || 'agora'}</span></div><div style="font:500 ${24 * U}px ${FONTE};color:${a.cor || COR}">${a.funcao || ''}</div></div></div>
      <div style="margin-top:${26 * U}px;font:500 ${38 * U}px ${FONTE};line-height:1.35;min-height:${150 * U}px"><span class="t"></span></div>
      ${c.anexo ? `<div style="display:flex;gap:${12 * U}px;margin-top:${10 * U}px">${c.anexo.map((x) => `<div style="flex:1;height:${130 * U}px;border-radius:${16 * U}px;background:linear-gradient(140deg,${x.cor || COR},${x.cor2 || '#17181b'});display:flex;align-items:center;justify-content:center">${x.imagem ? `<img src="${x.imagem}" style="height:${90 * U}px">` : ''}</div>`).join('')}</div>` : ''}
      <div style="display:flex;gap:${16 * U}px;margin-top:${30 * U}px"><span style="flex:1;text-align:center;padding:${22 * U}px;border-radius:${20 * U}px;background:#25272b;font:600 ${30 * U}px ${FONTE}">${c.botao2 || 'Revisar'}</span><span class="ok" style="flex:1;text-align:center;padding:${22 * U}px;border-radius:${20 * U}px;background:${COR};color:#0E0E10;font:600 ${30 * U}px ${FONTE}">${c.botao || 'Aprovar'}</span></div></div>`); el.appendChild(card);
    const selo = h(`<div class="abs" style="left:0;top:0;padding:${16 * U}px ${30 * U}px;border-radius:999px;background:${COR};color:#0E0E10;font:600 ${32 * U}px ${FONTE};box-shadow:0 0 ${50 * U}px ${COR}88;white-space:nowrap">✓ ${c.selo || 'Aprovado'}</div>`); el.appendChild(selo);
    const cur = cursorEl('#ffffff', '#0b0b0f'); el.appendChild(cur);
    const txt = c.texto, t0 = 0.35, dt = Math.min(0.035, (c.dur * 0.4) / txt.length), tC = c.clique ?? Math.max(t0 + txt.length * dt + 0.35, c.dur * 0.68);
    ev(c.ini + 0.1, 'pop', 0.7); for (let j = 0; j < txt.length; j += 3) ev(c.ini + t0 + j * dt, 'tecla', 0.35); ev(c.ini + tC, 'clique', 1.1); ev(c.ini + tC + 0.08, 'impacto', 0.6);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.45)); card.querySelector('.t').textContent = txt.slice(0, clamp(Math.floor((lt - t0) / dt) + 1, 0, txt.length));
      tf(card, { y: H / 2 - card.offsetHeight / 2 + (1 - e) * 90 * U, s: (0.94 + 0.06 * e) * (1 + 0.04 * seg(lt, 0, c.dur)), o: e });
      const ok = card.querySelector('.ok'), r = ok.getBoundingClientRect(), k = seg(lt, tC, tC + 0.25); ok.style.transform = `scale(${1 - 0.1 * Math.sin(Math.PI * k)})`;
      tf(selo, { x: r.left + r.width / 2 - selo.offsetWidth / 2, y: r.top - 110 * U, s: backOut(seg(lt, tC + 0.05, tC + 0.4), 2.2), o: seg(lt, tC + 0.05, tC + 0.12) });
      poseCursor(cur, [{ t: 0.3, x: W * 0.8, y: H * 0.8 }, { t: tC, x: r.left + r.width * 0.5, y: r.top + r.height * 0.55, clique: true }, { t: c.dur, x: r.left + r.width * 0.7, y: r.top + r.height * 1.6 }], lt);
    } };
  };

  // nos: o centro (marca) liga-se aos resultados por linhas; cards flutuam em 3D e o conjunto gira devagar (Synaps Nodes)
  B.nos = (c) => {
    const el = cena(), itens = c.itens || ITENS.slice(0, 6), n = itens.length, R = (VERT ? 360 : 520) * U, cw = 250 * U, ch = cw * 0.8;
    const cont = h(`<div class="centro"></div>`); el.appendChild(cont);
    const ang = itens.map((_, i) => -Math.PI / 2 + (i / n) * Math.PI * 2), P = ang.map((a, i) => [Math.cos(a) * R * (VERT ? 0.95 : 1.25), Math.sin(a) * R * (VERT ? 1.45 : 0.8), (hash(i * 2.3) - 0.5) * 240 * U]);
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), SW = 2 * R * 2, SH = 2 * R * 3; s.setAttribute('width', SW); s.setAttribute('height', SH); s.style.cssText = `position:absolute;left:${-SW / 2}px;top:${-SH / 2}px;overflow:visible`; cont.appendChild(s);
    const linhas = P.map(([x, y]) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', `M${SW / 2},${SH / 2} C${SW / 2 + x * 0.5},${SH / 2} ${SW / 2 + x * 0.5},${SH / 2 + y} ${SW / 2 + x},${SH / 2 + y}`); p.setAttribute('fill', 'none'); p.setAttribute('stroke', COR); p.setAttribute('stroke-width', 2.5 * U); p.setAttribute('pathLength', 100); p.style.filter = `drop-shadow(0 0 ${6 * U}px ${COR})`; s.appendChild(p); return p; });
    const centro = h(`<div class="abs" style="left:${-90 * U}px;top:${-90 * U}px;width:${180 * U}px;height:${180 * U}px;border-radius:${44 * U}px;background:#141518;box-shadow:0 0 0 ${2 * U}px ${COR},0 0 ${60 * U}px ${COR}66;display:flex;align-items:center;justify-content:center">${M.marcaImg ? `<img src="${M.marcaImg}" style="width:${130 * U}px;border-radius:${30 * U}px">` : ''}</div>`); cont.appendChild(centro);
    const cards = itens.map((it, i) => { const d = h(`<div class="abs" style="left:${-cw / 2}px;top:${-ch / 2}px;width:${cw}px;border-radius:${22 * U}px;overflow:hidden;background:#141518;box-shadow:0 0 0 ${1.5 * U}px #2a2c31,0 30px 70px rgba(0,0,0,.6);font-family:${FONTE}">
      <div style="height:${ch * 0.7}px;background:linear-gradient(140deg,${it.cor || COR},${it.cor2 || '#141518'});display:flex;align-items:center;justify-content:center">${it.imagem ? `<img src="${it.imagem}" style="height:${ch * 0.52}px">` : ''}</div>
      <div style="padding:${12 * U}px ${16 * U}px;font:600 ${24 * U}px ${FONTE};color:${CLARO}">${it.titulo || ''}</div></div>`); cont.appendChild(d); return d; });
    ev(c.ini, 'whoosh', 0.8); itens.forEach((_, i) => { ev(c.ini + 0.25 + i * 0.12, 'linha', 0.45); ev(c.ini + 0.45 + i * 0.12, 'pop', 0.5); });
    return { el, update(lt) {
      linhas.forEach((p, i) => p.setAttribute('stroke-dasharray', `${(100 * expoOut(seg(lt, 0.25 + i * 0.12, 0.7 + i * 0.12))).toFixed(1)} 200`));
      cards.forEach((d, i) => { const e = expoOut(seg(lt, 0.45 + i * 0.12, 0.9 + i * 0.12)), [x, y, z] = P[i]; tf(d, { x, y: y + Math.sin(lt * 1.3 + i) * 10 * U, z, s: 0.6 + 0.4 * backOut(seg(lt, 0.45 + i * 0.12, 0.85 + i * 0.12)), o: e }); });
      tf(centro, { s: backOut(seg(lt, 0, 0.4), 2), o: seg(lt, 0, 0.1) });
      tf(cont, { x: W / 2, y: H / 2, rx: lerp(22, 12, seg(lt, 0, c.dur)), ry: lerp(-24, 18, inOut(seg(lt, 0, c.dur))), s: 0.9 + 0.12 * seg(lt, 0, c.dur), o: 1 - seg(lt, c.dur - 0.2, c.dur) });
    } };
  };
  return B;
}
