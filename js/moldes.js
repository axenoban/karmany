// Moldes (marcos vacíos generados aparte, sin texto) y sus zonas de texto.
// Flujo aprobado: molde fijo + ilustración independiente + texto por código, para que el diseño no
// derive entre generaciones. Las zonas se expresan en % del ancho/alto del molde recortado.
//   l = izquierda, t = arriba, w = ancho, h = alto
// Para añadir un molde nuevo: guarda el PNG/WebP con transparencia en moldes/, añade aquí su entrada
// y ajusta las zonas (el modo «Ver zonas» del taller las dibuja encima para calibrarlas).
window.KARMANY_MOLDES = {
  'bestia-hex': {
    nombre: 'Bestia · loseta hexagonal (95 mm entre lados planos)',
    src: 'moldes/bestia-hex.webp',
    forma: 'hex-plano',          // hexágono con lados planos arriba y abajo
    proporcion: 1984 / 1718,     // ancho / alto del molde recortado
    arte: { l: 0, t: 3, w: 100, h: 66 },  // ventana transparente donde va la ilustración
    zonas: {
      defensa:  { l: 24.6, t: 3.2, w: 11.4, h: 15.4 },
      nombre:   { l: 37.6, t: 5.9, w: 32.4, h: 5.4 },
      sub:      { l: 36.6, t: 12.0, w: 27.0, h: 3.6 },
      efecto:   { l: 21.5, t: 68.6, w: 57.0, h: 12.6 },
      victoria: { l: 25.2, t: 81.8, w: 23.4, h: 3.3 },
      derrota:  { l: 51.3, t: 81.8, w: 23.3, h: 3.3 },
      victoriaTxt: { l: 24.2, t: 85.4, w: 25.4, h: 8.6 },
      derrotaTxt:  { l: 50.3, t: 85.4, w: 25.3, h: 8.6 },
    },
  },
};
