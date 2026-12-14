// Valida data/v075-canonical.json antes de desplegar Forja Studio. Sin dependencias.
// Uso: node scripts/validate-canonical.mjs [ruta.json]
// Sale con código 1 si hay errores. Las notas "review" se listan como avisos.
import fs from 'node:fs';

const file = process.argv[2] || 'data/v075-canonical.json';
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

console.log(`${file}: ${pieces.length} piezas, ${errors.length} errores, ${warnings.length} notas de revisión.`);
if (warnings.length && process.env.SHOW_REVIEW) console.log(warnings.map(w => '  · ' + w).join('\n'));
if (errors.length) { console.error(errors.map(e => '  ✗ ' + e).join('\n')); process.exit(1); }
