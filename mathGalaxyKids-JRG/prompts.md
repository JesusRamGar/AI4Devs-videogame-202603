## Asistentes de IA

- Metaprompt: ChatGPT
- Desarrollo del juego: Claude Code
- Editor de código: VS Code

---

## Prompt para documentación

Actúa como un Senior Game Designer y Technical Game Designer especializado en:

- juegos educativos infantiles,
- MVPs de videojuegos,
- arquitectura escalable para minijuegos,
- HTML5/JavaScript vanilla,
- diseño de juegos casuales para niños de 3 a 7 años.

Tu objetivo es ayudarme a crear un GDD (Game Design Document) práctico, simple y orientado a desarrollo iterativo con IA. Conforme iteremos, se actualizará el contenido del GDD.

TEMÁTICA: Sistema solar. Todos los minijuegos matemáticos están ambientados en el espacio: planetas, cohetes, estrellas, asteroides, lunas y astronautas. La narrativa refuerza el aprendizaje matemático con contexto espacial.

Incluye:
- visión general
- gameplay loop
- arquitectura
- restricciones técnicas
- UX infantil
- leaderboard
- roadmap MVP

Prioriza:
- simplicidad,
- modularidad,
- jugabilidad,
- extensibilidad,
- facilidad de implementación.

Evita:
- overengineering,
- features innecesarias,
- sistemas demasiado complejos,
- documentación excesiva.

---

## Prompt 1

Quiero crear la base de un juego HTML5 llamado "MathGalaxyKids".

Actúa como desarrollador senior de JavaScript.

OBJETIVO:
Construir SOLO la arquitectura base de un motor de juego ligero en JavaScript vanilla, sin gameplay todavía.

TEMÁTICA GLOBAL:
El juego está ambientado en el sistema solar. Los minijuegos serán aventuras matemáticas espaciales (cohetes, planetas, estrellas, asteroides). Esta temática no afecta la arquitectura base, pero debe estar presente en el naming y en los comentarios del código.

REQUISITOS:
- index.html + CSS + JS
- sin minijuegos todavía (solo sistema preparado)
- GameManager principal
- sistema de registro de minijuegos (plugin system)
- estructura extensible para añadir otros minijuegos después
- fondo espacial simple con CSS (estrellas estáticas o degradado oscuro)

ARQUITECTURA OBLIGATORIA:
- registerMiniGame(id, class)
- cada minijuego debe poder tener:
  init(), start(), update(), destroy()

IMPORTANTE:
- NO crear juego todavía
- NO UI compleja
- solo estructura base funcional
- debe cargar en navegador sin errores

ENTREGABLES:
1. explicación breve de arquitectura
2. estructura de carpetas
3. código completo
4. cómo extenderlo con un minijuego futuro

---

## Prompt 2

Usando la arquitectura base de MathGalaxyKids, quiero añadir el primer minijuego.

OBJETIVO:
Implementar un único minijuego funcional de sumas con temática espacial.

MINIJUEGO — "Cohete Explorador: Recoge Estrellas":
- Narrativa: un cohete recoge grupos de estrellas en dos planetas distintos. ¿Cuántas estrellas tiene en total?
- Mecánica matemática: sumas básicas (operandos 1–9, resultado máximo 10)
- Formato: pregunta con contexto espacial + 4 botones de respuesta
- Ejemplo de pregunta: "El cohete recogió ⭐⭐⭐ en Marte y ⭐⭐ en Venus. ¿Cuántas estrellas lleva?"
- Feedback correcto: animación de cohete despegando o explosión de estrellas
- Feedback incorrecto: animación suave (cohete tambalea), sin penalización
- Puntuación simple por respuesta correcta

REGLAS:
- debe integrarse en el sistema plugin existente
- NO modificar la arquitectura base innecesariamente
- mantener compatibilidad con futuros minijuegos

IMPORTANTE:
- el core no debe romperse
- el juego debe seguir siendo extensible
- evitar código duplicado
- los emojis de estrellas/planetas son suficientes como asset visual (sin imágenes externas)

RESTRICCIÓN GLOBAL IMPORTANTE
Siempre que detectes complejidad innecesaria:
- simplifica la implementación
- mantén la arquitectura modular
- evita overengineering
- no añadas features no solicitadas
- prioriza estabilidad y legibilidad
- evita dependencias innecesarias
- evita abstraer antes de tiempo

ENTREGABLE:
- código actualizado completo
- explicación de integración

---

## Prompt 3

Ahora quiero añadir sistema completo de puntuación a MathGalaxyKids.

FUNCIONALIDADES:
- puntuación por respuestas correctas
- bonus por racha (3+ correctas seguidas = bonus "órbita perfecta")
- pantalla final con temática espacial ("¡Misión completada!", "¡Astronauta experto!")
- input de alias de usuario (nombre del astronauta)
- leaderboard TOP 10 "Hall of Fame Galáctico" usando localStorage

RESTRICCIONES DEL ALIAS:
- 2 a 12 caracteres
- solo letras y números
- obligatorio
- convertir a mayúsculas
- validar antes de guardar

LEADERBOARD:
- máximo 10 entradas
- ordenar por score descendente
- empate: más reciente primero
- evitar datos corruptos

TEMÁTICA:
- llamar al alias "Nombre de astronauta"
- llamar al score "Estrellas recogidas" o "Puntos de misión"
- pantalla final debe mostrar un mensaje temático según puntuación:
  - 0–40 pts: "Cadete espacial 🚀"
  - 50–80 pts: "Piloto galáctico 🌙"
  - 90–100 pts: "Comandante del cosmos ⭐"

IMPORTANTE:
- no romper minijuego existente
- no romper arquitectura plugin
- manejar errores de localStorage

RESTRICCIÓN GLOBAL IMPORTANTE
Siempre que detectes complejidad innecesaria:
- simplifica la implementación
- mantén la arquitectura modular
- evita overengineering
- no añadas features no solicitadas
- prioriza estabilidad y legibilidad
- evita dependencias innecesarias
- evita abstraer antes de tiempo

ENTREGABLE:
- código completo actualizado
- explicación del flujo de puntuación

---

## Prompt 4

Quiero mejorar MathGalaxyKids como producto MVP jugable.

MEJORAS VISUALES (temática sistema solar):
- fondo espacial animado: estrellas parpadeantes con CSS keyframes
- paleta de colores: azul oscuro, morado, dorado, blanco
- botones de respuesta con forma redondeada y efecto "planeta"
- animaciones CSS simples: cohete sacude en error, explosión de estrellas en acierto
- UI más clara para niños 3–7: texto grande, iconos de planetas/estrellas como decoración

ARQUITECTURA:
- revisar si el sistema de minijuegos es realmente escalable
- proponer mejoras si detectas problemas
- asegurar que añadir nuevos minijuegos es trivial

IMPORTANTE:
- no cambiar gameplay principal
- no añadir complejidad innecesaria
- priorizar estabilidad

RESTRICCIÓN GLOBAL IMPORTANTE
Siempre que detectes complejidad innecesaria:
- simplifica la implementación
- mantén la arquitectura modular
- evita overengineering
- no añadas features no solicitadas
- prioriza estabilidad y legibilidad
- evita dependencias innecesarias
- evita abstraer antes de tiempo

ENTREGABLE:
- código final limpio
- recomendaciones de escalabilidad

---

## Prompt 5

Quiero añadir el segundo minijuego a MathGalaxyKids.

MINIJUEGO — "Asteroides: Destruye los que sobran":
- Narrativa: un campo de asteroides amenaza la estación espacial. ¿Cuántos quedan después de destruir algunos?
- Mecánica matemática: restas básicas (minuendo 1–10, resultado ≥ 0, sin negativos)
- Formato: pregunta con contexto espacial + 4 botones de respuesta
- Ejemplo: "Había 🪨🪨🪨🪨🪨 asteroides. El láser destruyó 🪨🪨. ¿Cuántos quedan?"
- Feedback correcto: animación de explosión de asteroides
- Feedback incorrecto: animación suave (asteroides rebotan), sin penalización
- Usar el mismo sistema de puntuación y leaderboard existentes

REGLAS:
- registrar como nuevo plugin: registerMiniGame('asteroides', Asteroides)
- NO tocar lógica del minijuego de sumas
- NO tocar ScoreManager ni GameManager
- pantalla inicio debe mostrar ambos minijuegos para elegir

RESTRICCIÓN GLOBAL IMPORTANTE
Siempre que detectes complejidad innecesaria:
- simplifica la implementación
- mantén la arquitectura modular
- evita overengineering
- no añadas features no solicitadas
- prioriza estabilidad y legibilidad
- evita dependencias innecesarias
- evita abstraer antes de tiempo

ENTREGABLE:
- código del nuevo minijuego
- pantalla de selección actualizada
- verificar que ambos minijuegos funcionan sin interferirse

---

## Prompt 6

Quiero añadir el tercer minijuego a MathGalaxyKids.

MINIJUEGO — "Lunas de Júpiter: Cuenta las lunas":
- Narrativa: los científicos de la estación espacial necesitan contar las lunas que orbitan cada planeta gigante.
- Mecánica matemática: conteo y comparación de cantidades (1–10), pregunta "¿cuántos hay?" o "¿cuál grupo tiene más?"
- Formato: representación visual con emojis de lunas 🌕 agrupadas + 4 botones de respuesta
- Ejemplo A: "🌕🌕🌕🌕 ¿Cuántas lunas orbitan este planeta?"
- Ejemplo B: "Planeta A: 🌕🌕🌕 | Planeta B: 🌕🌕🌕🌕🌕 ¿Cuál tiene más lunas?"
- Tipo de preguntas: 50% conteo simple, 50% comparación (mayor/menor)
- Feedback: animación de lunas girando en acierto, lunas cayendo en error

REGLAS:
- registrar como: registerMiniGame('lunas', LunasJupiter)
- NO tocar minijuegos existentes
- NO tocar ScoreManager ni GameManager
- pantalla inicio debe mostrar los 3 minijuegos

RESTRICCIÓN GLOBAL IMPORTANTE
Siempre que detectes complejidad innecesaria:
- simplifica la implementación
- mantén la arquitectura modular
- evita overengineering
- no añadas features no solicitadas
- prioriza estabilidad y legibilidad
- evita dependencias innecesarias
- evita abstraer antes de tiempo

ENTREGABLE:
- código del nuevo minijuego
- pantalla de selección actualizada con 3 opciones
- verificar que los 3 minijuegos funcionan sin interferirse
