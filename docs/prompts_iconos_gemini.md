# Prompts de Gemini para el paquete de iconos

Versión del 14-12-2026 · acompaña al [Compendio de iconos](compendio_iconos.md)

Estos prompts se usan en el chat de Gemini donde ya se rediseñan las ilustraciones, que tiene como fuente el [Compendio de ilustración](compendio_ilustracion.md). El resultado es el paquete de iconos completo, con la ficha `iconos.json`, listo para incorporarlo al repositorio y a Forja Studio.

## Cómo usarlos

1. Abre el chat de Gemini del rediseño de ilustraciones.
2. Adjunta `compendio_iconos.md` y pega el **Prompt 1**. Gemini resume lo que entendió y no genera imágenes todavía.
3. Pega el **Prompt 2**. Gemini analiza el encargo, propone la dirección de arte y genera las dos hojas de estilo.
4. Revisa las hojas. Aprueba o pide cambios con el **Prompt 4**.
5. Pide cada icono con el **Prompt 3**. Gemini genera el emblema y, si la ficha lo pide, el sello.
6. Descarga cada imagen con el nombre exacto que indica Gemini, en la carpeta `emblema/` o `sello/`.
7. Al terminar, pide la ficha con el **Prompt 5** y guárdala como `iconos.json`.
8. Comprime la carpeta `paquete-iconos-karmany/` y entrégamela.

Si Gemini empieza a cambiar de estilo a mitad del trabajo, vuelve a adjuntar la hoja de estilo aprobada junto al Prompt 3.

## Prompt 1 · Contexto del chat

Se pega una sola vez, con `compendio_iconos.md` adjunto.

```text
Abrimos una nueva línea de trabajo en este chat: el paquete de iconos de Karmany Monsta: Forja de Resonancia.

FUENTES
1. Compendio de ilustración de Karmany (ya lo tienes en este chat): manda sobre el mundo de Vael, el tono, los seis elementos, sus colores y la paleta.
2. Compendio de iconos de Karmany (adjunto): manda sobre esta tarea. Tiene la dirección de arte, las 31 fichas de icono, los tamaños de uso, las dos versiones (emblema y sello), el formato de entrega, la lista de archivos y el esquema de iconos.json.
Si las dos fuentes chocan, en lo que toca a iconos gana el Compendio de iconos.

TU PAPEL
Eres director de arte e ilustrador del paquete. Diseñas cada icono para que exprese el lore de Vael y a la vez se reconozca de un vistazo en la mesa.

LO QUE QUIERO
- Iconos ilustrados, no pictogramas de línea ni formas básicas: pequeñas reliquias, medallas, gemas y talismanes pintados con volumen, material y luz.
- Un paquete coherente: misma luz (cálida desde arriba a la izquierda), mismo tratamiento de la Resonancia (luz turquesa contenida en el motivo) y un contenedor común por familia.
- Que cada icono conserve la silueta obligatoria de su ficha, porque los jugadores ya reconocen esas formas.

REGLAS FIJAS PARA TODAS LAS IMÁGENES DE ESTA LÍNEA
1. Formato cuadrado 1:1, a la máxima resolución disponible.
2. El icono centrado y ocupando el 80 % del lienzo, con margen igual en los cuatro lados. Brillos y partículas dentro de la silueta, sin tocar el borde.
3. Fondo blanco puro y plano: sin sombra proyectada, sin suelo, sin degradado y sin viñeta.
4. Sin texto, letras, cifras, runas que parezcan letras, marcos de carta, logotipos ni marcas de agua.
5. Una sola imagen por respuesta, salvo en las hojas de estilo.
6. Antes de cada imagen escribe una línea con su archivo, por ejemplo: «Archivo: emblema/elemento-raiz.png». Usa exactamente los nombres de la lista de entrega.
7. Después de cada imagen escribe una línea de descripción en texto (la equivalencia textual) y la línea «Siguiente: <archivo>».
8. Todo es propuesta hasta que yo lo apruebe. Lo que no salga del canon, márcalo como «propuesta».

AHORA
No generes imágenes todavía. Responde solo con:
- un resumen de 5 líneas de lo que entendiste;
- las dudas que te impedirían empezar, si las hay;
- la frase «Listo para el análisis».
```

## Prompt 2 · Análisis, propuesta y entrega del paquete

Se pega después de la respuesta al Prompt 1.

```text
Tarea completa: analiza el encargo, haz una propuesta de diseño para todo el paquete y, cuando la apruebe, prodúcelo entero y entrégalo listo para usar en Forja Studio. Trabaja por fases y no saltes ninguna.

FASE 1 · ANÁLISIS (solo texto)
a) Para cada familia (elementos, recursos, ventanas de Resonancia, marcadores, dados, recomendada y cifras) explica en 2 o 3 líneas qué debe contar y qué riesgo de lectura tiene al imprimirse pequeña. Usa los tamaños de la tabla «Cómo los usará Forja Studio».
b) Señala los iconos que se pueden confundir entre sí (por ejemplo, las tres estrellas: primer jugador, cara de triunfo y recomendada; o los cuatro escudos: Reacción, Instinto, protección PvP y Defensa) y cómo los distinguirás.
c) Lista las dudas o huecos entre el Compendio de ilustración y el Compendio de iconos, con tu propuesta para cada uno, marcada como «propuesta».

FASE 2 · PROPUESTA DE DIRECCIÓN DE ARTE (solo texto)
a) El lenguaje común del paquete en 5 a 8 líneas: materiales, luz, Resonancia, contenedor de cada familia y nivel de detalle.
b) La paleta por familia, con códigos HEX.
c) Cómo se simplifica un emblema para convertirlo en su sello.
d) Una tabla con una fila por icono y estas columnas: archivo, motivo propuesto en una línea, colores, silueta, riesgo a 3 mm y si lleva sello. Deben salir los 31 iconos de la lista de entrega.

FASE 3 · HOJAS DE ESTILO (2 imágenes)
1. «Archivo: referencia/hoja-elementos-emblema.png»: los seis emblemas de elemento en una cuadrícula de 3 × 2 sobre fondo blanco, en este orden: Raíz, Marea, Ascua (arriba); Mineral, Vendaval, Eco (abajo).
2. «Archivo: referencia/hoja-elementos-sello.png»: los mismos seis en versión sello, en la misma cuadrícula.
Después, PARA y espera. Yo respondo «Apruebo las hojas» o pido cambios. Las hojas aprobadas son la referencia de estilo de todo el paquete.

FASE 4 · PRODUCCIÓN (una imagen por respuesta)
- Sigue el orden de la lista de entrega: elementos, recursos, ventanas, marcadores, dados, recomendada y cifras.
- Para cada icono genera primero el emblema y, si su ficha dice «emblema y sello», el sello en la respuesta siguiente.
- Usa las hojas aprobadas como referencia para que todos los iconos parezcan de la misma familia.
- Respeta la silueta obligatoria de cada ficha y su color propio.
- Cada respuesta lleva: la línea «Archivo: …», la imagen, una línea de descripción y la línea «Siguiente: …».
- Si yo escribo «continúa», generas el siguiente de la lista.

FASE 5 · CONTROL (solo texto)
Cuando termines la lista, entrega una tabla de control con cada archivo y su estado: hecho, pendiente o para repetir, con el motivo en una línea. Repite los que no cumplan una regla fija o su silueta.

FASE 6 · FICHA DE ENTREGA (solo texto)
Entrega iconos.json en un único bloque de código JSON, con exactamente el esquema de la sección «Ficha de entrega» del Compendio de iconos: una entrada por icono, con archivo, ranura, clave, emblema, sello (null si no lleva), descripción, colores en HEX, estado «propuesta» y notas. Usa las claves de Forja Studio que indica cada ficha.

REGLAS
- No cambies los nombres de archivo ni inventes ranuras nuevas.
- No cambies el significado de juego de ningún icono.
- Si dudas entre dos motivos, elige el que mejor se lea pequeño y deja el otro en «notas».

Empieza ahora por las fases 1 y 2. Termina tu respuesta con «¿Genero las hojas de estilo?».
```

## Prompt 3 · Siguiente icono

Para pedir cada icono durante la Fase 4. Sustituye el nombre de archivo.

```text
Genera «emblema/elemento-marea.png» siguiendo su ficha del Compendio de iconos y la hoja de estilo aprobada. Mismo material, luz y tratamiento de la Resonancia que los anteriores. Respeta su silueta obligatoria y su color. Fondo blanco liso, cuadrado 1:1, sin texto.
```

Para el sello del mismo icono:

```text
Ahora su sello: «sello/elemento-marea.png». Misma composición que el emblema que acabas de generar, simplificada a 2 o 3 tintas planas (su color propio, obsidiana #181B20 y marfil #F0E6D2), silueta maciza y filo oscuro de grosor uniforme. Sin texturas ni detalles finos: tiene que leerse reducido a 3 mm. Fondo blanco liso, cuadrado 1:1.
```

## Prompt 4 · Corrección

Para repetir una imagen sin perder lo que ya está bien.

```text
Repite «emblema/recurso-ek.png». Conserva la composición, la luz y el estilo. Cambia solo esto: [describe el cambio, por ejemplo «el núcleo debe ser más brillante y la gota más estrecha para que quepa en el rombo»].
```

## Prompt 5 · Ficha de entrega

Si Gemini no entregó la ficha, o si cambiaste iconos después.

```text
Entrega ahora la ficha final iconos.json en un único bloque de código JSON, con el esquema de la sección «Ficha de entrega» del Compendio de iconos. Una entrada por cada icono que hayamos dado por bueno, con su descripción definitiva, sus colores en HEX y estado «propuesta». Si un icono quedó pendiente, inclúyelo con la nota «pendiente».
```

## Qué me entregas

Una carpeta comprimida con esta estructura:

```
paquete-iconos-karmany/
  referencia/   las dos hojas de estilo aprobadas
  emblema/      los emblemas, con los nombres de la lista de entrega
  sello/        los sellos, con los mismos nombres
  iconos.json   la ficha de entrega de Gemini
```

Con eso hago el resto: quito el fondo, normalizo los tamaños, vectorizo los sellos, compruebo que cada archivo coincide con su ficha, subo el paquete a `img-karmany/iconos/` e incorporo la Capa 4 a Forja Studio.
