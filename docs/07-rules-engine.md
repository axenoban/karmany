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
- setup determinista por semilla;
- tablero hexagonal axial;
- loseta inicial revelada;
- losetas ocultas alrededor del origen;
- jugadores con entrenador y Karmany activo;
- recursos inicializados;
- turnos de 60 segundos desde contenido;
- expiracion de turno;
- exploracion de loseta adyacente;
- movimiento a loseta revelada adyacente;
- efectos `grant_resource`, `lose_resource`, `gain_legacy_points`, `composite`;
- eventos pendientes para efectos que requieren decision o UI: `peek_tiles`, `draw_cards`, `modify_power`;
- combate basico por poder contra defensa.

## Principios

- El estado cambia por acciones validadas.
- Todo resultado importante emite eventos secuenciados.
- Los efectos complejos empiezan como eventos pendientes hasta modelar sus decisiones.
- Las reglas deben poder probarse sin servidor ni cliente.
- El contenido debe poder actualizarse sin recompilar el cliente.

## Proximos pasos

1. Completar todos los componentes del documento en `content`.
2. Modelar decisiones pendientes de efectos.
3. Agregar mercado, cartas de mano y descartes.
4. Agregar condicion de victoria completa.
5. Implementar bots sobre `GetLegalActions`.
6. Crear `Karmany.Server` usando este motor como unica autoridad.

