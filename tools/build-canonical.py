#!/usr/bin/env python3
"""Genera data/v075-canonical.json (208 piezas) desde axenoban/Karmany-monsta.

Uso:
    python3 tools/build-canonical.py RUTA/A/Karmany-monsta/docs/rules_v075 [salida.json]

Fuentes (por orden de prioridad para el texto visible):
  - editorial_card_text_v075.md  (rev. 13): texto visible aprobado de todas las cartas.
  - libro_de_reglas_v075.md §13, §16.12: ruta de Entrenador y textos completos de
    las Resonancias marcadas "Retener precisión".
  - elemental_catalog_53.md: nivel, Poder, Defensa de vínculo, obtención, Defensa base,
    recompensa y derrota de Karmany y Bestias.
  - equipment_catalog_37.md: nivel de fabricación y coste de Equipos.

Todo dato que no sale literal de esas fuentes queda anotado en el campo "review"
de la pieza, para que se revise antes de imprimir.
"""
import json
import re
import sys
from datetime import date
from pathlib import Path

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else '../Karmany-monsta/docs/rules_v075')
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else 'data/v075-canonical.json')

ELEMENT_KEYS = {'Raíz': 'Raiz', 'Marea': 'Marea', 'Ascua': 'Ascua', 'Mineral': 'Mineral',
                'Vendaval': 'Vendaval', 'Eco': 'Eco'}

# Datos que solo existen en el prototipo validado (forja-studio.html), no en las reglas.
PILOT_LORE = {
    'E-01': '«Quien lee el pulso del continente antes de pisarlo ya ha vencido la mitad del camino.»',
    'E-02': '«Un Karmany no se somete; responde al eco honesto de un espíritu firme.»',
    'E-04': '«Cada mineral guarda una frecuencia; la forja solo despierta su memoria.»',
}
AETERNA = {
    'id': 'K-24', 'family': 'aeterna', 'name': 'Aeterna Draconis', 'element': 'Eco', 'defenseBase': 26,
    'requirementsText': 'Libro III · 1 FA por intento · En Santuario',
    'ability': 'Resonancia ancestral: Obtiene +2 Defensa si su rival lanza Riesgo o juega alguna Resonancia ordinaria de +5 impreso o superior.',
    'victory': '8 PL y elegir robar 1 Equipo ancestral o robar 3 Resonancias y conservar 2',
    'defeat': 'Se consume FA pagado; pierde 2 comunes y 1 Resonancia; huida obligatoria',
    'backMicroLore': 'Guardián de la Estasis y la Memoria Estructural en la cumbre helada de Vael.',
    'backGroupId': 'aeterna-legendary',
    'review': ['Textos de derrota y micro-lore tomados del prototipo validado (forja-studio.html), no de las reglas.'],
}

# Código interno impreso: mismo patrón que el linter de Forja Studio.
CODE_LEAK = re.compile(r'\b(?:K-\d{2}|B-\d{2}|E-0\d|R-\d{2}|N[1-3]-\d{2}|L-01|EQ-\d{2}|OP-[EDCA]\d{2}|ME-[A-Z]\d)\b')
# Referencias a decisiones internas entre paréntesis: (9D), (HU-03), (SP-12), (SIM-07), (11D en mapa41)...
INTERNAL_REF = re.compile(r'\s*\((?:[^()]*\b(?:[A-Z]{2,4}-\d{1,2}[A-Z]?|\d{1,2}[A-D](?:-R\d?)?|mapa41)\b[^()]*)\)')

# Reescrituras puntuales para quitar códigos internos del texto visible.
REWRITES = {
    'R-21': [('Cuernillo Verde B-05', 'Cuernillo Verde')],
    'R-24': [('según SYS-23 y reglas de entrada/bloqueo', 'según las reglas de entrada y bloqueo')],
    'R-28': [('; aplica SYS-23, bloqueo, llegada legal y límites. Impreso +0.', '; respeta bloqueo, llegada legal y límites.')],
    'R-39': [('No combinar con EQ-07 en mismo combate. Respetar B-23, R-02 y R-40.',
              'No combinar con Anillo del Eco en el mismo combate. Respeta Drakmaw, Golpe Salvaje y Último Aliento.')],
    'R-40': [('Recalcular R-08 y efecto Aeterna cuando corresponda.',
              'Recalcula Resonancia Creciente y el efecto de Aeterna cuando corresponda.')],
    'EQ-27': [('del grupo N3/L-01', 'del núcleo (Nivel III y Santuario)')],
    'B-03': [('; si no, 2 comunes a elección según texto de carta', '; si no, 2 comunes a elección')],
    'B-11': [('; si no, 2 comunes según regla vigente', '; si no, 2 comunes a elección')],
    'E-06': [('; contra básicas +1 según texto original', '; contra básicas +1')],
    'L-01': [('; sin robo adicional histórico', '')],
    'N2-09': [('1 fabricación/turno; 8B/8B-R2', '1 fabricación/turno')],
}


def read(name):
    return (SRC / name).read_text(encoding='utf-8')


def table_rows(text, section_title):
    """Filas de la primera tabla Markdown tras el encabezado que empieza por section_title."""
    lines = text.splitlines()
    start = next(i for i, l in enumerate(lines) if l.lstrip('#').strip().startswith(section_title))
    rows, in_table = [], False
    for line in lines[start + 1:]:
        if line.startswith('|'):
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            if all(re.fullmatch(r':?-{3,}:?', c) for c in cells):
                continue
            rows.append(cells)
            in_table = True
        elif in_table and line.strip():
            break
        elif line.startswith('#') and in_table:
            break
    return rows[1:]  # sin cabecera


def clean(pid, text, review):
    if text in (None, '', '—'):
        return None
    out = text
    for old, new in REWRITES.get(pid, []):
        if old in out:
            out = out.replace(old, new)
            review.append(f'Texto ajustado para quitar referencias internas: «{old}» → «{new or "(eliminado)"}».')
    stripped = INTERNAL_REF.sub('', out)
    if stripped != out:
        review.append('Se quitaron referencias internas entre paréntesis del texto visible.')
        out = stripped
    return out.replace('**', '').strip()


def num(s):
    m = re.search(r'\d+', s or '')
    return int(m.group()) if m else None


def piece(d, review):
    if review:
        d['review'] = sorted(set(review), key=review.index)
    return d


editorial = read('editorial_card_text_v075.md')
catalog = read('elemental_catalog_53.md')
equip_cat = read('equipment_catalog_37.md')
manual = read('libro_de_reglas_v075.md')

pieces = []

# ---------- Karmany (28 vinculables) + Aeterna ----------
kstats = {r[0]: r for r in table_rows(catalog, '28 Karmany vinculables')}
for r in table_rows(editorial, 'Karmanys (29'):
    pid, name_el, ability, passive = r[0], r[1], r[2], r[3]
    if pid == 'K-24':
        pieces.append(AETERNA)
        continue
    review = []
    name, el = [s.strip() for s in name_el.split('/')]
    level, power, link = [s.strip() for s in kstats[pid][2].split('/')]
    acq = kstats[pid][3]
    if 'impresa' in link:
        review.append('Defensa de vínculo «impresa»: este Karmany solo se vincula pagando.')
    pieces.append(piece({
        'id': pid, 'family': 'karmany', 'name': name, 'level': level, 'element': ELEMENT_KEYS[el],
        'power': num(power), 'linkDefense': None if level == 'Inicial' else num(link),
        'acquisitionText': None if acq.startswith('Inicial') else acq,
        'ability': clean(pid, ability, review), 'passive': clean(pid, passive, review),
        'backGroupId': 'karmany-' + level.lower(),
    }, review))

# ---------- Bestias y Jefes (24) ----------
bstats = {r[0]: r for r in table_rows(catalog, '24 Bestias')}
def beast_tier(n):
    return 'Basica' if n <= 6 else 'Media' if n <= 14 else 'Compleja' if n <= 21 else 'Jefe'
TIER_BACK = {'Basica': 'beast-basic', 'Media': 'beast-medium', 'Compleja': 'beast-complex', 'Jefe': 'beast-boss'}
for r in table_rows(editorial, 'Bestias (24)'):
    pid, name_el, ability = r[0], r[1], r[2]
    review = []
    name, el = [s.strip() for s in name_el.split('/')]
    st = bstats[pid]
    tier = beast_tier(int(pid[2:]))
    defeat = clean(pid, st[4], review)
    if re.search(r'[Rr]etrocede', defeat or ''):
        review.append('La derrota dice «retrocede»: según 10A/10C se resuelve como huida obligatoria; confirmar el texto impreso.')
    pieces.append(piece({
        'id': pid, 'family': 'beast', 'name': name, 'tier': tier, 'element': ELEMENT_KEYS[el],
        'defenseBase': int(st[2]), 'ability': clean(pid, ability, review),
        'victory': clean(pid, st[3], review), 'defeat': defeat, 'backGroupId': TIER_BACK[tier],
    }, review))

# ---------- Entrenadores (8) ----------
routes = {r[0]: r[1] for r in table_rows(manual, '13. Cómo jugar tu Entrenador')}
for r in table_rows(editorial, 'Entrenadores (8)'):
    head, passive, active, setup = r[0], r[1], r[2], r[3]
    review = []
    m = re.match(r'(E-0\d) ([^,]+), (.+)', head)
    pid, name, epithet = m.group(1), m.group(2).strip(), m.group(3).strip()
    lore = PILOT_LORE.get(pid)
    if lore:
        review.append('Micro-lore del reverso tomado del prototipo validado (no está en las reglas).')
    else:
        review.append('FALTA micro-lore del reverso: no existe en el traspaso ni en las reglas.')
    pieces.append(piece({
        'id': pid, 'family': 'trainer', 'name': name, 'epithet': epithet,
        'passive': clean(pid, passive, review), 'active': clean(pid, active, review),
        'setup': clean(pid, setup, review), 'route': routes[name],
        'backMicroLore': lore, 'backGroupId': f'trainer-guide-{pid}',
    }, review))

# ---------- Equipos (37) ----------
ecat = {r[0]: r for r in table_rows(equip_cat, 'Catálogo normativo de 37 Equipos')}
TIER = {'B': 'Basico', 'A': 'Avanzado', 'AN': 'Ancestral'}
EQ_BACK = {'Basico': 'equip-basic', 'Avanzado': 'equip-adv', 'Ancestral': 'equip-ancestral'}
for r in table_rows(editorial, 'Equipos (37)'):
    pid, name, effect = r[0], r[1], r[2]
    review = []
    st = ecat[pid]
    tier = TIER[st[2]]
    costs = [{'r': res, 'n': int(n)} for n, res in re.findall(r'(\d+)\s*(MN|MR|EK|FA)', st[3])]
    pieces.append(piece({
        'id': pid, 'family': 'equipment', 'name': name, 'craftTier': tier, 'costs': costs,
        'effect': clean(pid, effect, review), 'backGroupId': EQ_BACK[tier],
    }, review))

# ---------- Resonancias (41) ----------
full = {r[0]: r for r in table_rows(manual, '16.12 Resonancias')}
for r in table_rows(editorial, 'Resonancias (41)'):
    pid, name, window, printed, effect = r[0], r[1], r[2], r[3], r[4]
    review = []
    if effect.startswith('Conservar texto normativo completo'):
        effect = full[pid][5]
        review.append('Texto completo tomado del manual §16.12 (el catálogo editorial pide conservar la precisión); revisar que quepa en la carta.')
    pieces.append(piece({
        'id': pid, 'family': 'resonance', 'name': name, 'window': window, 'printedPower': int(printed),
        'effect': clean(pid, effect, review), 'backGroupId': 'deck-resonance',
    }, review))

# ---------- Objetivos (12) y Misiones (16) ----------
MISSION_TRAINER = {'A': ('Alderion', 'E-01'), 'L': ('Lyra', 'E-02'), 'D': ('Dorian', 'E-03'), 'N': ('Nara', 'E-04'),
                   'M': ('Maelis', 'E-05'), 'K': ('Kael', 'E-06'), 'S': ('Saira', 'E-07'), 'O': ('Oryn', 'E-08')}
for r in table_rows(editorial, 'Objetivos y misiones'):
    raw, name, cond, prize = r[0], r[1], r[2], r[3]
    review = []
    pid = raw.rstrip('*')
    if pid.startswith('OP-'):
        fam = pid[3]
        pieces.append(piece({
            'id': pid, 'family': 'objective', 'name': name, 'objectiveFamily': fam, 'legacyPoints': int(prize),
            'condition': clean(pid, cond, review), 'backGroupId': f'obj-{fam}',
        }, review))
    else:
        tname, tid = MISSION_TRAINER[pid[3]]
        pieces.append(piece({
            'id': pid, 'family': 'mission', 'name': name, 'trainerName': tname, 'recommended': raw.endswith('*'),
            'condition': clean(pid, cond, review), 'rewardText': prize, 'backGroupId': f'mission-{tid}',
        }, review))

# ---------- Losetas (41) ----------
def tile_level(pid):
    if pid.startswith('I-'):
        return 'Inicio', 'tile-start'
    if pid.startswith('L-'):
        return 'Santuario', 'tile-core-n3-l01'
    lvl = pid[:2]
    return lvl, {'N1': 'tile-n1', 'N2': 'tile-n2', 'N3': 'tile-core-n3-l01'}[lvl]
for r in table_rows(editorial, 'Losetas (41)'):
    pid, name, explore, later, enter, limits = r[0], r[1], r[2], r[3], r[4], r[5]
    review = []
    level, back = tile_level(pid)
    pieces.append(piece({
        'id': pid, 'family': 'terrain', 'name': name, 'level': level,
        'onExplore': clean(pid, explore, review), 'onEnter': clean(pid, enter, review),
        'subsequentUse': clean(pid, later, review), 'limitsText': clean(pid, limits, review),
        'backGroupId': back,
    }, review))

# ---------- Comprobaciones ----------
FAMILY_ORDER = ['beast', 'karmany', 'aeterna', 'trainer', 'equipment', 'resonance', 'objective', 'mission', 'terrain']
pieces.sort(key=lambda p: (FAMILY_ORDER.index(p['family']), p['id']))
counts = {f: sum(p['family'] == f for p in pieces) for f in FAMILY_ORDER}
for p in pieces:
    visible = ' '.join(str(v) for k, v in p.items() if k not in ('id', 'family', 'backGroupId', 'review') and isinstance(v, str))
    leak = CODE_LEAK.search(visible)
    if leak:
        p.setdefault('review', []).append(f'Código interno en texto visible: {leak.group()}')

doc = {
    'version': '0.75',
    'editorialRevision': 13,
    'generatedAt': date.today().isoformat(),
    'sources': ['axenoban/Karmany-monsta docs/rules_v075: editorial_card_text_v075.md, elemental_catalog_53.md, '
                'equipment_catalog_37.md, libro_de_reglas_v075.md §13 y §16.12'],
    'counts': {**counts, 'total': len(pieces)},
    'pieces': pieces,
}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
flagged = sum(1 for p in pieces if p.get('review'))
print(f'{OUT}: {len(pieces)} piezas {counts}; {flagged} con notas de revisión.')
