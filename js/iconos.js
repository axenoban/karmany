// Iconos vectoriales del taller. Siempre se muestran junto a su nombre o abreviatura
// (manual físico v1.0: no depender solo del color ni solo del icono).
(function () {
  const S = (body, extra = '') => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ${extra}>${body}</svg>`;
  const st = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';

  const ICONOS = {
    // Elementos (biblia de arte §5)
    Ascua: S(`<path fill="currentColor" d="M12 2.2c1.1 3.6 5.6 5.6 5.6 10.6a5.6 5.6 0 0 1-11.2 0c0-2.8 1.6-4.4 2.7-5.5.3 1.8 1.3 2.8 2.7 3.3-.9-2.9-.7-5.9.2-8.4z"/><path fill="#fff" fill-opacity=".45" d="M12 13.2c.6 1.4 2.2 2 2.2 3.7a2.2 2.2 0 0 1-4.4 0c0-1.2.8-2 1.4-2.5.1.6.4 1 .8 1.2-.2-.8-.2-1.6 0-2.4z"/>`),
    Raíz: S(`<path ${st} d="M12 21V11"/><path fill="currentColor" d="M12 11c-1-4-4.5-5.5-7.5-5 0 3.4 2.9 5.6 7.5 5zM12 9.5c.6-3.6 3.6-5.6 7-5.3-.2 3.3-3 5.4-7 5.3z"/><path ${st} d="M12 17c-2 .2-3.6 1.2-4.6 3M12 17c2 .2 3.6 1.2 4.6 3M12 19.4c-1 .3-1.8 1-2.2 1.8"/>`),
    Mineral: S(`<path fill="currentColor" d="M7 8.5 10.5 4h4.2L19 9.6l-1.7 8.6L8 20l-4-5.4z"/><path fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-linejoin="round" d="M10.5 4 11.6 10 19 9.6M11.6 10 8 20M11.6 10 4 14.6M11.6 10l5.7 8.2"/>`),
    Vendaval: S(`<path ${st} d="M3 8.5h11.5a2.6 2.6 0 1 0-2.6-2.6M3 12.5h16a2.6 2.6 0 1 1-2.6 2.6M3 16.5h8.5a2.2 2.2 0 1 1-2.2 2.2"/>`),
    Marea: S(`<path ${st} d="M2.5 10c1.6-1.6 3.1-1.6 4.7 0s3.1 1.6 4.8 0 3.1-1.6 4.7 0 3.1 1.6 4.8 0M2.5 15.5c1.6-1.6 3.1-1.6 4.7 0s3.1 1.6 4.8 0 3.1-1.6 4.7 0 3.1 1.6 4.8 0"/>`),
    Eco: S(`<circle cx="12" cy="12" r="2.4" fill="currentColor"/><circle cx="12" cy="12" r="5.6" ${st}/><circle cx="12" cy="12" r="9" ${st} stroke-opacity=".6"/>`),

    // Recursos (biblia §15): MN hoja ancha, MR piedra con runa, EK gota con núcleo, FA cristal alargado
    MN: S(`<path fill="#5E8F45" d="M4 19C3.5 10.5 9 4.5 20 4.5c.3 9.8-5.4 15.2-16 14.5z"/><path fill="none" stroke="#E8F2D8" stroke-width="1.3" stroke-linecap="round" d="M5.5 18 15 9M9.5 14.2h3.6M8 12.5V9.4"/>`),
    MR: S(`<path fill="#7D8794" d="M5 9.5 9 5h6.5l3.8 5-1.6 7.5L11 20l-6.3-3.6z"/><path fill="none" stroke="#F1E6C8" stroke-width="1.5" stroke-linecap="round" d="M12 8.4v8.2M9.4 10.4 12 12.6l2.6-2.2"/>`),
    EK: S(`<path fill="#4C7FB8" d="M12 2.8c3.4 4.6 6.4 8.1 6.4 11.6a6.4 6.4 0 0 1-12.8 0C5.6 10.9 8.6 7.4 12 2.8z"/><circle cx="12" cy="14.4" r="2.6" fill="#DCEBFA"/><circle cx="12" cy="14.4" r="4.3" fill="none" stroke="#DCEBFA" stroke-opacity=".5" stroke-width="1"/>`),
    FA: S(`<path fill="#B392D6" d="m12 1.8 3.6 5.6-1.3 13.4L12 22.2l-2.3-1.4L8.4 7.4z"/><path fill="#EFE3FF" fill-opacity=".7" d="M12 1.8 10.2 7.6 12 21.4z"/>`),
    PL: S(`<path fill="#D9B875" d="m12 2.6 2.6 6 6.5.5-5 4.2 1.6 6.4L12 16.2l-5.7 3.5 1.6-6.4-5-4.2 6.5-.5z"/><path fill="none" stroke="#6E5420" stroke-width=".9" d="m12 2.6 2.6 6 6.5.5-5 4.2 1.6 6.4L12 16.2l-5.7 3.5 1.6-6.4-5-4.2 6.5-.5z"/>`),

    // Combate y categorías
    poder: S(`<path fill="currentColor" d="M18.9 2.6 21.4 5 11 15.4l-2.4-2.4z"/><path fill="currentColor" d="m6.5 13.6 3.9 3.9-1.5 1.5-1.2-1.2-2.8 2.8a1.3 1.3 0 0 1-1.8-1.8l2.8-2.8-1-1z"/>`),
    defensa: S(`<path fill="currentColor" d="M12 2.4 20 5.5v6c0 5.1-3.4 8.7-8 10.1-4.6-1.4-8-5-8-10.1v-6z"/><path fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" d="M12 5.3 17.3 7.4v4.2c0 3.4-2.1 6-5.3 7.2"/>`),
    riesgo: S(`<path fill="currentColor" d="M13.6 2 5 13.4h5.5L9 22l9.4-12.6h-5.6z"/>`),
    instinto: S(`<path fill="currentColor" d="M12 2.4 20 5.5v6c0 5.1-3.4 8.7-8 10.1-4.6-1.4-8-5-8-10.1v-6z"/><circle cx="12" cy="11.5" r="2.4" fill="#fff" fill-opacity=".8"/>`),
    O: S(`<path fill="currentColor" d="m4 3 9.2 9.2-1.8 1.8L2.2 4.8 2 3zM20 3l-9.2 9.2 1.8 1.8 9.2-9.2.2-1.8z"/><path fill="currentColor" d="m6 16.4 1.6 1.6-2.7 2.7-1.6-1.6zm12 0-1.6 1.6 2.7 2.7 1.6-1.6zM4.6 14l5.4 5.4-1.2 1.2-5.4-5.4zm14.8 0-5.4 5.4 1.2 1.2 5.4-5.4z"/>`),
    R: S(`<path fill="currentColor" d="M12 2.4 20 5.5v6c0 5.1-3.4 8.7-8 10.1-4.6-1.4-8-5-8-10.1v-6z"/>`),
    U: S(`<circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="currentColor" d="m15.8 8.2-2.3 5.3-5.3 2.3 2.3-5.3z"/>`),
    // Bandas de loseta
    explorar: S(`<path ${st} d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3" fill="currentColor"/>`),
    uso: S(`<path fill="currentColor" d="M8.5 11V5.2a1.4 1.4 0 0 1 2.8 0V10h.4V3.8a1.4 1.4 0 0 1 2.8 0V10h.4V5a1.4 1.4 0 0 1 2.8 0v6.5h.3V8.4a1.4 1.4 0 0 1 2.8 0v6.3c0 4-3 7.1-7 7.1h-1.3c-2.3 0-4-1-5.3-2.9L3.6 13.6a1.5 1.5 0 0 1 2.3-1.9z"/>`),
    entrada: S(`<path ${st} d="M14 3.5h5.5v17H14M3.5 12h11M10.5 7.5 15 12l-4.5 4.5"/>`),
    limite: S(`<circle cx="12" cy="12" r="9" ${st}/><path ${st} d="M12 7v6M12 16.6v.1"/>`),
    libro: S(`<path fill="currentColor" d="M3 5.2C5.8 4 8.8 4 12 5.8v14c-3.2-1.8-6.2-1.8-9-.6zM21 5.2c-2.8-1.2-5.8-1.2-9 .6v14c3.2-1.8 6.2-1.8 9-.6z"/>`),
    estrella: S(`<path fill="currentColor" d="m12 2.6 2.6 6 6.5.5-5 4.2 1.6 6.4L12 16.2l-5.7 3.5 1.6-6.4-5-4.2 6.5-.5z"/>`),
  };

  // Emblema común de reversos: libro abierto con sello hexagonal de resonancia y seis medallones elementales.
  const EMBLEMA = `<svg class="emblema" viewBox="0 0 200 200" aria-hidden="true">
    <defs><radialGradient id="emb-g" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#93BCD9" stop-opacity=".55"/><stop offset="1" stop-color="#93BCD9" stop-opacity="0"/></radialGradient></defs>
    <circle cx="100" cy="100" r="92" fill="url(#emb-g)"/>
    <circle cx="100" cy="100" r="86" fill="none" stroke="#D9B875" stroke-width="1.6"/>
    <circle cx="100" cy="100" r="80" fill="none" stroke="#D9B875" stroke-width=".7" stroke-dasharray="2 4"/>
    <polygon points="100,38 153.7,69 153.7,131 100,162 46.3,131 46.3,69" fill="none" stroke="#D9B875" stroke-width="2.2"/>
    <polygon points="100,52 141.6,76 141.6,124 100,148 58.4,124 58.4,76" fill="#161E35" fill-opacity=".55" stroke="#93BCD9" stroke-width=".9"/>
    <path d="M62 104c13-6 26-6 38 2v24c-12-8-25-8-38-2zM138 104c-13-6-26-6-38 2v24c12-8 25-8 38-2z" fill="#D9B875"/>
    <path d="M100 106V82M92 90l8-8 8 8M84 98l16-16 16 16" fill="none" stroke="#EDE4D0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    ${[0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; const x = 100 + 86 * Math.sin(r), y = 100 - 86 * Math.cos(r); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" fill="#161E35" stroke="#D9B875" stroke-width="1.4"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#93BCD9"/>`; }).join('')}
  </svg>`;

  window.KARMANY_ICONOS = ICONOS;
  window.KARMANY_EMBLEMA = EMBLEMA;
})();
