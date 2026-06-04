# Karmany Monsta

Repositorio del proyecto digital de Karmany Monsta, una adaptacion fiel del juego de mesa fisico con automatizacion de setup, recursos, cartas, efectos, combate, turnos y victoria.

## Objetivo

Construir primero un prototipo jugable completo para 4 jugadores y evolucionarlo hacia un producto multijugador online para PC/Steam, con posibilidad futura de Android y consolas.

## Estado inicial

El proyecto esta en fase de definicion tecnica y preparacion de arquitectura. La fuente oficial de reglas es el documento editable del libro de reglas.

## Estructura propuesta

- `docs/`: vision, arquitectura, backlog, reglas digitalizadas y decisiones tecnicas.
- `content/`: datos estructurados de cartas, losetas, personajes, bestias, equipos y efectos.
- `assets/source/`: hojas originales de componentes.
- `assets/processed/`: componentes recortados individualmente.
- `tools/`: utilidades para extraccion, validacion y preparacion de contenido.
- `src/`: codigo fuente del cliente, servidor y motor de reglas.
- `tests/`: pruebas automatizadas de reglas, simulaciones y contenido.

