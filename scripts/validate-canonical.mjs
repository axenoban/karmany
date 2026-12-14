// Valida el catálogo v0.75 (data/v075-canonical.json) y los componentes de mesa
// (data/v075-table-components.json) antes de desplegar Forja Studio. Sin dependencias.
// Uso: node scripts/validate-canonical.mjs [catalogo.json] [componentes-mesa.json]
// Sale con código 1 si hay errores. Las notas "review" se cuentan como avisos
// (SHOW_REVIEW=1 las lista).
import fs from 'node:fs';

const file = process.argv[2] || 'data/v075-canonical.json';
const tableFile = process.argv[3] || 'data/v075-table-components.json';
const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
const errors = [];
const warnings = [];

const ELEMENTS = ['Raiz', 'Marea', 'Ascua', 'Mineral', 'Vendaval', 'Eco'];
const RES = ['MN', 'MR', 'EK', 'FA'];
const str = { type: 'string' };
const strOrNull = { type: 'string', nullable: true };
const int = { type: 'integer' };
const intOrNull = { type: 'integer', nullable: true };
const oneOf = (...values) => ({ enum: values });

// Esquema por familia: campos obligatorios, tipo y valores permitidos.
const SCHEMA = {
  beast:     { count: 24, id: /^B-\d{2}$/, fields: { name: str, tier: oneOf('Basica', 'Media', 'Compleja', 'Jefe'), element: oneOf(...ELEMENTS), defenseBase: int, ability: str, victory: str, defeat: str } },
  karmany:   { count: 28, id: /^K-\d{2}$/, fields: { name: str, level: oneOf('Inicial', 'N1', 'N2', 'N3'), element: oneOf(...ELEMENTS), power: int, linkDefense: intOrNull, acquisitionText: strOrNull, ability: str, passive: strOrNull } },
  aeterna:   { count: 1,  id: /^K-24$/,    fields: { name: str, element: oneOf(...ELEMENTS), defenseBase: int, requirementsText: str, ability: str, victory: str, defeat: str, backMicroLore: str } },
  trainer:   { count: 8,  id: /^E-0[1-8]$/, fields: { name: str, epithet: str, passive: str, active: str, setup: str, route: str, backMicroLore: strOrNull } },
  equipment: { count: 37, id: /^EQ-\d{2}$/, fields: { name: str, craftTier: oneOf('Basico', 'Avanzado', 'Ancestral'), costs: { type: 'costs' }, effect: str } },
  resonance: { count: 41, id: /^R-\d{2}$/, fields: { name: str, window: oneOf('O', 'R', 'U'), printedPower: int, effect: str } },
  objective: { count: 12, id: /^OP-[EDCA]\d{2}$/, fields: { name: str, objectiveFamily: oneOf('E', 'D', 'C', 'A'), legacyPoints: int, condition: str } },
  mission:   { count: 16, id: /^ME-[ALDNMKSO][12]$/, fields: { name: str, trainerName: str, recommended: { type: 'boolean' }, condition: str, rewardText: str } },
  terrain:   { count: 41, id: /^(I-0[1-4]|N[1-3]-\d{2}|L-01)$/, fields: { name: str, level: oneOf('Inicio', 'N1', 'N2', 'N3', 'Santuario'), onExplore: str, onEnter: str, subsequentUse: str, limitsText: strOrNull } },
};
const CODE_LEAK = /\b(?:K-\d{2}|B-\d{2}|E-0\d|R-\d{2}|N[1-3]-\d{2}|L-01|EQ-\d{2}|OP-[EDCA]\d{2}|ME-[A-Z]\d)\b/;

function check(p, key, rule) {
  const v = p[key];
  const where = `${p.id}.${key}`;
  if (v === undefined) return errors.push(`${where}: falta el campo`);
  if (v === null) { if (!rule.nullable) errors.push(`${where}: no puede ser null`); return; }
  if (rule.enum && !rule.enum.includes(v)) return errors.push(`${where}: "${v}" no es uno de ${rule.enum.join(', ')}`);
  if (rule.type === 'string' && (typeof v !== 'string' || !v.trim())) errors.push(`${where}: debe ser texto no vacío`);
  if (rule.type === 'integer' && !Number.isInteger(v)) errors.push(`${where}: debe ser entero`);
  if (rule.type === 'boolean' && typeof v !== 'boolean') errors.push(`${where}: debe ser true/false`);
  if (rule.type === 'costs') {
    if (!Array.isArray(v) || !v.length) return errors.push(`${where}: debe ser una lista de costes`);
    v.forEach((c, i) => { if (!RES.includes(c.r) || !Number.isInteger(c.n) || c.n < 1) errors.push(`${where}[${i}]: coste inválido`); });
  }
  if (typeof v === 'string' && CODE_LEAK.test(v)) errors.push(`${where}: código interno impreso (${v.match(CODE_LEAK)[0]})`);
}

const pieces = doc.pieces || [];
const seen = new Set();
for (const p of pieces) {
  if (seen.has(p.id)) errors.push(`${p.id}: id duplicado`);
  seen.add(p.id);
  const s = SCHEMA[p.family];
  if (!s) { errors.push(`${p.id}: familia desconocida "${p.family}"`); continue; }
  if (!s.id.test(p.id)) errors.push(`${p.id}: id no válido para ${p.family}`);
  if (typeof p.backGroupId !== 'string' || !p.backGroupId) errors.push(`${p.id}: falta backGroupId`);
  for (const [key, rule] of Object.entries(s.fields)) check(p, key, rule);
  for (const note of p.review || []) warnings.push(`${p.id}: ${note}`);
}
for (const [fam, s] of Object.entries(SCHEMA)) {
  const n = pieces.filter(p => p.family === fam).length;
  if (n !== s.count) errors.push(`${fam}: ${n} piezas, se esperaban ${s.count}`);
}
// Enmienda 11D: N3 y L-01 comparten reverso.
for (const p of pieces.filter(p => /^(N3-|L-01)/.test(p.id))) {
  if (p.backGroupId !== 'tile-core-n3-l01') errors.push(`${p.id}: debe usar el reverso NÚCLEO III (11D)`);
}
// Resonancias: un único reverso idéntico.
for (const p of pieces.filter(p => p.family === 'resonance')) {
  if (p.backGroupId !== 'deck-resonance') errors.push(`${p.id}: las Resonancias comparten reverso deck-resonance`);
}

// ---------------------------------------------------------------------------
// Componentes de mesa: 7 tipos, medidas en mm, caras y datos que usa cada plantilla.
// ---------------------------------------------------------------------------
const tableDoc = JSON.parse(fs.readFileSync(tableFile, 'utf8'));
const tablePieces = tableDoc.pieces || [];
const tableErrorsBefore = errors.length;
const tableWarningsBefore = warnings.length;
const isNum = (v) => typeof v === 'number' && Number.isFinite(v) && v > 0;
const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const trainerIds = new Set(pieces.filter((p) => p.family === 'trainer').map((p) => p.id));
const TABLE = {
  'board-personal': (p, e) => {
    if (!Array.isArray(p.hitos) || !p.hitos.length || p.hitos.some((h) => !isText(h.label) || !Number.isInteger(h.pl))) e('hitos: lista de { label, pl }');
    if (!Array.isArray(p.karmanySlots) || p.karmanySlots.length !== 3 || p.karmanySlots.some((k) => !isText(k.label))) e('karmanySlots: 3 huecos con label');
    if (p.equipmentSlots !== 3) e('equipmentSlots: deben ser 3 (máximo de Equipos equipados)');
    if (!isText(p.trainerSlot?.label)) e('trainerSlot.label');
    if (!Array.isArray(p.libro) || p.libro.length !== 3 || p.libro.some((b) => !isText(b.level) || !isText(b.cost) || !isText(b.capacity))) e('libro: 3 niveles { level, cost, capacity }');
    if (!Array.isArray(p.resources) || p.resources.join() !== RES.join()) e(`resources: ${RES.join(', ')}`);
    if (!Array.isArray(p.usage) || !p.usage.length || p.usage.some((u) => !isText(u.label) || !isText(u.freq))) e('usage: lista de { label, freq }');
  },
  'board-central': (p, e) => {
    if (!Number.isInteger(p.plTrack?.max) || p.plTrack.max < 1) e('plTrack.max');
    (p.plTrack?.goals || []).forEach((g) => { if (!Number.isInteger(g.value) || g.value > p.plTrack.max || !isText(g.label)) e(`plTrack.goals: meta ${g.value} inválida`); });
    if (!Array.isArray(p.market?.tiers) || p.market.tiers.length !== 3 || p.market.tiers.some((t) => !['Basico', 'Avanzado', 'Ancestral'].includes(t.key) || !isText(t.label))) e('market.tiers: Basico, Avanzado, Ancestral');
    if (!Array.isArray(p.market?.rows) || p.market.rows.length !== 2) e('market.rows: [mazo, visible]');
    if (!isText(p.objectives?.title) || !Array.isArray(p.objectives?.slots) || p.objectives.slots.length !== 4) e('objectives: título y 4 huecos');
    if (!Array.isArray(p.supply?.resources) || p.supply.resources.some((r) => !RES.includes(r))) e('supply.resources');
    if (!isText(p.aeterna?.title)) e('aeterna.title');
    if (!Array.isArray(p.resonances) || p.resonances.length !== 2) e('resonances: mazo y descarte');
    if (!Number.isInteger(p.rounds?.max) || !isText(p.rounds?.note)) e('rounds: max y note');
  },
  standee: (p, e) => {
    if (!isText(p.trainerName) || !isText(p.epithet)) e('trainerName y epithet');
    if (!trainerIds.has(p.artRef)) e(`artRef "${p.artRef}" no es un Entrenador del catálogo`);
  },
  'token-resource': (p, e) => {
    if (!RES.includes(p.resource)) e(`resource "${p.resource}"`);
    if (!Number.isInteger(p.value) || p.value < 1) e('value');
    if (!isNum(p.diameterMm) || p.trimMm[0] !== p.diameterMm || p.trimMm[1] !== p.diameterMm) e('diameterMm debe coincidir con trimMm');
  },
  marker: (p, e) => {
    if (!isNum(p.diameterMm) || p.trimMm[0] !== p.diameterMm || p.trimMm[1] !== p.diameterMm) e('diameterMm debe coincidir con trimMm');
    if (!Array.isArray(p.faces) || p.faces.length < 1 || p.faces.length > 2) e('faces: 1 o 2 caras');
    else if (p.faces.length === 2 && !p.sides.includes('back')) e('2 caras pero sin reverso en sides');
    (p.faces || []).forEach((f, i) => { if (!f.emblem && !isText(f.title)) e(`faces[${i}]: necesita título o emblema`); });
  },
  'dice-sheet': (p, e) => {
    if (!isNum(p.faceMm)) e('faceMm');
    if (!Array.isArray(p.faces) || p.faces.length !== 6 || p.faces.some((f, i) => f.n !== i + 1)) e('faces: 6 caras numeradas 1–6');
    if (!/^#[0-9A-F]{6}$/i.test(p.color || '')) e('color #RRGGBB');
    const needW = 3 * p.faceMm + 2 * 6, needH = 2 * p.faceMm + 6;
    if (p.trimMm[0] < needW || p.trimMm[1] < needH) e(`trimMm debe medir al menos ${needW} × ${needH} mm`);
  },
  reference: (p, e) => {
    for (const side of p.sides) {
      const panels = p.panels?.[side];
      if (!Array.isArray(panels) || panels.length !== 2) { e(`panels.${side}: 2 paneles`); continue; }
      panels.forEach((pn, i) => {
        if (!isText(pn.title)) e(`panels.${side}[${i}].title`);
        if (!Array.isArray(pn.sections) || !pn.sections.length || pn.sections.some((s) => !isText(s.text))) e(`panels.${side}[${i}].sections`);
        if (pn.table && (!Array.isArray(pn.table.head) || pn.table.rows.some((r) => r.length !== pn.table.head.length))) e(`panels.${side}[${i}].table: filas y cabecera no cuadran`);
      });
    }
  },
};
const NOT_PRINTED = new Set(['id', 'family', 'component', 'artRef', 'resource', 'key', 'color', 'mark', 'icon', 'emblem', 'numberStyle', 'review', 'sides']);
function scanLeaks(v, where) {
  if (typeof v === 'string') { if (CODE_LEAK.test(v)) errors.push(`${where}: código interno impreso (${v.match(CODE_LEAK)[0]})`); return; }
  if (Array.isArray(v)) { v.forEach((x, i) => scanLeaks(x, `${where}[${i}]`)); return; }
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!NOT_PRINTED.has(k)) scanLeaks(x, `${where}.${k}`);
}
for (const p of tablePieces) {
  const e = (msg) => errors.push(`${p.id}: ${msg}`);
  if (seen.has(p.id)) e('id duplicado');
  seen.add(p.id);
  if (p.family !== 'table') e('family debe ser "table"');
  if (!TABLE[p.component]) { e(`componente desconocido "${p.component}"`); continue; }
  if (!isText(p.name)) e('name');
  if (!Array.isArray(p.trimMm) || p.trimMm.length !== 2 || !p.trimMm.every(isNum)) e('trimMm: [ancho, alto] en mm');
  if (!Number.isInteger(p.quantity) || p.quantity < 1) e('quantity: entero ≥ 1');
  if (!Array.isArray(p.sides) || !p.sides.length || p.sides.some((s) => !['front', 'back'].includes(s))) e('sides: ["front"] o ["front","back"]');
  if (!Array.isArray(p.trimMm) || !Array.isArray(p.sides)) continue;
  TABLE[p.component](p, e);
  scanLeaks(p, p.id);
  for (const note of p.review || []) warnings.push(`${p.id}: ${note}`);
}
for (const c of Object.keys(TABLE)) {
  if (!tablePieces.some((p) => p.component === c)) errors.push(`${tableFile}: falta el componente ${c}`);
}

console.log(`${file}: ${pieces.length} piezas, ${tableErrorsBefore} errores, ${tableWarningsBefore} notas de revisión.`);
console.log(`${tableFile}: ${tablePieces.length} piezas de mesa (${Object.keys(TABLE).length} componentes), ${errors.length - tableErrorsBefore} errores, ${warnings.length - tableWarningsBefore} notas de revisión.`);
if (warnings.length && process.env.SHOW_REVIEW) console.log(warnings.map(w => '  · ' + w).join('\n'));
if (errors.length) { console.error(errors.map(e => '  ✗ ' + e).join('\n')); process.exit(1); }
