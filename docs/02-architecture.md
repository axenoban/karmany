# Arquitectura tecnica

## Recomendacion base

Cliente en Unity 2D con servidor autoritativo en C#/.NET.

Motivos:

- Unity facilita PC, Steam, Android y posibles consolas;
- C# permite compartir modelos y reglas entre cliente, servidor y pruebas;
- el servidor autoritativo reduce trampas y mantiene consistencia online;
- el juego se resuelve por acciones discretas, ideal para eventos de turno.

## Componentes

### Cliente

Proyecto Unity 2D responsable de:

- presentar tablero, cartas, losetas, recursos y paneles;
- reproducir animaciones;
- mostrar decisiones disponibles;
- enviar acciones del jugador;
- recibir eventos validados desde el servidor;
- soportar reconexion visual.

El cliente no decide resultados de reglas criticas.

### Servidor

Servidor ASP.NET Core responsable de:

- crear salas;
- manejar matchmaking;
- mantener estado de partida;
- validar acciones;
- aplicar reglas;
- controlar temporizadores;
- ejecutar bots;
- emitir eventos de partida;
- guardar datos persistentes de cuenta y progreso.

### Motor de reglas

Libreria compartida `Karmany.Rules` responsable de:

- setup determinista;
- turnos;
- acciones legales;
- resolucion de recursos;
- combate;
- efectos de cartas;
- victoria;
- simulaciones de prueba.

Debe tener pruebas automatizadas desde el inicio.

### Datos de contenido

Los componentes del juego deben vivir en archivos versionados:

- losetas;
- cartas de Karmany;
- cartas de Bestia;
- cartas de Equipo;
- entrenadores;
- recursos;
- estados;
- efectos.

Formato recomendado inicial:

- JSON para carga directa;
- esquemas de validacion;
- IDs estables por componente.

## Online

Modelo de conexion recomendado:

- WebSocket para eventos de partida;
- HTTP para login, perfil, inventario y configuracion;
- servidor autoritativo;
- eventos ordenados por numero de secuencia;
- semilla de partida para reproduccion futura.

## Persistencia

Base de datos recomendada:

- PostgreSQL.

Persistir:

- cuentas;
- inventario/cosmeticos;
- expansiones desbloqueadas;
- estadisticas;
- resultados de partida;
- reportes o actividad irregular.

No persistir como partida reanudable:

- partidas incompletas abandonadas.

Persistir temporalmente:

- estado online necesario para reconexion durante una partida activa.

## Bots

Los bots deben consumir el mismo modelo de acciones que un jugador real.

Primera IA:

- heuristica simple;
- prioriza acciones legales;
- busca recursos utiles;
- combate solo con poder suficiente;
- usa cartas de forma conservadora.

La IA existe primero para pruebas y para completar salas.

