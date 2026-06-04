# MVP jugable

## Definicion

El MVP no es una demo recortada del tema. Debe permitir una partida completa base con automatizacion suficiente para validar el juego digital.

## Alcance minimo

- 4 jugadores por partida.
- Modo inicial: 1 jugador humano + 3 IA.
- Modo siguiente: 4 jugadores reales en sala privada.
- Turnos de 60 segundos.
- Setup automatico.
- Losetas hexagonales ocultas y reveladas durante la partida.
- Recursos automaticos.
- Robo y entrega automatica de cartas.
- Combate automatico.
- Puntuacion automatica.
- Condicion de victoria automatica.
- Historial de acciones.
- Vista ampliada de componentes.
- Reconexion a partida activa.

## Flujo de partida

1. Crear o entrar a sala.
2. Elegir entrenador.
3. Elegir o asignar Karmany inicial.
4. Generar mapa.
5. Iniciar ronda.
6. Ejecutar turnos con temporizador.
7. Resolver acciones y eventos.
8. Actualizar tablero, recursos y puntos.
9. Resolver fin de ronda.
10. Declarar victoria.

## Primera vertical funcional

La primera version ejecutable debe probar:

- lobby local;
- carga de contenido desde JSON;
- tablero hexagonal basico;
- setup con semilla;
- turnos;
- una accion de exploracion;
- una accion de movimiento;
- una accion de combate;
- 1 humano + 3 bots;
- log de eventos.

## Criterio de exito

La base sera solida cuando podamos jugar una partida completa con reglas automaticas, aunque la interfaz todavia sea simple.

Despues de eso, el foco pasa a:

- mejorar experiencia visual;
- pulir animaciones;
- balancear IA;
- expandir matchmaking;
- preparar build instalable.

