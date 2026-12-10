// Fundo vivo, função pura de t: 'tecido' (seda clara, Framer), 'gradiente' (bolhas rosa/azul/laranja, Lovable), 'escuro' (preto com brilho da marca).
// A cena pode pedir fundo escuro (c.fundo = 'escuro'); a troca é um corte seco na batida, como nas referências.
export function fundo(canvas, M, U = 1) {
  const gl = canvas.getContext('webgl', { preserveDrawingBuffer: true, antialias: false });
  const vs = 'attribute vec2 p; varying vec2 uv; void main(){ uv = p*0.5+0.5; gl_Position = vec4(p,0.,1.); }';
  const fs = `precision highp float; varying vec2 uv; uniform float t, modo, escuro, cena, asp, pontos, unid, cromoPos, cromoTom; uniform vec3 cor;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
  vec3 tecido(vec2 q){
    float tt = t*0.12 + cena*0.7;
    float w = q.x*0.9 + q.y*0.5 + 0.45*sin(q.y*1.3 + tt*2.0) + 0.22*sin(q.y*2.7 - tt*1.4 + q.x*0.6) + 0.12*sin(q.x*2.1+q.y*1.1+tt);
    float s = sin(w*2.6 + tt);
    float sh = smoothstep(-1.0, 1.0, s);
    float hi = pow(max(0.0, sin(w*2.6 + tt + 0.5)), 10.0);
    vec3 a = vec3(0.86,0.865,0.88), b = vec3(0.975,0.975,0.98);
    return mix(a, b, sh) + hi*0.05;
  }
  vec3 gradiente(vec2 q){
    float tt = t*0.25 + cena*0.9; vec3 c = vec3(0.98,0.97,0.99);
    vec2 p1 = vec2(0.3*asp+0.25*sin(tt*0.9), 0.35+0.2*cos(tt*0.7)), p2 = vec2(0.7*asp+0.2*cos(tt*0.8), 0.6+0.2*sin(tt*1.1)), p3 = vec2(0.5*asp+0.3*sin(tt*0.5+2.), 0.2+0.15*cos(tt*0.6));
    c = mix(c, vec3(1.0,0.32,0.62), exp(-dot(q-p1,q-p1)*5.0)*0.85);
    c = mix(c, vec3(0.30,0.45,1.0), exp(-dot(q-p2,q-p2)*4.0)*0.85);
    c = mix(c, vec3(1.0,0.55,0.25), exp(-dot(q-p3,q-p3)*7.0)*0.6);
    return c;
  }
  vec3 aurora(vec2 q){   // claro da Luna: branco esverdeado com luz verde (o escuro invertido)
    float tt = t*0.2 + cena*0.8; vec3 c = vec3(0.973,0.976,0.965);
    vec2 p1 = vec2(0.25*asp+0.2*sin(tt*0.7), 0.25+0.15*cos(tt*0.6)), p2 = vec2(0.8*asp+0.15*cos(tt*0.5), 0.8+0.1*sin(tt*0.8));
    c = mix(c, cor, exp(-dot(q-p1,q-p1)*3.0)*0.55);
    c = mix(c, vec3(0.86,0.93,0.66), exp(-dot(q-p2,q-p2)*2.5)*0.6);
    return c;
  }
  vec3 futuro(){      // preto com grade fina e pontos nas interseções (future tech)
    vec3 c = vec3(0.018,0.019,0.024);
    float G = 120.0*unid; vec2 f = mod(gl_FragCoord.xy + vec2(t*6.0*unid, 0.0), G);
    float ln = (1.0 - smoothstep(0.0, 1.2*unid, min(f.x, f.y)));
    float pt = 1.0 - smoothstep(1.0*unid, 2.6*unid, length(f));
    c += vec3(0.9,1.0,0.95)*(ln*0.028 + pt*0.11);
    vec2 g = uv - vec2(0.5 + 0.2*sin(t*0.2+cena), 0.5); c += cor*0.05*exp(-dot(g,g)*6.0);
    return c;
  }
  mat2 rot(float a){ float s = sin(a), co = cos(a); return mat2(co, -s, s, co); }
  vec3 cromo(vec2 q){   // preto com fitas de cromo dobradas num canto (design agente): corpo escuro, bordas e reflexo na cor
    vec3 c = vec3(0.006,0.007,0.009);
    if (cromoPos < -0.5) return c;
    vec3 tint = cromoTom < 0.5 ? cor : vec3(0.80,0.86,0.95);
    vec2 o; float th;
    if (cromoPos < 0.5) { o = vec2(0.5*asp, 1.08); th = -0.35; }
    else if (cromoPos < 1.5) { o = vec2(asp + 0.02, -0.03); th = 0.8; }
    else if (cromoPos < 2.5) { o = vec2(-0.02, 1.03); th = -0.9; }
    else if (cromoPos < 3.5) { o = vec2(0.5*asp, -0.08); th = 0.3; }
    else { o = vec2(asp + 0.02, 1.03); th = 0.95; }
    vec2 p = rot(th + 0.04*sin(t*0.3 + cena)) * (q - o);
    float fade = smoothstep(0.85, 0.15, length(p));
    for (int i = 0; i < 6; i++) {
      float fi = float(i), ph = t*0.35 + cena*0.9 + fi*1.3;
      float xs = p.x - 0.04*fi;
      float cy = 0.075*fi - 0.22 + 0.55*sqrt(xs*xs + 0.012) + 0.03*sin(p.x*5.0 + ph);
      float sl = 0.55*xs/sqrt(xs*xs + 0.012);
      float w = (0.020 + 0.014*fract(sin(fi*91.7)*437.1)) * sqrt(1.0 + sl*sl);
      float n = (p.y - cy) / w, an = abs(n);
      float glow = exp(-max(an - 1.0, 0.0) * 0.9) * 0.05 * fade;
      c += tint * glow * (1.0 - smoothstep(0.9, 1.0, an)*0.0);
      if (an < 1.0) {
        float s0 = 0.55*sin(p.x*3.2 + ph*1.4);
        float spec = exp(-pow((n - s0)*5.0, 2.0)), rim = pow(an, 7.0);
        vec3 col = tint*(0.04 + 1.1*rim + 0.75*spec) + vec3(1.0)*0.55*pow(spec, 6.0) + vec3(1.0)*0.25*pow(rim, 3.0);
        float a = smoothstep(1.0, 0.88, an) * fade;
        c = mix(c, col, a);
      }
    }
    return c;
  }
  void main(){
    vec2 q = vec2(uv.x*asp, uv.y);
    if (modo > 4.5) { vec3 k = vec3(0.953,0.949,0.957); vec2 dd = uv-0.5; k *= mix(1.0, 0.94, smoothstep(0.3, 0.95, length(dd)*1.3)); k += (h(uv*1000.0 + t) - 0.5) * 0.01; gl_FragColor = vec4(k, 1.0); return; }
    if (modo > 3.5) { vec3 k = cromo(q); vec2 dd = uv-0.5; k *= mix(1.0, 0.85, smoothstep(0.35, 0.9, length(dd)*1.3)); k += (h(uv*1000.0 + t) - 0.5) * 0.012; gl_FragColor = vec4(k, 1.0); return; }
    vec3 claro = modo < 0.5 ? tecido(q*2.0) : modo < 1.5 ? gradiente(q) : modo < 2.5 ? aurora(q) : futuro();
    vec2 g = q - vec2(0.5*asp + 0.25*sin(t*0.3+cena), 0.45 + 0.1*cos(t*0.4));
    vec3 esc = vec3(0.035,0.035,0.05) + cor*0.22*exp(-dot(g,g)*3.0) + vec3(0.25,0.3,0.6)*0.08*exp(-dot(g+vec2(0.6,0.2),g+vec2(0.6,0.2))*4.0);
    vec3 c = mix(claro, esc, escuro);
    if (pontos > 0.5) { vec2 g2 = mod(gl_FragCoord.xy, 18.0*unid) - 9.0*unid; float dot2 = 1.0 - smoothstep(0.6*unid, 1.4*unid, length(g2)); c = mix(c, mix(vec3(0.0), vec3(1.0), escuro), dot2*0.07); }
    vec2 d = uv-0.5; c *= mix(1.0, 0.82, smoothstep(0.3, 0.9, length(d*vec2(1.0,0.9))*1.4));
    c += (h(uv*1000.0 + t) - 0.5) * 0.02;
    gl_FragColor = vec4(c, 1.0);
  }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(pr, n);
  const hex = (s) => { const n = parseInt(s.replace('#', ''), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  gl.uniform1f(u('asp'), canvas.width / canvas.height); gl.uniform3fv(u('cor'), hex(M.cor || '#E9F56A'));
  gl.uniform1f(u('modo'), M.fundo === 'gradiente' ? 1 : M.fundo === 'aurora' ? 2 : M.fundo === 'futuro' ? 3 : M.fundo === 'cromo' ? 4 : M.fundo === 'papel' ? 5 : 0); gl.uniform1f(u('pontos'), M.pontos ? 1 : 0); gl.uniform1f(u('unid'), U); gl.viewport(0, 0, canvas.width, canvas.height);
  const POS = { nenhum: -1, topo: 0, direita: 1, esquerda: 2, base: 3, canto: 4 };
  return { render(t, escuro, cena, cr = {}) { gl.uniform1f(u('cromoPos'), POS[cr.cromo ?? 'topo'] ?? 0); gl.uniform1f(u('cromoTom'), cr.tom === 'prata' ? 1 : 0); gl.uniform1f(u('t'), t); gl.uniform1f(u('escuro'), escuro); gl.uniform1f(u('cena'), cena); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } };
}
