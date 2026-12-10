"""Converte o código de uma peça do Montagem ao Vivo (index.html, main.js, style.css, som.py)
num kit do motor + um plano JSON. O kit fica com o molde; o plano guarda todo o texto, imagem e cor.
Uso: python3 kit_para_plano.py <pasta_do_codigo> <motor> <kit> <nome_do_plano>"""
import sys, re, json, os, shutil
src, motor, kit, nome = sys.argv[1:5]
os.makedirs(f'{motor}/planos', exist_ok=True)
html = open(f'{src}/index.html').read(); js = open(f'{src}/main.js').read(); css = open(f'{src}/style.css').read()
textos, imagens, cores = {}, {}, {}
def tx(s):
    textos.setdefault(s, s); return s
# textos do HTML (fora de script, style e title)
corpo = re.sub(r'<(script|style|title)[^>]*>.*?</\1>', '', html, flags=re.S)
for m in re.finditer(r'>([^<>]+)<', corpo):
    t = m.group(1).strip()
    if re.search(r'[A-Za-zÀ-ú]', t): tx(t)
for m in re.finditer(r'src="(a/[^"]+)"', html): imagens.setdefault(m.group(1), m.group(1))
html = html.replace('href="style.css"', f'href="{kit}.css"').replace('src="main.js"', f'src="{kit}.js"')
html = re.sub(r'<title>[^<]*</title>', f'<title>Motor Montagem ao Vivo · kit {kit}</title>', html)
# JS: literais de conteúdo viram TX('...'), imagens IMG(), cores COR()
def lit(s): return "TX('" + tx(s).replace("'", "\\'") + "')"
# textos trocados em tempo de execução (linhas com textContent): cada string com letra vira TX()
def linha(l):
    if 'textContent' not in l and not re.search(r"\? '[^']*[a-zà-ú]", l): return l
    def f(m):
        v = m.group(1)
        if not re.search(r'[A-Za-zÀ-ú]', v) or v in ('small', 'b', 'em', 'i', 'span') or v[:1] in '#.': return m.group(0)
        return lit(v)
    return re.sub(r"'((?:[^'\\\n]|\\.)*)'", f, l)
js = '\n'.join(linha(l) for l in js.split('\n'))
def arr(m):
    parts = re.findall(r"'([^']*)'", m.group(2)); return f"const {m.group(1)} = [{', '.join(lit(p) for p in parts)}];"
js = re.sub(r"const (H1) = \[([^\]]*)\];", arr, js)
js = re.sub(r"const SUB = '([^']*)'\.split\(' '\);", lambda m: f"const SUB = {lit(m.group(1))}.split(' ');", js)
js = re.sub(r"const PROMPT = '([^']*)';", lambda m: f"const PROMPT = {lit(m.group(1))};", js)
js = re.sub(r"const url = T > ([\d.]+) \? '([^']*)' : '([^']*)';", lambda m: f"const url = T > {m.group(1)} ? {lit(m.group(2))} : {lit(m.group(3))};", js)
js = re.sub(r"\.say\(([^,]+), '([^']*)'\)", lambda m: f".say({m.group(1)}, {lit(m.group(2))})", js)
def cur(m):
    img = 'a/cats/' + m.group(2); imagens.setdefault(img, img); cores.setdefault(m.group(3), m.group(3))
    return f"new Cur({lit(m.group(1))}, IMG('{img}'), COR('{m.group(3)}'))"
js = re.sub(r"new Cur\('([^']*)', '([^']*)', '(#[0-9A-Fa-f]{6})'\)", cur, js)
js = js.replace('<img src="a/cats/${img}">', '<img src="${img}">')
js = js.replace("'#C8E06A'", 'ACENTO').replace('0xc8e06a', 'new THREE.Color(ACENTO)')
js = js.replace("this.ph = Math.random() * 6;", "this.ph = (name.length * 1.7 + name.charCodeAt(0) * 0.37) % 6;   // fase fixa: o mesmo plano dá o mesmo filme")
js = "import { P, TX, IMG, COR, ACENTO } from './plano.js';\n" + js
# âncora: se o texto do elemento foi reescrito, a marca some; põe de volta antes de medir (senão o cursor vai para o canto 0,0)
js = js.replace("return () => { const r = m.getBoundingClientRect();", "return () => { if (m.parentNode !== el) el.appendChild(m); const r = m.getBoundingClientRect();")
# cor de destaque por variável
css = css.replace('--g:#C8E06A;', '--g:#C8E06A;--gr:200,224,106;')
css = re.sub(r'rgba\(200, *224, *106,', 'rgba(var(--gr),', css)
open(f'{motor}/{kit}.html', 'w').write(html); open(f'{motor}/{kit}.js', 'w').write(js); open(f'{motor}/{kit}.css', 'w').write(css)
shutil.copy(f'{src}/som.py', f'{motor}/{kit}_som.py')
for d in ('a', 'sfx'):
    if not os.path.exists(f'{motor}/{d}'): shutil.copytree(f'{src}/{d}', f'{motor}/{d}', ignore=shutil.ignore_patterns('__pycache__'))
plano = {'_sobre': f'Plano do kit "{kit}" do Motor Montagem ao Vivo. Troque só os valores: cada chave de "textos" é o texto do molde e o valor é o que entra na peça.',
         'kit': kit, 'formato': {'largura': 1080, 'altura': 1350}, 'acento': '#C8E06A',
         'textos': textos, 'imagens': imagens, 'cores': cores}
json.dump(plano, open(f'{motor}/planos/{nome}.json', 'w'), ensure_ascii=False, indent=2)
sobra = re.findall(r"'[A-ZÀ-Ú][a-zà-ú]+ [^']*'", js)
print(kit, len(textos), 'textos', len(imagens), 'imagens', len(cores), 'cores', '| literais que sobraram:', sobra[:8])
