#!/usr/bin/env python3
"""Genera js/datos-v075.js a partir de las tablas oficiales v0.75 copiadas en docs/.

Fuentes (por prioridad para el texto visible de carta):
  1. docs/rules_v075/editorial_card_text_v075.md  (texto de cara visible, rev. 13)
  2. docs/rules_v075/libro_de_reglas_v075.md §16    (tablas completas: estadísticas,
     costes, recompensas y el texto normativo cuando el editorial dice
     "Conservar texto normativo completo")
Uso:  python3 tools/generar_datos_v075.py
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
ED = (ROOT / 'docs/rules_v075/editorial_card_text_v075.md').read_text(encoding='utf8')
LB = (ROOT / 'docs/rules_v075/libro_de_reglas_v075.md').read_text(encoding='utf8')


def rows(text, prefix):
    out = {}
    for line in text.splitlines():
        if line.startswith('| ') and re.match(r'\| ' + prefix, line):
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            out[cells[0].split(' ')[0]] = cells
    return out


INTERNAL = re.compile(r'\s*\((?:HU|SIM|SP|SYS|VC|LO|AG|VN|CL|PE|VAL)-\d+[A-Z]?\)|\s*\((?:\d+[A-D])(?: en mapa41)?\)')


def clean(t):
    t = INTERNAL.sub('', t or '').strip()
    t = re.sub(r';?\s*8B/8B-R2', '', t)
    t = re.sub(r'aplica SYS-\d+, ', 'aplica ', t).replace('según SYS-23 y reglas', 'según las reglas')
    # §16.10: la huida se rige por §6.2 aunque el texto histórico diga «retroceso».
    t = re.sub(r'[Rr]etrocede(?: 1 loseta)?', lambda m: ('H' if m.group(0)[0] == 'R' else 'h') + 'uida obligatoria', t)
    return '' if t in ('—', '-', 'Ninguna', 'Ninguno') else t


def split_name(t):
    m = re.match(r'^([A-ZÁÉÍÓÚÑ][^:.]{2,32}):\s+(.*)$', t)
    return (m.group(1), m.group(2)) if m else ('', t)


def name_elem(s):
    n, e = s.split(' / ')
    return n.strip(), e.strip()


NORMATIVO = 'Conservar texto normativo completo'

# ---------------- Karmany ----------------
ed_k = rows(ED, 'K-')
lb_k = rows(LB, 'K-')
karmany, aeterna = [], None
for kid, c in lb_k.items():
    if kid == 'K-24':
        continue
    nombre, elem = name_elem(c[1])
    nivel, poder, dfn = [x.strip() for x in c[2].split('/')]
    ob = c[3]
    pago = None
    combate = False
    if ob.startswith('Inicial'):
        pass
    else:
        o = ob.replace('Solo ', '')
        if 'combate' in o:
            combate = True
            o = re.sub(r'\s*o combate', '', o).replace('combate', '').strip()
        pago = o or None
    e = ed_k.get(kid)
    hab = clean(e[2]) if e else clean(c[4])
    pas = clean(e[3]) if e else clean(c[5])
    hn, ht = split_name(hab)
    karmany.append(dict(id=kid, nombre=nombre, elemento=elem, nivel=nivel,
                        poder=int(poder), defensa=None if dfn in ('—', '-') else int(re.sub(r'\D', '', dfn)),
                        pago=pago, combate=combate, habilidadNombre=hn, habilidad=ht, pasiva=pas,
                        img=f"ilustraciones/karmany/k-{int(kid[2:]):02d}|img/k-{int(kid[2:])}"))
karmany.sort(key=lambda k: (['Inicial', 'N1', 'N2', 'N3'].index(k['nivel']), int(k['id'][2:])))

# ---------------- Bestias + Aeterna ----------------
ed_b = rows(ED, 'B-')
lb_b = rows(LB, 'B-')
lb_b.update({k: v for k, v in rows(LB, 'K-24').items()})
CAT = lambda n: 'Básica' if n <= 6 else 'Media' if n <= 14 else 'Compleja' if n <= 21 else 'Jefe'
bestias = []
for bid, c in rows(LB, '(B-|K-24)').items():
    pass
for line in LB.split('### 16.10')[1].split('### 16.11')[0].splitlines():
    if not re.match(r'\| (B-|K-24)', line):
        continue
    c = [x.strip() for x in line.strip().strip('|').split('|')]
    bid = c[0]
    nombre, elem = name_elem(c[1])
    hab = ed_b[bid][2] if bid in ed_b else (ed_k['K-24'][2] if bid == 'K-24' else c[5])
    hn, ht = split_name(clean(hab))
    item = dict(id=bid, nombre=nombre, elemento=elem, defensa=int(re.sub(r'\D', '', c[2])),
                recompensa=clean(c[3]), derrota=clean(c[4]), habilidadNombre=hn, habilidad=ht)
    if bid == 'K-24':
        item.update(categoria='Legendario', img='ilustraciones/karmany/k-24|img/k-24',
                    derrota='Se consume el FA pagado; pierdes 2 comunes y 1 Resonancia; huida según las reglas generales.')
        aeterna = item
    else:
        n = int(bid[2:])
        item.update(categoria=CAT(n), img=f"ilustraciones/bestias/b-{n:02d}|img/b-{n:02d}")
        bestias.append(item)

# ---------------- Equipo ----------------
ed_eq = rows(ED, 'EQ-')
NIV = {'B': 'Básico', 'A': 'Avanzado', 'AN': 'Ancestral'}
equipo = []
for eid, c in rows(LB, 'EQ-').items():
    efecto = clean(ed_eq[eid][2]) if eid in ed_eq else clean(c[4])
    equipo.append(dict(id=eid, nombre=c[1], nivel=NIV[c[2]], coste=c[3], efecto=efecto,
                       img=f"ilustraciones/equipo/eq-{int(eid[3:]):02d}|img/eq-{int(eid[3:]):02d}"))
equipo.sort(key=lambda e: (['Básico', 'Avanzado', 'Ancestral'].index(e['nivel']), int(e['id'][3:])))

# ---------------- Resonancias ----------------
ed_r = rows(ED, 'R-')
resonancias = []
for rid, c in rows(LB, 'R-').items():
    e = ed_r.get(rid)
    efecto = c[5] if (not e or NORMATIVO in e[4]) else e[4]
    resonancias.append(dict(id=rid, nombre=c[1], ventana=c[2], impreso=int(c[3]), efecto=clean(efecto),
                            img=f"ilustraciones/resonancias/r-{int(rid[2:]):02d}|img/r-{int(rid[2:]):02d}"))

# ---------------- Entrenadores ----------------
entrenadores = []
for line in ED.split('## Entrenadores')[1].split('## Objetivos')[0].splitlines():
    m = re.match(r'\| (E-\d\d) ([^,|]+), ([^|]+?) \| (.*?) \| (.*?) \| (.*?) \|', line)
    if m:
        eid, nombre, titulo, pas, act, prep = m.groups()
        entrenadores.append(dict(id=eid, nombre=nombre.strip(), titulo=titulo.strip(), pasivas=clean(pas),
                                 activa=clean(act), preparacion=clean(prep), img=f"ilustraciones/entrenadores/e-{int(eid[2:]):02d}|img/e-{int(eid[2:]):02d}"))

# ---------------- Objetivos y misiones ----------------
FAM = {'E': 'Exploración', 'D': 'Desarrollo', 'C': 'Confrontación', 'A': 'Ancestral'}
ENT = {'A': 'Alderion', 'L': 'Lyra', 'D': 'Dorian', 'N': 'Nara', 'M': 'Maelis', 'K': 'Kael', 'S': 'Saira', 'O': 'Oryn'}
objetivos, misiones = [], []
for oid, c in rows(ED, 'OP-').items():
    objetivos.append(dict(id=oid, familia=FAM[oid[3]], nombre=c[1], condicion=c[2], pl=int(c[3])))
for mid, c in rows(ED, 'ME-').items():
    misiones.append(dict(id=mid.rstrip('*'), entrenador=ENT[mid[3]], nombre=c[1], condicion=c[2], premio=c[3]))

# ---------------- Losetas ----------------
losetas = []
NLV = lambda i: 'Inicio' if i.startswith('I') else 'Santuario' if i.startswith('L') else i[:2]
for tid, c in rows(ED, '(I|N1|N2|N3|L)-').items():
    losetas.append(dict(id=tid, nivel=NLV(tid), nombre=c[1], explorar=clean(c[2]), uso=clean(c[3]),
                        entrada=clean(c[4]), limites=clean(c[5]), img=f"ilustraciones/losetas/{tid}|img/{tid}"))

datos = dict(version='v0.75 · revisión editorial 13', karmany=karmany, aeterna=aeterna, bestias=bestias,
             equipo=equipo, resonancias=resonancias, entrenadores=entrenadores, objetivos=objetivos,
             misiones=misiones, losetas=losetas)
counts = {k: len(v) for k, v in datos.items() if isinstance(v, list)}
out = ROOT / 'js/datos-v075.js'
out.write_text('// Generado por tools/generar_datos_v075.py desde docs/rules_v075 (v0.75 rev. 13). No editar a mano:\n'
               '// los cambios de diseño se guardan desde el editor de la web.\n'
               'window.KARMANY_DATOS = ' + json.dumps(datos, ensure_ascii=False, indent=1) + ';\n', encoding='utf8')
print(counts, 'aeterna' if aeterna else 'SIN AETERNA')
