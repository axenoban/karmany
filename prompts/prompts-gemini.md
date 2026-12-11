# Prompts para Gemini (Nano Banana) · Karmany Monsta v0.75

> Generado por `tools/generar_prompts.py`. No editar a mano: regenerar tras cambiar datos.

## Cómo trabajar

1. **Nunca** pedir la carta o loseta completa. Se piden por separado el **molde** (marco) y la **ilustración**.
2. En cada conversación de Gemini adjunta como referencia una ilustración ya aprobada (p. ej. `ilustraciones/bestias/b-02.jpg`, Picorroca) para fijar el estilo.
3. Guarda el resultado con el nombre indicado en **Destino** (png/jpg/webp, ~1400 px de lado mayor basta para la web; el original a máxima resolución va a Google Drive).
4. Abre `index.html`: la web toma la imagen sola. Si no, súbela desde el editor (botón ✎ → Imagen) y ajusta el encuadre con los deslizadores.

### Bloque común (se incluye ya en cada prompt)

> PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos.

## 1 · Moldes (marcos vacíos)

Un molde es el marco decorativo **sin ningún texto ni ilustración**. Pide la ventana del arte y las zonas de texto en un **color plano verde croma (#00FF00)** para poder volverlas transparentes. El molde de Bestia hexagonal ya existe (`moldes/bestia-hex.webp`): úsalo como referencia de estilo para que todos los marcos sean de la misma familia.

### Molde · Carta Karmany vertical 63×88 mm (proporción 5:7)

**Destino:** `moldes/karmany-carta.png` (PNG con transparencia o croma #00FF00)

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: marco vacío de componente de juego de mesa, Carta Karmany vertical 63×88 mm (proporción 5:7). Marco de carta vertical ornamentado en índigo y oro. Arriba, cartela horizontal para el nombre. Ventana de ilustración grande en la mitad superior (≈60 % de la altura). Círculo en la esquina superior izquierda para el elemento y medallones inferiores izquierdo y derecho para Poder y Defensa. Panel inferior de pergamino marfil (#EDE4D0) para el texto de habilidad. Vista frontal plana, sin perspectiva, simetría exacta, bordes nítidos, fondo exterior en verde croma #00FF00. Las zonas de texto quedan vacías: no escribas nada en ellas.
```

### Molde · Carta de Equipo vertical 63×88 mm

**Destino:** `moldes/equipo-carta.png` (PNG con transparencia o croma #00FF00)

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: marco vacío de componente de juego de mesa, Carta de Equipo vertical 63×88 mm. Marco de forja: bronce y oro sobre índigo, remaches discretos. Cartela de nombre arriba, medallón de coste en la esquina superior derecha, ventana de objeto centrada y panel de texto inferior. Vista frontal plana, sin perspectiva, simetría exacta, bordes nítidos, fondo exterior en verde croma #00FF00. Las zonas de texto quedan vacías: no escribas nada en ellas.
```

### Molde · Carta de Resonancia vertical 63×88 mm

**Destino:** `moldes/resonancia-carta.png` (PNG con transparencia o croma #00FF00)

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: marco vacío de componente de juego de mesa, Carta de Resonancia vertical 63×88 mm. Marco etéreo con filigrana de ondas concéntricas en azul etéreo (#93BCD9) y oro. Cartela de nombre, gema en la esquina superior izquierda para la ventana de juego, ventana de arte ovalada y panel inferior. Vista frontal plana, sin perspectiva, simetría exacta, bordes nítidos, fondo exterior en verde croma #00FF00. Las zonas de texto quedan vacías: no escribas nada en ellas.
```

### Molde · Ficha de Entrenador vertical

**Destino:** `moldes/entrenador-carta.png` (PNG con transparencia o croma #00FF00)

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: marco vacío de componente de juego de mesa, Ficha de Entrenador vertical. Marco heráldico de retrato, índigo y oro, cartela de nombre y subtítulo, ventana de retrato alta y panel de texto amplio. Vista frontal plana, sin perspectiva, simetría exacta, bordes nítidos, fondo exterior en verde croma #00FF00. Las zonas de texto quedan vacías: no escribas nada en ellas.
```

### Molde · Loseta de terreno hexagonal de punta arriba, 100 mm entre lados planos

**Destino:** `moldes/loseta-terreno.png` (PNG con transparencia o croma #00FF00)

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: marco vacío de componente de juego de mesa, Loseta de terreno hexagonal de punta arriba, 100 mm entre lados planos. Solo el borde: anillo hexagonal fino de piedra y oro desgastado, con tres bandas horizontales planas (superior, media e inferior) en verde croma. Todo el interior en verde croma. Vista frontal plana, sin perspectiva, simetría exacta, bordes nítidos, fondo exterior en verde croma #00FF00. Las zonas de texto quedan vacías: no escribas nada en ellas.
```

### Molde · Reverso común de carta 63×88 mm

**Destino:** `moldes/reverso.png` (PNG con transparencia o croma #00FF00)

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: marco vacío de componente de juego de mesa, Reverso común de carta 63×88 mm. Patrón simétrico índigo con constelaciones doradas finas y un emblema circular central vacío (sin letras). Debe ser idéntico por ambos ejes para impresión a doble cara. Vista frontal plana, sin perspectiva, simetría exacta, bordes nítidos, fondo exterior en verde croma #00FF00. Las zonas de texto quedan vacías: no escribas nada en ellas.
```

## 2 · Ilustraciones

Marcadas ✅ las que ya existen en `ilustraciones/` o `img/`. Las Karmany, Bestias, Entrenadores y Losetas ya tienen arte en `img/`; regenerarlas es opcional (solo si se quiere unificar estilo).

### 2.1 Equipo

### Cristal de Crecimiento (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Cristal de Crecimiento, objeto de Equipo de Vael. Función visual: +2 Poder contra Bestias. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Guante Rúnico (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Guante Rúnico, objeto de Equipo de Vael. Función visual: Tu primera Resonancia ordinaria de +0 impreso jugada en combate cada ronda obtiene +2 Poder. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Báculo de Bruma (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Báculo de Bruma, objeto de Equipo de Vael. Función visual: Tras Explorar, +2 Poder próximo combate de ese turno. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Daga de Resonancia (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Daga de Resonancia, objeto de Equipo de Vael. Función visual: Después de PvP roba 1. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Armadura de Terracota (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-10.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Armadura de Terracota, objeto de Equipo de Vael. Función visual: Primera derrota contra Bestia de ronda: pierde 2 básicos menos. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Capa de Bruma (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-11.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Capa de Bruma, objeto de Equipo de Vael. Función visual: Primera derrota contra Bestia de ronda: roba 1 Resonancia. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Escudo de Raíz (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-12.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Escudo de Raíz, objeto de Equipo de Vael. Función visual: +2 Poder al defender PvP. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Brazal de Piedra (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-13.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Brazal de Piedra, objeto de Equipo de Vael. Función visual: En tu primera pérdida involuntaria de MN o MR de cada ronda, evita hasta 2 unidades en total, a elección. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Pico Rúnico (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-19.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Pico Rúnico, objeto de Equipo de Vael. Función visual: Recolectar MR: +2 MR una vez/ronda. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Botas Ligeras (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-20.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Botas Ligeras, objeto de Equipo de Vael. Función visual: Una vez por ronda, tras completar una llegada voluntaria a N2 o superior, puedes moverte gratis a una revelada adyacente. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Brújula de Vael (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-21.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Brújula de Vael, objeto de Equipo de Vael. Función visual: Antes de Explorar mira una oculta adyacente. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Mochila Reforzada (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-22.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Mochila Reforzada, objeto de Equipo de Vael. Función visual: Límite de mano 7. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Colgante de Armonía (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-28.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Colgante de Armonía, objeto de Equipo de Vael. Función visual: Una vez por ronda, paga 1 recurso común menos al vincular un Karmany. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Piedra de Calma (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-29.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Piedra de Calma, objeto de Equipo de Vael. Función visual: Después de perder PvP roba 1. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Amuleto de Raíz (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-30.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Amuleto de Raíz, objeto de Equipo de Vael. Función visual: Al final del turno sin combate roba 1. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Medallón del Eco (Básico) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-31.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Medallón del Eco, objeto de Equipo de Vael. Función visual: La primera vez por ronda que juegues una Resonancia +0, roba 1 Resonancia y descarta 1. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Núcleo Lumínico (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-05.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Núcleo Lumínico, objeto de Equipo de Vael. Función visual: Una vez/ronda antes de combatir roba 2, conserva 1 y descarta otra. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Sello de Impacto (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-06.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Sello de Impacto, objeto de Equipo de Vael. Función visual: Primera victoria media/compleja de ronda +1 PL. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Anillo del Eco (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-07.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Anillo del Eco, objeto de Equipo de Vael. Función visual: Una vez/ronda repetir Riesgo y conservar resultado. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Manto de Serenidad (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-14.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Manto de Serenidad, objeto de Equipo de Vael. Función visual: Una vez por ronda, evita 1 descarte de Resonancia de tu mano impuesto por una Bestia ordinaria. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Coraza Rúnica (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-15.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Coraza Rúnica, objeto de Equipo de Vael. Función visual: Una vez/ronda ignora efecto negativo cara 1/2 de Riesgo. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Guardia del Libro (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-16.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Guardia del Libro, objeto de Equipo de Vael. Función visual: Una vez/ronda después de perder combate roba 2, conserva 1. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Lámpara de Ruinas (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-23.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Lámpara de Ruinas, objeto de Equipo de Vael. Función visual: En tu primera exploración N2 de cada ronda con encuentro obligatorio, mira la primera carta del mazo del encuentro antes de robar: déjala arriba o al fondo. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Cuerda de Atalaya (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-24.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Cuerda de Atalaya, objeto de Equipo de Vael. Función visual: Una vez por ronda, tras completar una exploración o llegada voluntaria a revelada, puedes moverte gratis a una revelada adyacente. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Kit de Artesano (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-25.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Kit de Artesano, objeto de Equipo de Vael. Función visual: Primer Equipo básico fabricado de ronda cuesta 1 común menos. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Reliquia de Vínculo (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-32.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Reliquia de Vínculo, objeto de Equipo de Vael. Función visual: Una vez por ronda, paga 2 recursos comunes menos al vincular un Karmany N2. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Tótem del Guardián (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-33.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Tótem del Guardián, objeto de Equipo de Vael. Función visual: +2 Poder contra Bestia que tiene ventaja elemental sobre activo. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Sello del Santuario (Avanzado) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-34.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Sello del Santuario, objeto de Equipo de Vael. Función visual: +4 Poder contra Legendarios. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Prisma Ancestral (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-08.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Prisma Ancestral, objeto de Equipo de Vael. Función visual: En cada combate, añade +2 Poder a una Resonancia ordinaria comprometida que elijas. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Catalizador de Aeterna (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-09.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Catalizador de Aeterna, objeto de Equipo de Vael. Función visual: +4 Poder contra Jefes o Legendarios. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Placa Ancestral (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-17.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Placa Ancestral, objeto de Equipo de Vael. Función visual: En tu primera derrota de cada ronda contra Bestia compleja o Jefe, evita todas las pérdidas de recursos comunes de esa derrota. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Velo de Aeterna (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-18.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Velo de Aeterna, objeto de Equipo de Vael. Función visual: Contra Jefe/Legendario hasta dos ordinarias en lugar de ordinaria + reacción. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Taladro de Cristal (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-26.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Taladro de Cristal, objeto de Equipo de Vael. Función visual: Una vez por partida, tras fabricar este Equipo, tu primera obtención de FA por loseta o victoria contra Bestia te concede +1 FA. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Mapa de las Derivas (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-27.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Mapa de las Derivas, objeto de Equipo de Vael. Función visual: Antes de Explorar en el núcleo mira hasta dos ocultas adyacentes del grupo N3/L-01 y elige. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Fragmento del Libro (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-35.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Fragmento del Libro, objeto de Equipo de Vael. Función visual: Una vez por partida, recupera una Resonancia propia jugada al finalizar su resolución (en combate, después de las consecuencias). Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Corona de Resonancia (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-36.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Corona de Resonancia, objeto de Equipo de Vael. Función visual: +3 PL inmediata una vez al reunir Corona equipada y Libro III. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Égida del Equilibrio (Ancestral) · ⬜ pendiente

**Destino:** `ilustraciones/equipo/eq-37.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Égida del Equilibrio, objeto de Equipo de Vael. Función visual: +3 Poder contra Jefes/Legendarios y reduce hasta 1 bono Defensa de habilidad propia enemiga. Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro discreto; no añadir accesorios ajenos ni inscripciones legibles. COMPOSICIÓN: objeto centrado con margen de recorte, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### 2.2 Resonancias

### Impulso Lumínico (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Impulso Lumínico, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Victoria: +2 EK. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Golpe Salvaje (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Golpe Salvaje, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Después del combate, descarta 1 carta de tu mano. Si tu combatiente no tiene permiso propio aplicable de Riesgo, esta carta permite lanzarlo con resultados 1–6 completos. Ese dado no puede repetirse ni modificarse mediante otro efecto. No concede segundo dado. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Corte de Bruma (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Corte de Bruma, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Si llegaste a tu loseta actual mediante Mover o Explorar este turno, roba 2 Resonancias y descarta 1 después del compromiso. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Embate de Raíz (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Embate de Raíz, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: +2 adicional contra Bestias. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Furia Controlada (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-05.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Furia Controlada, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Solo PvP legal. Si pierdes, descarta 1 Resonancia adicional de tu mano si tienes. Autoriza Riesgo con caras 1–6 completas aun sin permiso propio; no combina con otro efecto que permita dado en ese PvP. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Chispa del Libro (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-06.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Chispa del Libro, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Libro II/III: roba 2 y descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Golpe Certero (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-07.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Golpe Certero, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Si ganas PvE o vínculo igualando la Defensa final y esta carta aportó Poder positivo, roba 1 Resonancia. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Resonancia Creciente (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-08.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Resonancia Creciente, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: +2 si no usa Riesgo. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Ruptura Rúnica (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-09.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Ruptura Rúnica, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Victoria contra Bestia: +2 MR. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Pulso de Batalla (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-10.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Pulso de Batalla, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: En PvP, +2 Poder adicional si el rival comprometió una ordinaria, o +1 si pasó. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Destello Final (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-11.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Destello Final, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Desde ronda 6, excepto contra Aeterna. Descarta 2 comunes después. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Ira del Santuario (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-12.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Ira del Santuario, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: +3 contra Jefe/Legendario. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Defensa Instintiva (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-13.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Defensa Instintiva, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Si pierde contra Bestia/Jefe/Legendario, roba 1 Resonancia. +3 legal también en PvP. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Guardia de Raíz (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-14.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Guardia de Raíz, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Derrota contra Bestia: evita recursos; roba 1 si evita al menos uno. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Reflejo Kármico (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-15.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Reflejo Kármico, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Si pierde PvP, roba 1 Resonancia. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Escudo Breve (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-16.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Escudo Breve, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Reduce hasta 2 comunes de penalización si pierde. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Paso Cubierto (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-17.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Paso Cubierto, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Tras perder contra Bestia/Jefe/Legendario, roba 2 Resonancias y descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Calma Interior (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-18.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Calma Interior, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Cancela descarte de 1 Resonancia por derrota; si cancela, roba 1 y descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Piel de Bruma (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-19.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Piel de Bruma, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Tras perder contra Bestia, Jefe o Legendario, recupera al cierre tu Resonancia ordinaria jugada, si existe. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Última Defensa (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-20.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Última Defensa, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: Si pierde, roba 2 y descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Paso Silencioso (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-21.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Paso Silencioso, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Antes de un combate obligatorio contra Bestia ordinaria: evita ese encuentro, excepto Cuernillo Verde B-05, Jefes, Legendarios, vínculo y PvP. Queda en origen legal, la loseta revelada y Bestia bloqueando; no victoria, botín, entrada ni nuevo movimiento gratuito. Acción de Mover/Explorar consumida si ya iniciada; si no hay origen legal no usar. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Mirada del Sendero (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-22.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Mirada del Sendero, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Antes de Explorar, mira 1 loseta oculta adyacente. Si es N1, puedes mirar otra N1 adyacente. Después roba 1 Resonancia y descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Visita Segura (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-23.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Visita Segura, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Tras llegar a una revelada N2 o superior mediante la acción Mover, roba 2 Resonancias y descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Avance Ligero (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-24.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Avance Ligero, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Muévete 1 loseta revelada adicional legal, según las reglas de entrada/bloqueo. Si terminas en N2 o superior, roba 1 Resonancia. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Rastreo de Vael (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-25.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Rastreo de Vael, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Si revelas N2, puedes mirar la primera Bestia antes de combatir. Si combates esa Bestia, +2 Poder total; ocupa cupo ordinario. No sumar dos veces el impreso. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Eco del Bosque (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-26.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Eco del Bosque, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Al explorar N1, recolecta 2 MN adicionales; al explorar N2 o superior, obtén 1 EK en su lugar. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Brújula Espiritual (ventana U) · ✅ ya existe

**Destino:** `ilustraciones/resonancias/r-27.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Brújula Espiritual, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Antes de Explorar mira una oculta adyacente N3 o Santuario; si es Santuario roba 1, si no roba 1 y descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Camino Abierto (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-28.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Camino Abierto, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Después de explorar, puedes moverte a una loseta revelada adyacente; aplica bloqueo, llegada legal y límites. Impreso +0. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Pulso de Vínculo (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-29.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Pulso de Vínculo, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: +2 adicional en vínculo por combate. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Llamado Sereno (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-30.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Llamado Sereno, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Al Llamar, mira 3 Karmany en lugar de 2. Si no intentas vincular ninguno, obtén 1 EK. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Cambio de Guardia (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-31.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Cambio de Guardia, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Solo preparación antes de compromiso/Instinto, requiere reserva disponible. Cambia activo por uno en reserva sin gastar acción; nuevo activo +1 Poder. Consume reacción. No transferir bonos propios del activo anterior ni devolver costes; fijar afinidad con el definitivo. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Resonancia Compartida (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-32.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Resonancia Compartida, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: +2 si combatiente vinculado esta ronda. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Marca de Confianza (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-33.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Marca de Confianza, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Al vincular mediante pago con al menos 1 común descontable, reduce el coste en 1 común. Si vinculas con éxito, roba 1 Resonancia. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Eco de Compañía (ventana U) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-34.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Eco de Compañía, carta de Resonancia de ventana utilitaria (recursos, movimiento, información). Fenómeno visual que evoca: Final de turno con 2+ Karmany: roba 2 descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Contraimpulso (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-35.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Contraimpulso, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Reacción tras revelar ordinaria comprometida por rival en PvP, +2 Poder total (no +4). No contra pase ni reacción; ambos que cumplen pueden elegir simultáneamente. Consume reacción; no encadenar Contraimpulsos. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Mano Rápida (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-36.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Mano Rápida, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Tras perder PvP, recupera al cierre tu Resonancia ordinaria jugada, si existe. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Instinto de Caza (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-37.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Instinto de Caza, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: +2 contra Bestia. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Reserva Oculta (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-38.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Reserva Oculta, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Tras perder recursos básicos por derrota, roba 1 descarta 1. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Destino Cambiante (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-39.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Destino Cambiante, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Después de lanzar Riesgo, elige repetir (conservar nuevo resultado), convertir 1→3 o cancelar descarte de cara 2. Repetición/conversión comparte límite con Oryn y Anillo; protección no modifica cara. No combinar con EQ-07 en mismo combate. Respetar B-23, R-02 y R-40. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Último Aliento (ventana R) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-40.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Último Aliento, carta de Resonancia de ventana reactiva (defensa, respuesta). Fenómeno visual que evoca: Tras modificadores y Riesgo, si provisionalmente pierde por 0–4 (0 solo empate del atacante PvP), +4 Poder total o lanzar Riesgo si no lo lanzó y es legal; no ambos. Dado sin repetir ni convertir. Cupo libre de reacción; no encadenar otro Último Aliento ni reabrir compromiso. Recalcular R-08 y efecto Aeterna cuando corresponda. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Convergencia elemental (ventana O) · ⬜ pendiente

**Destino:** `ilustraciones/resonancias/r-41.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Convergencia elemental, carta de Resonancia de ventana ofensiva (ataque, impulso). Fenómeno visual que evoca: +2 adicional contra Jefes/Legendarios con ventaja elemental. Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números. COMPOSICIÓN: composición uniforme y centrada, proporción 4:3 horizontal. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### 2.3 Karmany

### Terrakor (Raíz, Inicial) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Terrakor, Karmany de elemento Raíz (vegetación y raíces vivas, tonos verde musgo #719B56), nivel Inicial. Habilidad «». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Aquaris (Marea, Inicial) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Aquaris, Karmany de elemento Marea (agua y corrientes, tonos azul profundo #527FAE), nivel Inicial. Habilidad «». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Pyrox (Ascua, Inicial) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Pyrox, Karmany de elemento Ascua (fuego y brasas, tonos cobre #B9704B), nivel Inicial. Habilidad «». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Lumirra (Eco, Inicial) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Lumirra, Karmany de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5), nivel Inicial. Habilidad «». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Zephyr (Vendaval, Inicial) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-25.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Zephyr, Karmany de elemento Vendaval (viento y cielo abierto, tonos aguamarina #79AEB2), nivel Inicial. Habilidad «». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Umbrio (Eco, Inicial) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-26.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Umbrio, Karmany de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5), nivel Inicial. Habilidad «». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Gemmir (Mineral, Inicial) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-27.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Gemmir, Karmany de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4), nivel Inicial. Habilidad «». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Vulkai (Ascua, Inicial) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-28.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Vulkai, Karmany de elemento Ascua (fuego y brasas, tonos cobre #B9704B), nivel Inicial. Habilidad «». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Floravia (Raíz, N1) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-05.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Floravia, Karmany de elemento Raíz (vegetación y raíces vivas, tonos verde musgo #719B56), nivel N1. Habilidad «Vitalidad de raíces». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Brisu (Vendaval, N1) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-06.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Brisu, Karmany de elemento Vendaval (viento y cielo abierto, tonos aguamarina #79AEB2), nivel N1. Habilidad «Reflejo veloz». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Rocerno (Mineral, N1) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-07.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Rocerno, Karmany de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4), nivel N1. Habilidad «Coraza pétrea». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Mistolin (Marea, N1) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-08.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Mistolin, Karmany de elemento Marea (agua y corrientes, tonos azul profundo #527FAE), nivel N1. Habilidad «Velo de niebla». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Verdan (Raíz, N1) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-09.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Verdan, Karmany de elemento Raíz (vegetación y raíces vivas, tonos verde musgo #719B56), nivel N1. Habilidad «Fortaleza natural». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Brumak (Marea, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-10.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Brumak, Karmany de elemento Marea (agua y corrientes, tonos azul profundo #527FAE), nivel N2. Habilidad «Dominio de niebla». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Rauk Colmillo (Vendaval, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-11.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Rauk Colmillo, Karmany de elemento Vendaval (viento y cielo abierto, tonos aguamarina #79AEB2), nivel N2. Habilidad «Caza feroz». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Nimbara (Marea, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-12.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Nimbara, Karmany de elemento Marea (agua y corrientes, tonos azul profundo #527FAE), nivel N2. Habilidad «Manto de lluvia». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Ferrak (Mineral, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-13.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Ferrak, Karmany de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4), nivel N2. Habilidad «Mandíbula rúnica». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Selenix (Eco, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-14.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Selenix, Karmany de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5), nivel N2. Habilidad «Eco victorioso». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Lignar (Raíz, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-15.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Lignar, Karmany de elemento Raíz (vegetación y raíces vivas, tonos verde musgo #719B56), nivel N2. Habilidad «Raíces de apoyo». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Volcrin (Ascua, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-16.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Volcrin, Karmany de elemento Ascua (fuego y brasas, tonos cobre #B9704B), nivel N2. Habilidad «Llamarada de ceniza». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Orial (Eco, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-17.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Orial, Karmany de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5), nivel N2. Habilidad «Guardia lumínica». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Torkal (Mineral, N2) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-18.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Torkal, Karmany de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4), nivel N2. Habilidad «Caparazón de ruinas». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Velkar (Vendaval, N3) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-19.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Velkar, Karmany de elemento Vendaval (viento y cielo abierto, tonos aguamarina #79AEB2), nivel N3. Habilidad «Acecho preciso». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Dravok (Ascua, N3) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-20.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Dravok, Karmany de elemento Ascua (fuego y brasas, tonos cobre #B9704B), nivel N3. Habilidad «Furia de obsidiana». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Celestia (Eco, N3) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-21.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Celestia, Karmany de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5), nivel N3. Habilidad «Amparo del santuario». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Runakar (Mineral, N3) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-22.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Runakar, Karmany de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4), nivel N3. Habilidad «Fuerza titánica». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Eryndra (Eco, N3) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-23.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Eryndra, Karmany de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5), nivel N3. Habilidad «Resonancia ascendente». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Thalvyr (Marea, N3) · ⬜ pendiente

**Destino:** `ilustraciones/karmany/k-29.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Thalvyr, Karmany de elemento Marea (agua y corrientes, tonos azul profundo #527FAE), nivel N3. Habilidad «Corriente ancestral». Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto. COMPOSICIÓN: sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Aeterna Draconis (Aeterna) · ✅ ya existe

**Destino:** `ilustraciones/karmany/k-24.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Aeterna Draconis, entidad legendaria del Santuario. Encuadre monumental, memoria y estasis, santuario helado; no definir anatomía no confirmada. COMPOSICIÓN: proporción 7:10 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### 2.4 Bestias

### Garravol (Vendaval) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Garravol, bestia salvaje de elemento Vendaval (viento y cielo abierto, tonos aguamarina #79AEB2). Habilidad «Reflejos de caza». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Picorroca (Mineral) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Picorroca, bestia salvaje de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4). Habilidad «Fisura expuesta». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Raicillo Feral (Raíz) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Raicillo Feral, bestia salvaje de elemento Raíz (vegetación y raíces vivas, tonos verde musgo #719B56). Habilidad «Raíces resistentes». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Murciélago Bruma (Marea) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Murciélago Bruma, bestia salvaje de elemento Marea (agua y corrientes, tonos azul profundo #527FAE). Habilidad «Sigilo de niebla». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Cuernillo Verde (Raíz) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-05.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Cuernillo Verde, bestia salvaje de elemento Raíz (vegetación y raíces vivas, tonos verde musgo #719B56). Habilidad «Embestida contenida». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Limo de Runa (Eco) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-06.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Limo de Runa, bestia salvaje de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5). Habilidad «Amortiguación rúnica». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Terranuk (Mineral) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-07.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Terranuk, bestia salvaje de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4). Habilidad «Coraza de roca». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Brumacerno (Marea) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-08.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Brumacerno, bestia salvaje de elemento Marea (agua y corrientes, tonos azul profundo #527FAE). Habilidad «Niebla densa». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Garraespina (Raíz) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-09.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Garraespina, bestia salvaje de elemento Raíz (vegetación y raíces vivas, tonos verde musgo #719B56). Habilidad «Acecho de espinas». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Vigía de Atalaya (Vendaval) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-10.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Vigía de Atalaya, bestia salvaje de elemento Vendaval (viento y cielo abierto, tonos aguamarina #79AEB2). Habilidad «Ataque desde lo alto». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Escarabajo Rúnico (Mineral) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-11.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Escarabajo Rúnico, bestia salvaje de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4). Habilidad «Caparazón rúnico». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Aullador de Bruma (Eco) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-12.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Aullador de Bruma, bestia salvaje de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5). Habilidad «Aullido disonante». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Raptor de Ruinas (Ascua) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-13.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Raptor de Ruinas, bestia salvaje de elemento Ascua (fuego y brasas, tonos cobre #B9704B). Habilidad «Hostigamiento». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Feraluz (Eco) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-14.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Feraluz, bestia salvaje de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5). Habilidad «Hambre de resonancia». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Vermis de Cristal (Mineral) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-15.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Vermis de Cristal, bestia salvaje de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4). Habilidad «Blindaje cristalino». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Colmillo de Ceniza (Ascua) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-16.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Colmillo de Ceniza, bestia salvaje de elemento Ascua (fuego y brasas, tonos cobre #B9704B). Habilidad «Ceniza abrasadora». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Guardián del Umbral (Eco) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-17.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Guardián del Umbral, bestia salvaje de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5). Habilidad «Sello del umbral». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Cervix de Obsidiana (Ascua) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-18.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Cervix de Obsidiana, bestia salvaje de elemento Ascua (fuego y brasas, tonos cobre #B9704B). Habilidad «Golpe de obsidiana». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Brumagor (Marea) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-19.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Brumagor, bestia salvaje de elemento Marea (agua y corrientes, tonos azul profundo #527FAE). Habilidad «Presión de bruma». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Raíz Devora (Raíz) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-20.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Raíz Devora, bestia salvaje de elemento Raíz (vegetación y raíces vivas, tonos verde musgo #719B56). Habilidad «Raíces opresoras». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Centinela Rúnico (Eco) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-21.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Centinela Rúnico, bestia salvaje de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5). Habilidad «Interferencia rúnica». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Custodio del Santuario (Mineral) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-22.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Custodio del Santuario, bestia salvaje de elemento Mineral (roca, cristal y metal, tonos gris acero #8996A4). Habilidad «Barrera ancestral». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Drakmaw (Ascua) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-23.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Drakmaw, bestia salvaje de elemento Ascua (fuego y brasas, tonos cobre #B9704B). Habilidad «Rugido intimidante». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Eco de Aeterna (Eco) · ✅ ya existe

**Destino:** `ilustraciones/bestias/b-24.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Eco de Aeterna, bestia salvaje de elemento Eco (energía espiritual y ecos resonantes, tonos violeta #9A81B5). Habilidad «Memoria distorsionada». Presencia de encuentro, escala sugerida, sin gore. COMPOSICIÓN: criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), fondo de su hábitat que se funde hacia los bordes. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### 2.5 Entrenadores

### Alderion — Explorador Errante · ✅ ya existe

**Destino:** `ilustraciones/entrenadores/e-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Alderion, entrenador/a, «Explorador Errante». Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto. COMPOSICIÓN: proporción 3:4 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Lyra — Guardiana de Vínculo · ✅ ya existe

**Destino:** `ilustraciones/entrenadores/e-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Lyra, entrenador/a, «Guardiana de Vínculo». Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto. COMPOSICIÓN: proporción 3:4 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Dorian — Duelista de Vael · ✅ ya existe

**Destino:** `ilustraciones/entrenadores/e-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Dorian, entrenador/a, «Duelista de Vael». Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto. COMPOSICIÓN: proporción 3:4 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Nara — Forjadora Kármica · ✅ ya existe

**Destino:** `ilustraciones/entrenadores/e-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Nara, entrenador/a, «Forjadora Kármica». Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto. COMPOSICIÓN: proporción 3:4 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Maelis — Tejedora de Resonancia · ✅ ya existe

**Destino:** `ilustraciones/entrenadores/e-05.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Maelis, entrenador/a, «Tejedora de Resonancia». Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto. COMPOSICIÓN: proporción 3:4 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Kael — Cazador del Umbral · ✅ ya existe

**Destino:** `ilustraciones/entrenadores/e-06.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Kael, entrenador/a, «Cazador del Umbral». Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto. COMPOSICIÓN: proporción 3:4 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Saira — Cartógrafa de Terrenos · ✅ ya existe

**Destino:** `ilustraciones/entrenadores/e-07.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Saira, entrenador/a, «Cartógrafa de Terrenos». Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto. COMPOSICIÓN: proporción 3:4 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Oryn — Apostador del Eco · ✅ ya existe

**Destino:** `ilustraciones/entrenadores/e-08.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Oryn, entrenador/a, «Apostador del Eco». Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto. COMPOSICIÓN: proporción 3:4 vertical. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### 2.6 Losetas de terreno

### Refugio del Valle Jade (Inicio) · ✅ ya existe

**Destino:** `ilustraciones/losetas/I-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Refugio del Valle Jade. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Campamento del Río Bruma (Inicio) · ✅ ya existe

**Destino:** `ilustraciones/losetas/I-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Campamento del Río Bruma. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Puesto Rocoso (Inicio) · ✅ ya existe

**Destino:** `ilustraciones/losetas/I-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Puesto Rocoso. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Sendero del Primer Vínculo (Inicio) · ✅ ya existe

**Destino:** `ilustraciones/losetas/I-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Sendero del Primer Vínculo. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Bosque de Raíces (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Bosque de Raíces. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Mina Pequeña (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Mina Pequeña. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Arroyo Kármico (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Arroyo Kármico. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Campamento Antiguo (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Campamento Antiguo. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Sendero Verde (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-05.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Sendero Verde. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Claro de Resonancia (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-06.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Claro de Resonancia. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Ruinas del Eco (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-07.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Ruinas del Eco. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Puente de Musgo (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-08.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Puente de Musgo. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Pradera de Luma (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-09.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Pradera de Luma. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Pozo de Bruma (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-10.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Pozo de Bruma. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Rocas del Alba (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-11.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Rocas del Alba. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Sendero Partido (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-12.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Sendero Partido. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Refugio Menor (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-13.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Refugio Menor. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Hierbas de Vael (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-14.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Hierbas de Vael. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Taller Improvisado (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-15.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Taller Improvisado. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Fuente Serena (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-16.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Fuente Serena. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Colina de Guardia (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-17.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Colina de Guardia. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Cruce de Raíces (N1) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N1-18.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Cruce de Raíces. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Nido de Bruma (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Nido de Bruma. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Bosque de Vínculo (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Bosque de Vínculo. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Ruinas del Eco (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Ruinas del Eco. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Atalaya Exterior (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Atalaya Exterior. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Paso de Cristal (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-05.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Paso de Cristal. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Santuario Quebrado (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-06.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Santuario Quebrado. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Garganta del Aullido (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-07.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Garganta del Aullido. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Refugio de Karmany (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-08.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Refugio de Karmany. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Mercado de Ruinas (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-09.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Mercado de Ruinas. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Puente de Atalaya (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-10.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Puente de Atalaya. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Nido Salvaje (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-11.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Nido Salvaje. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Obelisco Menor (N2) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N2-12.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Obelisco Menor. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Arena de Ruinas (N3) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N3-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Arena de Ruinas. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Forja Antigua (N3) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N3-02.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Forja Antigua. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Cueva de Cristal Ancestral (N3) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N3-03.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Cueva de Cristal Ancestral. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Puerta del Santuario (N3) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N3-04.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Puerta del Santuario. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Santuario del Eco Ancestral (N3) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N3-05.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Santuario del Eco Ancestral. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Fisura Ancestral (N3) · ✅ ya existe

**Destino:** `ilustraciones/losetas/N3-06.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Fisura Ancestral. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

### Santuario de Aeterna (Santuario) · ✅ ya existe

**Destino:** `ilustraciones/losetas/L-01.png`

```text
PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo (#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, HUD ni códigos. SUJETO: Territorio de Vael: Santuario de Aeterna. Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para figuras; sin rutas obligatorias, símbolos ni UI. COMPOSICIÓN: lienzo cuadrado recortable a hexágono regular. Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una alternativa y márcala como no canónica.
```

