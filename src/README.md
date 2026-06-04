# Codigo fuente

Estructura prevista:

- `Karmany.Rules`: motor de reglas determinista.
- `Karmany.Server`: servidor autoritativo.
- `Karmany.Client`: proyecto Unity.
- `Karmany.Shared`: contratos, modelos y eventos compartidos.

## Estado actual

`Karmany.Rules` ya define:

- modelos de contenido;
- validador de contenido;
- estado de partida;
- acciones;
- eventos;
- setup determinista con semilla;
- turnos de 60 segundos desde contenido;
- exploracion;
- movimiento;
- robo, mano y descarte de cartas;
- decisiones pendientes;
- mirada privada de losetas;
- bono de poder consumible;
- mercado y compra de equipo;
- combate basico.
- condicion de victoria por PL.
