// Taller Print & Play — Karmany Monsta v0.75
// Maqueta en hojas A4 los componentes de js/datos-v075.js con la plantilla visual aprobada
// (manual físico v1.0 y biblia de arte v1.0). Los cambios del editor se guardan en este navegador.
(function () {
  'use strict';
  const BASE = window.KARMANY_DATOS;
  const I = window.KARMANY_ICONOS;
  const EMBLEMA = window.KARMANY_EMBLEMA;
  const CLAVE = 'karmany-taller-v075';
  const EXT = ['.png', '.jpg', '.webp', '.jpeg'];
  const AREA = { w: 194, h: 281 };
  const AREA_HEX = { w: 202, h: 289 }; // hojas de losetas: margen de 4 mm
  const MOLDES = window.KARMANY_MOLDES || {};

  // ---------------------------------------------------------------- estado
  const AJUSTES_DEF = {
    reversos: true, gap: 2, marcas: true, ids: false, rotulos: true, rectas: false,
    arte: 1, panel: 0.94, texto: 1, hex: 100, formatoBestia: 'hex', hexBestia: 95, zonas: false, girar: true,
    recursos: { MN: 20, MR: 20, EK: 20, FA: 8 },
  };
  const estado = cargarEstado();
  function cargarEstado() {
    let e = {};
    try { e = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (_) { e = {}; }
    return {
      overrides: e.overrides || {}, orden: e.orden || {}, copias: e.copias || {},
      ocultas: e.ocultas || {}, ajustes: Object.assign({}, AJUSTES_DEF, e.ajustes || {},
        { recursos: Object.assign({}, AJUSTES_DEF.recursos, (e.ajustes || {}).recursos || {}) }),
    };
  }
  function guardar() { localStorage.setItem(CLAVE, JSON.stringify(estado)); }

  // ---------------------------------------------------------------- utilidades
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const varElem = e => `var(--${String(e || '').normalize('NFD').replace(/[̀-ͯ]/g, '')})`;
  const RES = /(\d+\s?)?\b(MN|MR|EK|FA|PL)\b/g;
  const txt = s => esc(s).replace(RES, (m, n, r) => `<span class="txt-res">${n ? n : ''}${I[r]}${r}</span>`);
  const costes = s => (String(s || '').match(/\d+\s*(MN|MR|EK|FA)/g) || []).map(p => { const [, n, r] = p.match(/(\d+)\s*(\w+)/); return { n, r }; });
  const COLOR_NIVEL = { Inicial: 'var(--n-inicial)', N1: 'var(--n1)', N2: 'var(--n2)', N3: 'var(--n3)' };
  const TXT_NIVEL = { Inicial: 'INI', N1: 'N1', N2: 'N2', N3: 'N3' };
  const NOMBRE_NIVEL = { Inicial: 'Karmany inicial', N1: 'Karmany · Nivel 1', N2: 'Karmany · Nivel 2', N3: 'Karmany · Nivel 3' };
  const COLOR_CAT = { 'Básica': '#7E9C7A', Media: '#6F8FB5', Compleja: '#9A6FB5', Jefe: '#C0504D', Legendario: '#D9B875' };
  const COLOR_EQ = { 'Básico': 'var(--n1)', Avanzado: 'var(--n2)', Ancestral: 'var(--n3)' };
  const VENTANA = { O: ['Ordinaria', 'var(--cat-o)'], R: ['Reacción', 'var(--cat-r)'], U: ['Utilidad', 'var(--cat-u)'] };
  const FAMILIA = { 'Exploración': ['#3E9E7E', 'U'], Desarrollo: ['#B4895A', 'libro'], 'Confrontación': ['#C0504D', 'O'], Ancestral: ['#D9B875', 'FA'] };
  const NIVEL_LOSETA = { Inicio: ['var(--n-inicial)', 'INI', 'Loseta de inicio'], N1: ['var(--n1)', 'N1', 'Nivel 1'], N2: ['var(--n2)', 'N2', 'Nivel 2'], N3: ['var(--n3)', 'N3', 'Nivel 3'], Santuario: ['#E9D29A', 'L', 'Loseta legendaria'] };
  const IMG_ENTRENADOR = Object.fromEntries(BASE.entrenadores.map(e => [e.nombre, e.img]));

  const encuadre = it => `object-position:${it.arteX ?? 50}% ${it.arteY ?? 50}%;transform:scale(${(it.arteZoom ?? 100) / 100});transform-origin:${it.arteX ?? 50}% ${it.arteY ?? 50}%;--x:${it.arteX ?? 50}%;--y:${it.arteY ?? 50}%;--z:${(it.arteZoom ?? 100) / 100}`;
  const imgTag = it => `<img alt="" loading="lazy" data-id="${esc(it.id)}" data-bases="${esc(it.img || '')}" style="${encuadre(it)}">`;
  const arte = (item, icono, clase = '') =>
    `<div class="arte ${clase}">${imgTag(item)}<div class="sin-arte-icono">${icono || ''}</div></div>`;
  const idPrueba = it => `<div class="id-prueba">${esc(it.id)}</div>`;
  const chipElem = e => `<div class="chip-elem">${I[e] || ''}${esc(e)}</div>`;
  const defensa = (v, etq, extra = '') => `<div class="stat--defensa-wrap" ${extra}><div class="stat stat--defensa"><b>${esc(v)}</b><span>${etq}</span></div></div>`;
  const attrs = (it, sec, clase, estilo) => `class="carta ${clase} frente" data-id="${esc(it.id)}" data-seccion="${sec}" style="${estilo}"`;

  // ---------------------------------------------------------------- frentes
  function frenteKarmany(k) {
    const pago = k.pago ? costes(k.pago).map(c => `<span class="pild">${c.n}${I[c.r]}${c.r}</span>`).join(' + ') : '';
    let obt;
    if (k.nivel === 'Inicial') obt = '<span>Karmany inicial · sin Defensa de vínculo</span>';
    else obt = [pago ? `<span class="pild-grupo">Paga ${pago}</span>` : '', pago && k.combate ? '<span>o</span>' : '',
      k.combate ? `<span class="pild pild--combate">${I.poder}Combate</span>` : ''].join(' ');
    return `<div ${attrs(k, 'karmany', 'carta--karmany' + (k.defensa != null && k.defensa !== '' ? ' con-defensa' : ''), `--acento:${COLOR_NIVEL[k.nivel]};--elem:${varElem(k.elemento)}`)}>
      ${arte(k, I[k.elemento])}
      <div class="cabecera"><div class="nombre">${esc(k.nombre)}<small>${NOMBRE_NIVEL[k.nivel] || esc(k.nivel)}</small></div><div class="insignia">${TXT_NIVEL[k.nivel] || esc(k.nivel)}</div></div>
      ${chipElem(k.elemento)}
      <div class="stat stat--poder"><b>${esc(k.poder)}</b><span>Poder</span></div>
      ${k.defensa != null && k.defensa !== '' ? defensa(k.defensa, 'Vínculo') : ''}
      <div class="panel ajustable">
        <div class="obtencion"><span class="etq">Obtención</span>${obt}</div>
        <div class="bloque-txt"><b class="etq">Habilidad</b>${k.habilidadNombre ? `<span class="hab">${esc(k.habilidadNombre)}:</span> ` : ''}${txt(k.habilidad)}</div>
        ${k.pasiva ? `<div class="bloque-txt"><b class="etq">Pasiva</b>${txt(k.pasiva)}</div>` : ''}
      </div>${idPrueba(k)}</div>`;
  }

  function frenteBestia(b) {
    const ini = { 'Básica': 'B', Media: 'M', Compleja: 'C', Jefe: 'J' }[b.categoria];
    return `<div ${attrs(b, 'bestias', 'carta--bestia', `--acento:${COLOR_CAT[b.categoria]};--elem:${varElem(b.elemento)}`)}>
      ${arte(b, I[b.elemento], 'arte--ventana')}
      <div class="cabecera"><div class="nombre">${esc(b.nombre)}<small>${b.categoria === 'Jefe' ? 'Jefe' : 'Bestia ' + esc(b.categoria).toLowerCase()}</small></div><div class="insignia">${ini}</div></div>
      ${chipElem(b.elemento)}
      ${defensa(b.defensa, 'Defensa', 'style="filter:drop-shadow(0 .5mm .8mm rgba(0,0,0,.6))"')}
      <div class="panel ajustable">
        <div class="bloque-txt"><b class="etq">Habilidad</b>${b.habilidadNombre ? `<span class="hab">${esc(b.habilidadNombre)}:</span> ` : ''}${txt(b.habilidad)}</div>
        <div class="recompensas"><div class="victoria"><b>Victoria</b>${txt(b.recompensa)}</div><div class="derrota"><b>Derrota</b>${txt(b.derrota)}</div></div>
      </div>${idPrueba(b)}</div>`;
  }

  // Bestia sobre molde: ilustración debajo, marco encima, texto en las zonas del molde.
  const zona = (z, cls, html, extra = '') => `<div class="z ${cls}" style="left:${z.l}%;top:${z.t}%;width:${z.w}%;height:${z.h}%;${extra}">${html}</div>`;
  function frenteBestiaHex(b) {
    const M = MOLDES['bestia-hex'], Z = M.zonas, a = M.arte;
    const tipo = b.categoria === 'Jefe' ? 'Jefe' : 'Bestia ' + b.categoria.toLowerCase();
    return `<div class="celda-rot frente ${estado.ajustes.girar ? '' : 'sin-girar'}" data-id="${esc(b.id)}" data-seccion="bestias" style="--alto:${estado.ajustes.hexBestia}mm;--prop:${M.proporcion}">
      <div class="molde molde--hex-plano" style="--acento:${COLOR_CAT[b.categoria]}">
        <div class="molde__arte" style="left:${a.l}%;top:${a.t}%;width:${a.w}%;height:${a.h}%"><div class="arte"><img class="arte-relleno" alt="" data-id="${esc(b.id)}" data-bases="${esc(b.img || '')}">${imgTag(b)}<div class="sin-arte-icono">${I[b.elemento]}</div></div></div>
        <img class="molde__marco" alt="" src="${M.src}">
        ${zona(Z.defensa, 'z-defensa', `<b>${esc(b.defensa)}</b><span>Defensa</span>`)}
        ${zona(Z.nombre, 'z-nombre ajustable-linea', esc(b.nombre))}
        ${zona(Z.sub, 'z-sub ajustable-linea', `${I[b.elemento]}<span>${esc(tipo)} · ${esc(b.elemento)}</span>`)}
        ${zona(Z.efecto, 'z-efecto ajustable', `<div>${b.habilidadNombre ? `<b>${esc(b.habilidadNombre)}:</b> ` : ''}${txt(b.habilidad)}</div>`)}
        ${zona(Z.victoria, 'z-barra', 'Victoria')}${zona(Z.derrota, 'z-barra', 'Derrota')}
        ${zona(Z.victoriaTxt, 'z-valor ajustable', `<div>${txt(b.recompensa)}</div>`)}${zona(Z.derrotaTxt, 'z-valor ajustable', `<div>${txt(b.derrota)}</div>`)}
        ${idPrueba(b)}
      </div></div>`;
  }
  function reversoBestiaHex(b) {
    const M = MOLDES['bestia-hex'];
    const rot = b.categoria === 'Jefe' ? 'JEFE' : 'BESTIA ' + b.categoria.toUpperCase();
    return `<div class="celda-rot celda-rot--rev ${estado.ajustes.girar ? '' : 'sin-girar'}" style="--alto:${estado.ajustes.hexBestia}mm;--prop:${M.proporcion}">
      <div class="molde molde--hex-plano molde--reverso" style="--acento:${COLOR_CAT[b.categoria]}">
        <div class="molde__arte" style="left:0;top:3%;width:100%;height:66%"><div class="arte rev-fondo">${EMBLEMA}</div></div>
        <img class="molde__marco" alt="" src="${M.src}">
        ${zona(M.zonas.efecto, 'z-rev', rot, 'top:70%')}
      </div></div>`;
  }

  function frenteAeterna(a) {
    return `<div ${attrs(a, 'aeterna', 'carta--grande carta--aeterna carta--karmany', `--elem:${varElem(a.elemento)}`)}>
      ${arte(a, I[a.elemento])}
      <div class="cabecera"><div class="nombre">${esc(a.nombre)}<small>Encuentro legendario · Santuario</small></div><div class="insignia">✦</div></div>
      ${chipElem(a.elemento)}
      ${defensa(a.defensa, 'Defensa', 'style="right:3.4mm;bottom:52mm"')}
      <div class="panel ajustable" style="height:49mm">
        <div class="obtencion"><span class="etq">Requisitos</span><span>Libro III · ${txt('1 FA')} por intento · Karmany activo disponible</span></div>
        <div class="bloque-txt"><b class="etq">Habilidad</b>${a.habilidadNombre ? `<span class="hab">${esc(a.habilidadNombre)}:</span> ` : ''}${txt(a.habilidad)}</div>
        <div class="recompensas"><div class="victoria"><b>Victoria</b>${txt(a.recompensa)}</div><div class="derrota"><b>Derrota</b>${txt(a.derrota)}</div></div>
      </div>${idPrueba(a)}</div>`;
  }

  function frenteEquipo(e) {
    return `<div ${attrs(e, 'equipo', 'carta--equipo', `--acento:${COLOR_EQ[e.nivel]}`)}>
      ${arte(e, I.estrella, 'arte--ventana')}
      <div class="cabecera"><div class="nombre">${esc(e.nombre)}<small>Equipo</small></div></div>
      <div class="nivel-banda">${esc(e.nivel)}</div>
      <div class="costes">${costes(e.coste).map(c => `<span class="coste">${c.n}${I[c.r]}</span>`).join('')}</div>
      <div class="panel ajustable"><div class="efecto-grande">${txt(e.efecto)}</div><div class="bloque-txt" style="font-size:.86em;color:#5c6b6b;text-align:center">Coste: ${txt(e.coste)}</div></div>
      ${idPrueba(e)}</div>`;
  }

  function frenteResonancia(r) {
    const [nom, col] = VENTANA[r.ventana] || [r.ventana, '#888'];
    const p = `+${esc(r.impreso)}`;
    return `<div ${attrs(r, 'resonancias', 'carta--resonancia', `--acento:${col}`)}>
      ${arte(r, I[r.ventana], 'arte--ventana')}
      <div class="esquina-poder izq">${p}</div><div class="esquina-poder der">${p}</div>
      <div class="cabecera"><div class="nombre">${esc(r.nombre)}<small>Resonancia</small></div></div>
      <div class="cat-banda">${I[r.ventana] || ''}${nom}</div>
      <div class="panel ajustable"><div class="efecto-grande">${txt(r.efecto)}</div></div>
      ${idPrueba(r)}</div>`;
  }

  function frenteEntrenador(t) {
    return `<div ${attrs(t, 'entrenadores', 'carta--entrenador carta--karmany', '--acento:var(--oro)')}>
      ${arte(t, I.libro)}
      <div class="cabecera"><div class="nombre">${esc(t.nombre)}<small>${esc(t.titulo)}</small></div></div>
      <div class="panel ajustable" style="height:50mm;max-height:none">
        <div class="bloque-txt"><b class="etq">Pasivas</b>${txt(t.pasivas)}</div>
        <div class="bloque-txt"><b class="etq">Activa · una vez por ronda</b>${txt(t.activa)}</div>
        <div class="bloque-txt"><b class="etq">Preparación</b>${txt(t.preparacion)}</div>
      </div>${idPrueba(t)}</div>`;
  }

  function frenteObjetivo(o) {
    const [col, ico] = FAMILIA[o.familia] || ['#888', 'estrella'];
    return `<div ${attrs(o, 'objetivos', 'carta--h carta--objetivo', `--acento:${col}`)}>
      <div class="vineta">${I[ico]}</div>
      <div class="premio-pl">${esc(o.pl)}${I.PL}</div>
      <div class="cuerpo"><div class="familia">Objetivo público · ${esc(o.familia)}</div><div class="nombre">${esc(o.nombre)}</div>
      <div class="condicion ajustable">${txt(o.condicion)}</div></div>${idPrueba(o)}</div>`;
  }

  function frenteMision(m) {
    const item = Object.assign({}, m, { img: m.img || IMG_ENTRENADOR[m.entrenador] || '' });
    return `<div ${attrs(m, 'misiones', 'carta--mision', '--acento:var(--etereo)')}>
      ${arte(item, I.libro, 'arte--ventana')}
      <div class="cabecera"><div class="nombre">${esc(m.nombre)}<small>Misión de ${esc(m.entrenador)}</small></div></div>
      <div class="panel ajustable"><div class="bloque-txt"><b class="etq">Condición secreta</b></div><div class="efecto-grande">${txt(m.condicion)}</div>
      <div class="premio-mision">${txt(m.premio)}</div></div>${idPrueba(m)}</div>`;
  }

  function frenteAyuda(a) { return `<div ${attrs(a, 'ayudas', 'carta--h carta--ayuda', '--acento:var(--oro)')}><div class="cuerpo ajustable">${a.html()}</div>${idPrueba(a)}</div>`; }

  const BORDE_HEX = acento => `<svg class="hex__borde" viewBox="0 0 100 115.47" preserveAspectRatio="none"><polygon points="50,.9 99.2,29.3 99.2,86.2 50,114.6 .8,86.2 .8,29.3" fill="none" stroke="${acento}" stroke-width="1.6"/><polygon points="50,3.6 96.9,30.6 96.9,84.9 50,111.9 3.1,84.9 3.1,30.6" fill="none" stroke="#161E35" stroke-opacity=".7" stroke-width=".6"/></svg>`;
  function frenteLoseta(l) {
    const [col, ins, sub] = NIVEL_LOSETA[l.nivel] || ['#888', '?', l.nivel];
    const banda = (cls, ico, abbr, titulo, t) => t ? `<div class="banda banda--${cls}"><div class="banda__ico">${I[ico]}<i>${abbr}</i></div><div class="banda__txt"><b>${titulo}</b>${txt(t)}</div></div>` : '';
    return `<div class="hex frente" data-id="${esc(l.id)}" data-seccion="losetas" style="--acento:${col};--hex-w:${estado.ajustes.hex}mm">
      <div class="hex__clip">${arte(l, I.explorar)}</div>${BORDE_HEX(col)}
      <div class="insignia">${ins}</div>
      <div class="hex__contenido"><div class="hex__titulo"><span class="nombre">${esc(l.nombre)}</span><small>${sub}</small></div>
        <div class="hex__bandas ajustable">
          ${banda('explorar', 'explorar', 'Expl.', 'Al explorar', l.explorar)}
          ${banda('uso', 'uso', 'Uso', 'Uso posterior · 1 Interactuar', l.uso)}
          ${banda('entrada', 'entrada', 'Ent.', 'Entrada', l.entrada)}
        </div>${l.limites ? `<div class="hex__limites">${txt(l.limites)}</div>` : ''}
      </div>${idPrueba(l)}</div>`;
  }

  // ---------------------------------------------------------------- reversos
  const reverso = (rotulo, sub, acento, insig, familia, clase = '') =>
    `<div class="carta reverso ${clase}" style="--acento:${acento}"><img class="fondo-img" alt="" data-bases="img/reverso-${familia}|img/reverso">${EMBLEMA}
      <div class="marca-rev">KARMANY MONSTA</div>${insig ? `<div class="insignia">${insig}</div>` : ''}
      <div class="rotulo-rev">${rotulo}${sub ? `<small>${sub}</small>` : ''}</div></div>`;
  const reversoHex = (rotulo, acento) =>
    `<div class="hex reverso-hex" style="--acento:${acento};--hex-w:${estado.ajustes.hex}mm"><div class="hex__clip">${EMBLEMA}</div>${BORDE_HEX('#D9B875')}<div class="rotulo-rev">${rotulo}</div></div>`;

  // ---------------------------------------------------------------- ayudas (contenido v0.75)
  const MATRIZ = [['Ascua', 'Raíz, Eco', 'Mineral, Marea'], ['Raíz', 'Marea, Mineral', 'Ascua, Vendaval'], ['Mineral', 'Ascua, Vendaval', 'Raíz, Eco'],
    ['Vendaval', 'Raíz, Marea', 'Mineral, Eco'], ['Marea', 'Ascua, Eco', 'Raíz, Vendaval'], ['Eco', 'Mineral, Vendaval', 'Ascua, Marea']];
  const em = e => `<span class="elem-mini" style="color:${varElem(e)}">${I[e]}${e}</span>`;
  const AYUDAS = [
    { id: 'AY-01', nombre: 'Matriz elemental', html: () => `<h4>Matriz elemental</h4><table class="tabla-ayuda"><tr><th>Elemento</th><th>Ventaja sobre</th><th>Desventaja ante</th></tr>${MATRIZ.map(r => `<tr><td>${em(r[0])}</td><td>${r[1].split(', ').map(em).join(' ')}</td><td>${r[2].split(', ').map(em).join(' ')}</td></tr>`).join('')}</table><div style="font-size:6pt;text-align:center">+1 Poder al lado favorecido en PvP; en PvE/vínculo +1 Poder del Karmany o +1 Defensa enemiga.</div>` },
    { id: 'AY-02', nombre: 'Dados', html: () => `<h4>Dados</h4><table class="tabla-ayuda"><tr><th>Cara</th><th>${I.instinto} Instinto (Defensa enemiga)</th><th>${I.riesgo} Riesgo (con permiso)</th></tr>${[['1', '−2', '−3 Poder'], ['2', '−1', 'Descarta 1 Resonancia tras el combate'], ['3', '0', '+0'], ['4', '0', '+0; roba 1 y descarta 1 tras el combate'], ['5', '+1', '+7 Poder'], ['6', '+2', '+10 Poder; si ganas, +1 PL o +2 comunes']].map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${txt(r[2])}</td></tr>`).join('')}</table>` },
    { id: 'AY-03', nombre: 'Legado e hitos', html: () => `<h4>Legado e hitos</h4><table class="tabla-ayuda"><tr><th>Fuente</th><th>PL</th><th>Hito (una vez)</th><th>PL</th></tr><tr><td>Bestia básica / media / compleja</td><td>1/2/3</td><td>Primer vínculo N2</td><td>1</td></tr><tr><td>Jefe</td><td>5–6</td><td>Primer vínculo N3</td><td>2</td></tr><tr><td>Aeterna</td><td>8</td><td>Primer Equipo avanzado creado</td><td>1</td></tr><tr><td>PvP ganado</td><td>2</td><td>Primer Equipo ancestral creado</td><td>2</td></tr><tr><td>Objetivo público</td><td>3–5</td><td>Primer Libro III</td><td>3</td></tr><tr><td>Misión</td><td>4 + ${I.FA}</td><td>Corona + Libro III</td><td>3</td></tr></table>` },
  ];

  // ---------------------------------------------------------------- secciones
  const SECCIONES = [
    { id: 'karmany', titulo: 'Karmany', items: () => BASE.karmany, frente: frenteKarmany, formato: [63, 88],
      reverso: k => reverso('KARMANY', { Inicial: 'Inicial', N1: 'Nivel 1', N2: 'Nivel 2', N3: 'Nivel 3' }[k.nivel], COLOR_NIVEL[k.nivel], TXT_NIVEL[k.nivel], 'karmany') },
    { id: 'aeterna', titulo: 'Aeterna Draconis', items: () => [BASE.aeterna], frente: frenteAeterna, formato: [70, 100],
      reverso: () => reverso('AETERNA', 'Encuentro legendario', 'var(--oro)', '✦', 'aeterna', 'carta--grande') },
    { id: 'bestias', titulo: 'Bestias y Jefes', items: () => BASE.bestias,
      get molde() { return estado.ajustes.formatoBestia === 'hex' && MOLDES['bestia-hex']; },
      get frente() { return this.molde ? frenteBestiaHex : frenteBestia; },
      get formato() { return this.molde ? 'hex-plano' : [63, 88]; },
      get reverso() { return this.molde ? reversoBestiaHex : (b => reverso(b.categoria === 'Jefe' ? 'JEFE' : 'BESTIA', b.categoria === 'Jefe' ? '' : b.categoria, COLOR_CAT[b.categoria], { 'Básica': 'B', Media: 'M', Compleja: 'C', Jefe: 'J' }[b.categoria], 'bestia')); } },
    { id: 'equipo', titulo: 'Equipo', items: () => BASE.equipo, frente: frenteEquipo, formato: [63, 88],
      reverso: e => reverso('EQUIPO', e.nivel, COLOR_EQ[e.nivel], '', 'equipo') },
    { id: 'resonancias', titulo: 'Resonancias', items: () => BASE.resonancias, frente: frenteResonancia, formato: [63, 88],
      reverso: () => reverso('RESONANCIA', '', 'var(--etereo)', '', 'resonancia') },
    { id: 'entrenadores', titulo: 'Entrenadores', items: () => BASE.entrenadores, frente: frenteEntrenador, formato: [63, 88],
      reverso: () => reverso('ENTRENADOR', '', 'var(--oro)', '', 'entrenador') },
    { id: 'objetivos', titulo: 'Objetivos públicos', items: () => BASE.objetivos, frente: frenteObjetivo, formato: [88, 63],
      reverso: o => reverso('OBJETIVO', o.familia, (FAMILIA[o.familia] || [])[0], '', 'objetivo', 'carta--h') },
    { id: 'misiones', titulo: 'Misiones de Entrenador', items: () => BASE.misiones, frente: frenteMision, formato: [63, 88],
      reverso: () => reverso('MISIÓN', 'Secreta', 'var(--etereo)', '', 'mision') },
    { id: 'losetas', titulo: 'Losetas', items: () => BASE.losetas, frente: frenteLoseta, formato: 'hex',
      reverso: l => reversoHex({ Inicio: 'INICIO', N1: 'NIVEL 1', N2: 'NIVEL 2' }[l.nivel] || 'NÚCLEO', { Inicio: 'var(--n-inicial)', N1: 'var(--n1)', N2: 'var(--n2)' }[l.nivel] || 'var(--n3)') },
    { id: 'ayudas', titulo: 'Ayudas de jugador', items: () => AYUDAS, frente: frenteAyuda, formato: [88, 63], copias: 4,
      reverso: () => reverso('AYUDA', '', 'var(--oro)', '', 'ayuda', 'carta--h') },
    { id: 'fichas', titulo: 'Fichas', especial: renderFichas },
    { id: 'dados', titulo: 'Dados de papel', especial: renderDados },
    { id: 'standees', titulo: 'Standees de Entrenador', especial: renderStandees },
  ];
  const SEC = Object.fromEntries(SECCIONES.map(s => [s.id, s]));

  function itemsDe(sec) {
    const base = sec.items().filter(Boolean).map(it => Object.assign({}, it, estado.overrides[it.id] || {}));
    const orden = estado.orden[sec.id];
    if (orden) base.sort((a, b) => { const ia = orden.indexOf(a.id), ib = orden.indexOf(b.id); return (ia < 0 ? 1e9 : ia) - (ib < 0 ? 1e9 : ib); });
    const out = [];
    base.forEach(it => { const n = estado.copias[it.id] ?? sec.copias ?? 1; for (let i = 0; i < n; i++) out.push(it); });
    return out;
  }

  // ---------------------------------------------------------------- hojas
  function hoja(sec, rotuloDer, contenido, clase = '') {
    return `<section class="hoja ${clase}" data-seccion="${sec.id}"><div class="hoja__rotulo"><span>Karmany Monsta v0.75 · ${esc(sec.titulo)}</span><span>${rotuloDer}</span></div>${contenido}</section>`;
  }
  function renderBaraja(sec) {
    const a = estado.ajustes, gap = Number(a.gap);
    const esHex = sec.formato === 'hex' || sec.formato === 'hex-plano';
    // hex-plano se imprime girado 90°: la celda mide (alto × ancho) del molde.
    const [w, h] = sec.formato === 'hex' ? [a.hex, a.hex * 1.1547] : sec.formato === 'hex-plano' ? (a.girar ? [a.hexBestia, a.hexBestia * sec.molde.proporcion] : [a.hexBestia * sec.molde.proporcion, a.hexBestia]) : sec.formato;
    const area = esHex ? AREA_HEX : AREA;
    const cols = Math.max(1, Math.floor((area.w + gap) / (w + gap)));
    const rows = Math.max(1, Math.floor((area.h + gap) / (h + gap)));
    const porHoja = cols * rows;
    const items = itemsDe(sec);
    const total = Math.ceil(items.length / porHoja);
    const grid = cs => `<div class="rejilla" style="grid-template-columns:repeat(${cols},${w}mm);grid-auto-rows:${h}mm">${cs.join('')}</div>`;
    const hueco = esHex ? `<div class="hueco" style="width:${w}mm;height:${h}mm"></div>` : '<div class="hueco"></div>';
    const hojaSec = (rot, cont) => hoja(sec, rot, cont, esHex ? 'hoja--ajustada' : '');
    let html = '';
    for (let p = 0; p < total; p++) {
      const trozo = items.slice(p * porHoja, (p + 1) * porHoja);
      html += hojaSec(`Frentes · hoja ${p + 1}/${total}`, grid(trozo.map(sec.frente)));
      if (a.reversos) {
        const celdas = [];
        for (let r = 0; r < Math.ceil(trozo.length / cols); r++) {
          const fila = trozo.slice(r * cols, r * cols + cols);
          while (fila.length < cols) fila.push(null);
          fila.reverse().forEach(it => celdas.push(it ? sec.reverso(it) : hueco));
        }
        html += hojaSec(`Reversos · hoja ${p + 1}/${total} · doble cara, borde largo`, grid(celdas));
      }
    }
    return html;
  }

  function renderFichas(sec) {
    const r = estado.ajustes.recursos;
    const NOM = { MN: 'Materia Natural', MR: 'Materia Rúnica', EK: 'Energía Kármica', FA: 'Fragmento Ancestral' };
    const FONDO = { MN: '#DCE8C8', MR: '#D9DDE3', EK: '#D6E5F5', FA: '#E6DAF3' };
    const recursos = Object.keys(NOM).map(k => `<div class="grupo-fichas"><h5>${I[k]} ${k} · ${NOM[k]} (${r[k]})</h5><div class="fichas" style="justify-content:flex-start">${Array.from({ length: r[k] }, () => `<div class="ficha" style="--d:17mm;--fondo:${FONDO[k]};--acento:#28334F">${I[k]}</div>`).join('')}</div></div>`).join('');
    const bestias = BASE.bestias.map(b => Object.assign({}, b, estado.overrides[b.id] || {}));
    const ficha = (b, d) => `<div class="ficha" style="--d:${d}mm;--acento:${COLOR_CAT[b.categoria]}"><img alt="" data-id="${esc(b.id)}" data-bases="${esc(b.img)}"><div class="ficha-txt">${esc(b.nombre)}</div></div>`;
    return hoja(sec, 'Recursos', `<div class="titulo-hoja">Fichas de recursos <small>Ø17 mm · sin límite de existencias: usa sustitutos si faltan</small></div>${recursos}`) +
      hoja(sec, 'Marcadores de encuentro', `<div class="titulo-hoja">Marcadores de Bestia y Jefe <small>Ø30 mm Bestias · Ø35 mm Jefes · Ø25 mm Santuario</small></div>
        <div class="grupo-fichas"><h5>Bestias (21)</h5><div class="fichas">${bestias.filter(b => b.categoria !== 'Jefe').map(b => ficha(b, 30)).join('')}</div></div>
        <div class="grupo-fichas"><h5>Jefes (3)</h5><div class="fichas">${bestias.filter(b => b.categoria === 'Jefe').map(b => ficha(b, 35)).join('')}</div></div>
        <div class="grupo-fichas"><h5>Santuario inactivo (1)</h5><div class="fichas"><div class="ficha" style="--d:25mm;--fondo:#161E35"><div class="ficha-txt centro" style="color:#D9B875">Santuario<br>inactivo</div></div></div></div>`);
  }

  function renderDados(sec) {
    const red = (titulo, caras, fondo, ico) => {
      const pos = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]];
      const celdas = Array(12).fill('<div class="cara cara-vacia"></div>');
      caras.forEach((c, i) => { const [f, col] = pos[i]; celdas[f * 4 + col] = `<div class="cara" style="--fondo:${fondo}">${I[ico]}${c[0]}${c[1] ? `<small>${c[1]}</small>` : ''}</div>`; });
      return `<div><div class="titulo-hoja" style="width:auto">${I[ico]} ${titulo}</div><div class="red-dado">${celdas.join('')}</div></div>`;
    };
    return hoja(sec, 'Recortar, plegar y pegar', `<div class="titulo-hoja">Dados de papel · caras de 22 mm <small>Si tienes D6 físicos, usa la ayuda de jugador</small></div><div class="dados">
      ${red('Instinto', [['−2', 'Defensa'], ['−1', 'Defensa'], ['0', ''], ['0', ''], ['+1', 'Defensa'], ['+2', 'Defensa']], '#3D5F8F', 'instinto')}
      ${red('Riesgo', [['−3', 'Poder'], ['2', 'Descarta 1'], ['+0', ''], ['+0', 'Roba 1, descarta 1'], ['+7', 'Poder'], ['+10', 'Poder · bono si ganas']], '#8F3B2B', 'riesgo')}
    </div>`);
  }

  function renderStandees(sec) {
    const ts = BASE.entrenadores.map(t => Object.assign({}, t, estado.overrides[t.id] || {}));
    const cara = (t, inv) => `<div class="standee__cara ${inv ? 'inv' : ''}"><img alt="" data-id="${esc(t.id)}" data-bases="${esc(t.img)}"><div class="standee__nombre">${esc(t.nombre)}</div></div>`;
    return hoja(sec, 'Figuras planas · base Ø25 mm', `<div class="titulo-hoja">Standees de Entrenador <small>Recorta, pliega por las líneas y pega en una base de Ø25 mm</small></div>
      <div class="standees">${ts.map(t => `<div class="standee">${cara(t, true)}<div class="standee__pliegue">PLIEGUE · BASE</div>${cara(t, false)}</div>`).join('')}</div>`);
  }

  // ---------------------------------------------------------------- imágenes
  const cacheUrl = new Map(); // base -> url | null
  const subidas = new Map();  // id -> objectURL
  function probar(url) { return new Promise(ok => { const im = new Image(); im.onload = () => ok(true); im.onerror = () => ok(false); im.src = url; }); }
  async function resolverBase(base) {
    if (cacheUrl.has(base)) return cacheUrl.get(base);
    const p = (async () => { if (/\.\w{3,4}$/.test(base)) return (await probar(base)) ? base : null; for (const e of EXT) if (await probar(base + e)) return base + e; return null; })();
    cacheUrl.set(base, p);
    const r = await p; cacheUrl.set(base, r); return r;
  }
  async function cargarImagenes(root) {
    const imgs = [...root.querySelectorAll('img[data-bases]')];
    await Promise.all(imgs.map(async im => {
      const id = im.dataset.id;
      let url = id && subidas.get(id);
      if (!url) for (const b of im.dataset.bases.split('|').filter(Boolean)) { url = await resolverBase(b); if (url) break; }
      const cont = im.closest('.arte');
      if (url) { im.src = url; cont && cont.classList.remove('vacio'); im.closest('.reverso') && im.closest('.reverso').classList.add('con-imagen'); im.classList.remove('vacio'); }
      else { cont && cont.classList.add('vacio'); im.classList.add('vacio'); if (!cont) im.style.display = 'none'; }
    }));
  }
  const idb = {
    abrir() { return this._db || (this._db = new Promise((ok, ko) => { const r = indexedDB.open('karmany-taller', 1); r.onupgradeneeded = () => r.result.createObjectStore('imagenes'); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); })); },
    async op(modo, fn) { const db = await this.abrir(); return new Promise((ok, ko) => { const tx = db.transaction('imagenes', modo); const req = fn(tx.objectStore('imagenes')); tx.oncomplete = () => ok(req && req.result); tx.onerror = () => ko(tx.error); }); },
    poner(id, blob) { return this.op('readwrite', s => s.put(blob, id)); },
    quitar(id) { return this.op('readwrite', s => s.delete(id)); },
    async todo() { const db = await this.abrir(); return new Promise(ok => { const out = []; const c = db.transaction('imagenes').objectStore('imagenes').openCursor(); c.onsuccess = () => { const cur = c.result; if (cur) { out.push([cur.key, cur.value]); cur.continue(); } else ok(out); }; c.onerror = () => ok(out); }); },
  };

  // ---------------------------------------------------------------- ajuste de texto
  function ajustarTextos(root) {
    root.querySelectorAll('.ajustable-linea').forEach(el => {
      el.style.fontSize = ''; const base = parseFloat(getComputedStyle(el).fontSize); let s = base;
      while (el.scrollWidth > el.clientWidth + 0.5 && s > base * 0.5) { s -= 0.25; el.style.fontSize = s + 'px'; }
    });
    root.querySelectorAll('.ajustable').forEach(el => {
      el.style.fontSize = '';
      const base = parseFloat(getComputedStyle(el).fontSize);
      let s = base;
      while (el.scrollHeight > el.clientHeight + 0.5 && s > base * (el.classList.contains('z-valor') ? 0.45 : 0.6)) { s -= 0.25; el.style.fontSize = s + 'px'; }
      el.classList.toggle('desborda', el.scrollHeight > el.clientHeight + 0.5);
    });
  }

  // ---------------------------------------------------------------- render global
  const lienzo = () => document.getElementById('hojas');
  function aplicarAjustes() {
    const a = estado.ajustes, r = document.documentElement.style, b = document.body.classList;
    r.setProperty('--gap', a.gap + 'mm'); r.setProperty('--arte-opacidad', a.arte); r.setProperty('--panel-opacidad', a.panel); r.setProperty('--texto-escala', a.texto);
    b.toggle('marcas-corte', !!a.marcas); b.toggle('mostrar-ids', !!a.ids); b.toggle('sin-rotulos', !a.rotulos); b.toggle('esquinas-rectas', !!a.rectas); b.toggle('ver-zonas', !!a.zonas);
  }
  function render() {
    aplicarAjustes();
    const y = window.scrollY;
    lienzo().innerHTML = SECCIONES.filter(s => !estado.ocultas[s.id]).map(s => s.especial ? s.especial(s) : renderBaraja(s)).join('');
    window.scrollTo(0, y);
    pintarControles();
    requestAnimationFrame(() => ajustarTextos(lienzo()));
    cargarImagenes(lienzo());
  }

  // ---------------------------------------------------------------- panel de control
  function pintarControles() {
    const host = document.getElementById('secciones');
    host.innerHTML = SECCIONES.map(s => {
      const n = document.querySelectorAll(`.hoja[data-seccion="${s.id}"]`).length;
      return `<button type="button" class="btn seccion-toggle ${estado.ocultas[s.id] ? 'apagada' : ''}" data-sec="${s.id}"><span>${esc(s.titulo)}</span><span>${estado.ocultas[s.id] ? 'oculta' : n + ' h.'}</span></button>`;
    }).join('');
    const total = document.querySelectorAll('.hoja').length;
    document.getElementById('total-hojas').textContent = `${total} hojas A4`;
  }
  function enlazarControles() {
    const a = estado.ajustes;
    document.querySelectorAll('[data-ajuste]').forEach(el => {
      const k = el.dataset.ajuste;
      const sub = k.split('.');
      const leer = () => sub.length > 1 ? a[sub[0]][sub[1]] : a[k];
      if (el.type === 'checkbox') el.checked = !!leer(); else el.value = leer();
      const out = document.querySelector(`[data-valor="${k}"]`);
      const mostrar = () => { if (out) out.textContent = el.type === 'range' ? (k === 'gap' ? el.value + ' mm' : Math.round(el.value * 100) + ' %') : ''; };
      mostrar();
      el.addEventListener(el.type === 'range' ? 'input' : 'change', () => {
        let v = el.type === 'checkbox' ? el.checked : el.type === 'range' || el.type === 'number' || el.dataset.num ? Number(el.value) : el.value;
        if (sub.length > 1) a[sub[0]][sub[1]] = v; else a[k] = v;
        guardar(); mostrar();
        if (['arte', 'panel'].includes(k)) aplicarAjustes();
        else if (['texto', 'marcas', 'ids', 'rotulos', 'rectas', 'zonas'].includes(k)) { aplicarAjustes(); requestAnimationFrame(() => ajustarTextos(lienzo())); }
        else { clearTimeout(enlazarControles.t); enlazarControles.t = setTimeout(render, el.type === 'range' ? 250 : 0); }
      });
    });
    document.getElementById('secciones').addEventListener('click', e => {
      const b = e.target.closest('[data-sec]'); if (!b) return;
      estado.ocultas[b.dataset.sec] = !estado.ocultas[b.dataset.sec]; guardar(); render();
    });
    document.getElementById('mostrar-todo').onclick = () => { estado.ocultas = {}; guardar(); render(); };
    document.getElementById('ocultar-todo').onclick = () => { SECCIONES.forEach(s => estado.ocultas[s.id] = true); guardar(); render(); };
    document.getElementById('imprimir').onclick = () => window.print();
    document.querySelectorAll('[data-modo]').forEach(b => b.onclick = () => cambiarModo(b.dataset.modo));
    document.getElementById('exportar').onclick = exportar;
    document.getElementById('importar').onchange = importar;
    document.getElementById('restablecer').onclick = () => {
      if (!confirm('¿Borrar todos los cambios de diseño, orden y copias guardados en este navegador? Las imágenes subidas también se eliminan.')) return;
      localStorage.removeItem(CLAVE); idb.todo().then(t => Promise.all(t.map(([k]) => idb.quitar(k)))).finally(() => location.reload());
    };
  }

  // ---------------------------------------------------------------- modos: editar y acomodar
  let modo = '';
  function cambiarModo(m) {
    modo = modo === m ? '' : m;
    document.body.classList.toggle('modo-editar', modo === 'editar');
    document.body.classList.toggle('modo-acomodar', modo === 'acomodar');
    document.querySelectorAll('[data-modo]').forEach(b => b.classList.toggle('btn--activo', b.dataset.modo === modo));
    document.querySelectorAll('.frente').forEach(f => f.draggable = modo === 'acomodar');
    if (modo !== 'editar') cerrarEditor();
  }
  function buscarItem(sec, id) { return SEC[sec].items().find(it => it && it.id === id); }

  const SELECTS = { elemento: ['Ascua', 'Raíz', 'Mineral', 'Vendaval', 'Marea', 'Eco'], nivel: null, ventana: ['O', 'R', 'U'], categoria: ['Básica', 'Media', 'Compleja', 'Jefe'], familia: Object.keys(FAMILIA) };
  const NIVELES = { karmany: ['Inicial', 'N1', 'N2', 'N3'], equipo: ['Básico', 'Avanzado', 'Ancestral'], losetas: ['Inicio', 'N1', 'N2', 'N3', 'Santuario'] };
  const ETIQ = { habilidadNombre: 'Nombre de habilidad', pago: 'Coste de vínculo (pago)', combate: 'Se puede vincular por combate', img: 'Ruta de imagen (sin extensión)', explorar: 'Al explorar', uso: 'Uso posterior', entrada: 'Entrada', limites: 'Límites', preparacion: 'Preparación', condicion: 'Condición', impreso: 'Poder impreso' };
  let editando = null;
  function abrirEditor(sec, id) {
    const s = SEC[sec]; const base = buscarItem(sec, id); if (!base || sec === 'ayudas') return;
    const it = Object.assign({}, base, estado.overrides[id] || {});
    editando = { sec, id };
    const campos = Object.keys(base).filter(k => k !== 'id' && typeof base[k] !== 'function' && !k.startsWith('arte')).map(k => {
      const v = it[k], lbl = ETIQ[k] || k.charAt(0).toUpperCase() + k.slice(1);
      const ops = k === 'nivel' ? NIVELES[sec] : SELECTS[k];
      if (ops) return `<div class="control"><label>${lbl}</label><select name="${k}">${ops.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select></div>`;
      if (typeof base[k] === 'boolean') return `<label class="check"><input type="checkbox" name="${k}" ${v ? 'checked' : ''}> ${lbl}</label>`;
      if (typeof base[k] === 'number' || k === 'defensa') return `<div class="control"><label>${lbl}</label><input type="number" name="${k}" value="${v ?? ''}"></div>`;
      if (String(base[k] ?? '').length > 38) return `<div class="control"><label>${lbl}</label><textarea name="${k}">${esc(v)}</textarea></div>`;
      return `<div class="control"><label>${lbl}</label><input type="text" name="${k}" value="${esc(v)}"></div>`;
    }).join('');
    const ed = document.getElementById('editor');
    ed.innerHTML = `<h3>${esc(it.nombre || id)}</h3><div class="sub">${esc(s.titulo)} · ${esc(id)} · los cambios se guardan en este navegador</div>
      <div class="previa-arte" id="previa-arte"></div>
      <div class="control"><label>Subir ilustración (se guarda en este navegador)</label><input type="file" accept="image/*" id="subir-img"></div>
      <div class="fila-btn" style="margin-bottom:12px"><button class="btn" id="quitar-img" type="button">Quitar imagen subida</button></div>
      <form id="form-editor">${campos}
        <div class="control"><label>Encuadre horizontal <span>${it.arteX ?? 50} %</span></label><input type="range" min="0" max="100" name="arteX" value="${it.arteX ?? 50}"></div>
        <div class="control"><label>Encuadre vertical <span>${it.arteY ?? 50} %</span></label><input type="range" min="0" max="100" name="arteY" value="${it.arteY ?? 50}"></div>
        <div class="control"><label>Zoom de ilustración <span>${it.arteZoom ?? 100} %</span></label><input type="range" min="100" max="250" name="arteZoom" value="${it.arteZoom ?? 100}"></div>
        <div class="control"><label>Copias a imprimir</label><input type="number" min="0" max="40" name="__copias" value="${estado.copias[id] ?? s.copias ?? 1}"></div>
        <div class="fila-btn"><button class="btn btn--oro" type="submit">Guardar</button><button class="btn" type="button" id="restablecer-carta">Restablecer carta</button><button class="btn" type="button" id="cerrar-editor">Cerrar</button></div>
      </form>`;
    ed.classList.add('abierto');
    const previa = async () => { let u = subidas.get(id); if (!u) for (const b of String(it.img || IMG_ENTRENADOR[it.entrenador] || '').split('|').filter(Boolean)) { u = await resolverBase(b); if (u) break; } document.getElementById('previa-arte').style.backgroundImage = u ? `url("${u}")` : 'none'; };
    previa();
    document.getElementById('form-editor').onsubmit = ev => {
      ev.preventDefault();
      const f = new FormData(ev.target), cambios = {};
      Object.keys(base).forEach(k => {
        if (typeof base[k] === 'function' || k === 'id') return;
        let v = typeof base[k] === 'boolean' ? f.has(k) : f.get(k);
        if (typeof base[k] === 'number' || k === 'defensa') v = v === '' || v == null ? null : Number(v);
        if (JSON.stringify(v) !== JSON.stringify(base[k] ?? (k === 'defensa' ? null : base[k]))) cambios[k] = v;
      });
      [['arteX', 50], ['arteY', 50], ['arteZoom', 100]].forEach(([k, d]) => { const v = Number(f.get(k)); if (v !== d) cambios[k] = v; });
      if (Object.keys(cambios).length) estado.overrides[id] = cambios; else delete estado.overrides[id];
      const c = Number(f.get('__copias')); if (c === (s.copias ?? 1)) delete estado.copias[id]; else estado.copias[id] = c;
      guardar(); render();
    };
    document.getElementById('restablecer-carta').onclick = () => { delete estado.overrides[id]; delete estado.copias[id]; guardar(); render(); abrirEditor(sec, id); };
    document.getElementById('cerrar-editor').onclick = cerrarEditor;
    document.getElementById('subir-img').onchange = async ev => {
      const file = ev.target.files[0]; if (!file) return;
      await idb.poner(id, file); if (subidas.has(id)) URL.revokeObjectURL(subidas.get(id));
      subidas.set(id, URL.createObjectURL(file)); render(); previa();
    };
    document.getElementById('quitar-img').onclick = async () => { await idb.quitar(id); if (subidas.has(id)) URL.revokeObjectURL(subidas.get(id)); subidas.delete(id); render(); previa(); };
  }
  function cerrarEditor() { document.getElementById('editor').classList.remove('abierto'); editando = null; }

  function enlazarLienzo() {
    const L = lienzo();
    L.addEventListener('click', e => { if (modo !== 'editar') return; const f = e.target.closest('.frente'); if (f) abrirEditor(f.dataset.seccion, f.dataset.id); });
    let arrastrado = null;
    L.addEventListener('dragstart', e => { const f = e.target.closest('.frente'); if (!f || modo !== 'acomodar') return; arrastrado = f; f.classList.add('arrastrando'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', f.dataset.id); });
    L.addEventListener('dragend', () => { document.querySelectorAll('.arrastrando,.destino').forEach(x => x.classList.remove('arrastrando', 'destino')); arrastrado = null; });
    L.addEventListener('dragover', e => { const f = e.target.closest('.frente'); if (!arrastrado || !f || f.dataset.seccion !== arrastrado.dataset.seccion) return; e.preventDefault(); document.querySelectorAll('.destino').forEach(x => x.classList.remove('destino')); f.classList.add('destino'); });
    L.addEventListener('drop', e => {
      const f = e.target.closest('.frente'); if (!arrastrado || !f) return; e.preventDefault();
      const sec = f.dataset.seccion; if (sec !== arrastrado.dataset.seccion) return;
      const ids = [...new Set(itemsDe(SEC[sec]).map(i => i.id))];
      const desde = arrastrado.dataset.id, hasta = f.dataset.id; if (desde === hasta) return;
      ids.splice(ids.indexOf(desde), 1); ids.splice(ids.indexOf(hasta) + (ids.indexOf(hasta) >= 0 ? 0 : 0), 0, desde);
      estado.orden[sec] = ids; guardar(); render(); cambiarModo('acomodar'); cambiarModo('acomodar');
    });
  }

  // ---------------------------------------------------------------- exportar / importar
  function exportar() {
    const blob = new Blob([JSON.stringify({ formato: 'karmany-taller', version: 'v0.75', overrides: estado.overrides, orden: estado.orden, copias: estado.copias, ocultas: estado.ocultas, ajustes: estado.ajustes }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'karmany-diseno-v075.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function importar(ev) {
    const file = ev.target.files[0]; if (!file) return;
    file.text().then(t => { const d = JSON.parse(t); if (d.formato !== 'karmany-taller') throw new Error('formato');
      ['overrides', 'orden', 'copias', 'ocultas'].forEach(k => estado[k] = d[k] || {}); if (d.ajustes) Object.assign(estado.ajustes, d.ajustes);
      guardar(); location.reload(); }).catch(() => alert('El archivo no es un diseño exportado desde este taller.'));
  }

  // ---------------------------------------------------------------- arranque
  async function iniciar() {
    try { (await idb.todo()).forEach(([k, blob]) => subidas.set(k, URL.createObjectURL(blob))); } catch (_) { /* sin IndexedDB: se ignoran subidas */ }
    document.getElementById('version').textContent = BASE.version;
    enlazarControles(); enlazarLienzo(); render();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ajustarTextos(lienzo()));
    window.addEventListener('beforeprint', () => ajustarTextos(lienzo()));
  }
  window.KarmanyTaller = { render, estado, ajustarTextos };
  iniciar();
})();
