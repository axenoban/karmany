# Motor de reglas y formato de contenido

## Objetivo

El motor de reglas debe ser determinista, testeable y compartible entre servidor y herramientas. El cliente Unity no debe resolver resultados criticos: solo presenta estado, pide decisiones al jugador y envia acciones.

## Proyecto

- `src/Karmany.Rules`: libreria C# del motor.
- `tests/Karmany.Rules.Tests`: prueba de consola sin dependencias externas.
- `content/core/core.content.json`: primer set de contenido.
- `content/schema/content.schema.json`: contrato del formato.
- `tools/validate-content.mjs`: validador rapido de referencias.

## Estado cubierto

La primera version implementa:

- carga de contenido JSON;
- validacion de IDs estables;
- validacion de referencias a recursos y efectos;
- validacion de cartas y mazos;
- setup determinista por semilla;
- tablero hexagonal axial;
- loseta inicial revelada;
- losetas ocultas alrededor del origen;
- jugadores con entrenador y Karmany activo;
- recursos inicializados;
- mercado inicial de equipo;
- mazo de Resonancias;
- mano de jugador;
- descarte de mazo;
- turnos de 60 segundos desde contenido;
- expiracion de turno;
- exploracion de loseta adyacente;
- movimiento a loseta revelada adyacente;
- efectos `grant_resource`, `lose_resource`, `gain_legacy_points`, `composite`;
- efecto `peek_tiles` como informacion privada conocida por jugador;
- efecto `draw_cards` con robo real y decision de descarte;
- efecto `modify_power` como bono consumible en el siguiente combate;
- combate basico por poder contra defensa.
- compra de equipo desde mercado;
- condicion de victoria por objetivo de PL.

## Principios

- El estado cambia por acciones validadas.
- Todo resultado importante emite eventos secuenciados.
- Los efectos complejos empiezan como eventos pendientes hasta modelar sus decisiones.
- Las decisiones pendientes bloquean nuevas acciones hasta resolverse o expirar por tiempo.
- Las reglas deben poder probarse sin servidor ni cliente.
- El contenido debe poder actualizarse sin recompilar el cliente.

## Proximos pasos

1. Completar todos los componentes del documento en `content`.
2. Modelar decisiones avanzadas de efectos con opciones multiples.
3. Agregar uso de cartas desde mano.
4. Agregar recompensas, penalizaciones y excepciones exactas de cada carta.
5. Implementar bots sobre `GetLegalActions`.
6. Crear `Karmany.Server` usando este motor como unica autoridad.
