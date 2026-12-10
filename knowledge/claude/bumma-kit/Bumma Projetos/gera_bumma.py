# Gera o zip de importação do workspace "Bumma" para o Luna (modelo do gera_refs.py do Future Refs).
# Roda na VM do Mac com a pasta Downloads conectada: python3 gera_bumma.py
import json, os, re, uuid, time, zipfile, sys
D = os.path.expanduser('~/mnt/Downloads')
RP = os.path.join(D, 'Bumma Projetos')
LP = os.path.join(D, 'Luna Projetos')
PK = os.path.join(LP, '6 Videomaker do Futuro', 'pacote-dominio-vmf')
MAC_ROOT = '/Users/luizkim/Downloads/Bumma Projetos'
REF = os.path.join(D, '_fs_transferencia/future-club/future-club-workspace.zip')
with zipfile.ZipFile(REF) as z:
    MANIFEST = json.loads(z.read('manifest.json'))
    ref_ws = json.loads(z.read('workspace.json'))
ACC = next(n['content']['agent']['_0']['accountID'] for n in ref_ws['nodes'] if 'agent' in n['content'])
LOGO = os.path.join(RP, '3 Marca e design', 'icone-workspace-bumma.png')
OPUS = {'id': 'claude-opus-5-5', 'provider': 'anthropic'}
SON = {'id': 'claude-sonnet-5-5', 'provider': 'anthropic'}
CORES = ['#7B4DE8', '#DBE200', '#C49AD9', '#EB459E', '#ED4245', '#00A8FC', '#57F287', '#1ABC9C', '#E67E22', '#FEE75C', '#B79CFF', '#9B59B6', '#3A1C52', '#5865F2']
SK = {
 'marca-bumma': f'{RP}/skills/marca-bumma',
 'consultor-bolha-bumma': f'{RP}/skills/consultor-bolha-bumma',
 'motion-bumma': f'{RP}/skills/motion-bumma',
 'doutrina-vmf': f'{PK}/00-comum/skills/doutrina-vmf',
 'design-por-nicho': f'{PK}/07-vmf-mercado-e-referencias/skills/design-por-nicho',
 'customer-research': f'{PK}/07-vmf-mercado-e-referencias/skills/customer-research',
 'frontend-design': f'{PK}/05-vmf-dev-ferramentas-av/skills/frontend-design',
}
for n in ['copy-humanizada', 'marketing-psychology', 'ganchos-luna', 'direct-response-copy', 'ad-creative', 'angle-finder', 'copychief', 'headline-formulas']:
    SK[n] = f'{PK}/08-vmf-propaganda-e-copy/skills/{n}'
for n in ['motionmaxxing', 'motor-retencao', 'presenter-reel', 'motor-perspectiva-3d']:
    SK[n] = f'{PK}/03-vmf-motion-e-3d/skills/{n}'
SK['roteirista'] = f'{PK}/02-vmf-edicao-e-pos/skills/roteirista'
for n in ['diretor-de-cinema', 'videomaker-takes']:
    SK[n] = f'{PK}/04-vmf-cinema-ia/skills/{n}'

def U(): return str(uuid.uuid4()).upper()
NOW = time.time() * 1000
def note(x, y, w, h, title, md, color='pearl'):
    return {'frame': {'origin': {'x': x, 'y': y}, 'size': {'width': w, 'height': h}},
            'content': {'note': {'_0': {'markdown': md, 'color': color, 'title': title, 'isLocked': False}}}, 'id': U()}
def todo(x, y, w, h, title, items):
    return {'frame': {'origin': {'x': x, 'y': y}, 'size': {'width': w, 'height': h}},
            'content': {'todo': {'_0': {'title': title, 'items': [{'id': U(), 'title': t, 'isCompleted': False} for t in items]}}}, 'id': U()}

s = open(os.path.join(RP, '02-CARGOS.md'), encoding='utf-8').read() + '\n## FIM'
cg = {m.group(1): m.group(2).strip() for m in re.finditer(r'^## Cargo "([^"]+)"[^\n]*\n(.*?)(?=^## )', s, re.S | re.M)}
TEAM = 'Time Bumma'
BD, CB, ES, CP, DA, MO, VP, CR, GP, EC, AG, AN, RV = ('Bumma Braço Direito', 'Bumma Consultor da Bolha', 'Bumma Estrategista', 'Bumma Copy',
    'Bumma Diretor de Arte', 'Bumma Motion', 'Bumma Videomaker e Produção', 'Bumma Criadoras e Comunidade', 'Bumma Gestor de Publicidade',
    'Bumma Estrategista de Criativos', 'Bumma Agendamento', 'Bumma Analista de Dados', 'Bumma Revisão e Conformidade')
AGENTS = [
 (BD, 'Braço Direito Bumma', OPUS, 'high', ['doutrina-vmf', 'marca-bumma', 'consultor-bolha-bumma']),
 (CB, 'Consultor da Bolha Bumma', OPUS, 'high', ['consultor-bolha-bumma', 'marca-bumma', 'customer-research', 'marketing-psychology', 'design-por-nicho']),
 (ES, 'Estrategista Bumma', OPUS, 'high', ['doutrina-vmf', 'consultor-bolha-bumma', 'marca-bumma', 'angle-finder']),
 (CP, 'Copy Bumma', OPUS, 'medium', ['copy-humanizada', 'headline-formulas', 'ganchos-luna', 'marca-bumma', 'consultor-bolha-bumma']),
 (DA, 'Diretor de Arte Bumma', OPUS, 'medium', ['marca-bumma', 'design-por-nicho', 'frontend-design']),
 (MO, 'Motion Bumma', OPUS, 'high', ['motion-bumma', 'marca-bumma', 'motionmaxxing', 'motor-retencao', 'presenter-reel', 'motor-perspectiva-3d']),
 (VP, 'Videomaker e Produção Bumma', OPUS, 'high', ['roteirista', 'diretor-de-cinema', 'videomaker-takes', 'marca-bumma']),
 (CR, 'Criadoras e Comunidade Bumma', SON, 'medium', ['marca-bumma', 'consultor-bolha-bumma', 'copy-humanizada']),
 (GP, 'Gestor de Publicidade Bumma', OPUS, 'high', ['consultor-bolha-bumma', 'marca-bumma', 'ad-creative', 'direct-response-copy']),
 (EC, 'Estrategista de Criativos Bumma', OPUS, 'high', ['consultor-bolha-bumma', 'ad-creative', 'angle-finder', 'marca-bumma']),
 (AG, 'Agendamento Bumma', SON, 'medium', ['marca-bumma']),
 (AN, 'Analista de Dados Bumma', SON, 'medium', ['consultor-bolha-bumma']),
 (RV, 'Revisão Bumma', SON, 'high', ['marca-bumma', 'copychief']),
]
CHANNELS = [('geral', 'todos'), ('painel-do-ceo', [BD, CB, ES, GP, AN]), ('reuniao', 'todos'),
 ('bolha', [BD, CB, ES, CP, DA, MO, EC, GP, CR]),
 ('estrategia-e-calendario', [BD, ES, CB, CP, AG, AN]),
 ('copy-e-roteiro', [BD, CP, CB, VP, RV]),
 ('arte-e-design', [BD, DA, CP, CB, RV]),
 ('motion-e-video', [BD, MO, VP, DA, CP, CB]),
 ('producao-e-criadoras', [BD, VP, CR, CP, CB]),
 ('publicidade', [BD, GP, EC, CP, MO, CB, AN]),
 ('agendamento', [BD, AG, RV, ES]),
 ('relatorios', [BD, AN, GP, ES])]
NOTES = [
 note(0, 0, 460, 820, 'Bumma', '# Bumma\n\nCliente da agência: cuidado corporal feminino de Goiânia (@bumma.br, 134 mil). Tratamento (estria, celulite, mancha) e fragrância (Body Splash). Fundadora e rosto: **Karine Carrijo**.\n\nAprovação: **Luiz Kim**. Líder: **Bumma Braço Direito**.\n\n**Consultor da Bolha** dá o briefing antes de cada peça (skill consultor-bolha-bumma, pasta 4 Bolha).\n\nRota A \"Cuidado de verdade\" até a escolha. Logo não muda.\n\n## Comece por\n- `00-MISSAO.md`\n- `02-CARGOS.md`\n- as 3 filas\n\n## Gates\nG2 rota, calendário, campanha, criadoras, anúncios. G5 tudo que vai ao ar ou à cliente. Verba, mensagem para fora, acesso e apagar com o Luiz.\n\n## Claims\nNunca \"remove\", \"acaba\", \"perde medidas\". Publi sinalizada.'),
 note(500, 0, 520, 820, 'Fluxo', '# Fluxo de conteúdo\n\nConsultor (briefing da bolha) → Estrategista (pauta no calendário) → Copy + Diretor de Arte / Videomaker + Motion → Revisão (marca, claims, publi) → Braço Direito → **G5 do Luiz** → Agendamento (Metricool como revisão) → Analista (resultado) → Consultor (aprendizado)\n\n# Fluxo de publicidade\n\nConsultor + Estrategista de Criativos (vencedores do nicho) → Copy + Motion (variações) → Revisão → G5 → Gestor de Publicidade (estrutura e verba com o Luiz) → Analista → fadiga → reposição\n\n# Meta 30 dias\nMediana dos reels de 1,8 mil para **10 mil** views.', 'mint'),
 todo(1060, 0, 560, 820, 'Semana 1', ['Plano da semana no #painel-do-ceo · Braço Direito', 'Primeiro radar da bolha · Consultor', 'Briefing dos 12 posts de dezembro · Consultor', 'Calendário de dezembro com Natal (G2) · Estrategista', '4 primeiros posts para o G5 · Copy, Diretor de Arte, Revisão', '2 reels dos brutos (Sweet e Gel 2 em 1) · Motion', 'Claims e testes dos 21 anúncios · Criativos e Publicidade', 'Pauta da Karine e decupagem · Videomaker', 'Rotinas criadas (conferir o fuso com date) · todos']),
 todo(1660, 0, 520, 700, 'Só o Luiz', ['Rota do rebranding (recomendada A)', 'Acessos: Instagram, Meta Ads, Metricool, vendas', 'Verba de anúncio de dezembro', 'Pendências da cliente (splash, cupom, claims, rótulos, logo)', 'Agenda da Karine', 'Criadoras: cachê ou permuta']),
]

names = [TEAM] + [a[1] for a in AGENTS]
faltam = [n for n in names if n not in cg]
if faltam: sys.exit(f'cargos não achados: {faltam} (tem: {list(cg)})')
wid = U(); roles = []; rid = {}
for i, n in enumerate(names):
    rid[n] = U(); roles.append({'id': rid[n], 'name': n, 'color': CORES[i % len(CORES)], 'instructions': cg[n]})
nodes, edges = [], []; z = 1
for nd in NOTES: nd['zIndex'] = z; z += 1; nodes.append(nd)
aid = {}
for i, (nome, cargo, model, effort, skills) in enumerate(AGENTS):
    aid[nome] = U()
    nodes.append({'frame': {'origin': {'x': i * 600, 'y': 960}, 'size': {'width': 560, 'height': 620}},
                  'content': {'agent': {'_0': {'fastMode': False, 'isBlurred': False, 'name': nome, 'roles': [rid[TEAM], rid[cargo]],
                  'model': model, 'effort': effort, 'skills': skills, 'accountID': ACC, 'updatedAt': NOW}}}, 'id': aid[nome], 'zIndex': z}); z += 1
cx = len(AGENTS) * 600 + 40
for j, (titulo, membros) in enumerate(CHANNELS):
    cid = U()
    nodes.append({'frame': {'origin': {'x': cx + (j % 4) * 480, 'y': 960 + (j // 4) * 600}, 'size': {'width': 440, 'height': 560}},
                  'content': {'channel': {'_0': {'seen': {}, 'title': titulo, 'messages': []}}}, 'id': cid, 'zIndex': z}); z += 1
    for m in ([a[0] for a in AGENTS] if membros == 'todos' else membros):
        edges.append({'id': U(), 'kind': 'channelMember', 'sourceNodeID': cid, 'targetNodeID': aid[m]})
usadas = sorted({s_ for a in AGENTS for s_ in a[4]})
for s_ in usadas:
    if not os.path.isfile(os.path.join(SK[s_], 'SKILL.md')): sys.exit(f'skill sem SKILL.md: {s_} em {SK[s_]}')
logo_rel = f'files/workspace-logos/{wid}-{U()[:8]}.png'
ws = {'id': wid, 'name': 'Bumma', 'rootPath': MAC_ROOT, 'symbol': 'waveform', 'chatMode': True, 'iconColor': 'mint',
      'logoPath': f'/Users/luizkim/Library/Application Support/LunaV2/workspace-logos/{os.path.basename(logo_rel)}',
      'createdAt': NOW, 'updatedAt': NOW, 'viewport': {'scale': 0.5, 'offset': {'x': 0, 'y': 0}},
      'nodes': nodes, 'edges': edges, 'roles': roles, 'skills': [{'id': s_, 'name': s_, 'updatedAt': NOW} for s_ in usadas]}
out = os.path.join(D, '_fs_transferencia', 'bumma'); os.makedirs(out, exist_ok=True)
zp = os.path.join(out, 'bumma-workspace.zip')
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as zf:
    zf.writestr('workspace.json', json.dumps(ws, ensure_ascii=False))
    zf.writestr('manifest.json', json.dumps(MANIFEST, ensure_ascii=False))
    zf.write(LOGO, logo_rel)
    for s_ in usadas:
        src = SK[s_]
        for d, subs, fs in os.walk(src):
            subs[:] = [x for x in subs if not x.startswith('.') and x not in ('__pycache__', 'node_modules')]
            for f in fs:
                if f.startswith('._') or f == '.DS_Store' or f.endswith('.zip'): continue
                p = os.path.join(d, f)
                zi = zipfile.ZipInfo(f'files/skills/{wid}/{s_}/' + os.path.relpath(p, src), time.localtime(os.path.getmtime(p))[:6])
                zi.flag_bits |= 0x800; zi.compress_type = zipfile.ZIP_DEFLATED
                zf.writestr(zi, open(p, 'rb').read())
print('ok', zp, os.path.getsize(zp) // 1024, 'KB', len(AGENTS), 'agentes', len(roles), 'cargos', len(CHANNELS), 'canais', len(usadas), 'skills')
