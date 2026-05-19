# MathGalaxyKids — Game Design Document

**Versión:** 1.1 | **Target:** Niños 3–7 años | **Stack:** HTML5 / JS Vanilla / CSS

---

## 1. Visión General

Juego educativo de matemáticas ambientado en el **sistema solar**. Sin instalación. Sesiones cortas (3–5 min). Operaciones básicas envueltas en narrativa espacial: cohetes, planetas, asteroides, lunas. Feedback inmediato con celebración visual. Un niño pequeño puede jugar solo con supervisión mínima.

**Propuesta de valor:**
- Libre, sin cuenta, sin app store
- Funciona en tablet/móvil/escritorio
- Extensible: cada minijuego = un planeta/misión nueva
- Leaderboard de astronautas por alias

**Temática:**
- Escenario: sistema solar, estación espacial galáctica
- Moneda visual: ⭐ estrellas (puntos)
- Personaje implícito: astronauta (el jugador)
- Paleta: azul oscuro, morado, dorado, blanco — fondo espacial animado

---

## 2. Gameplay Loop

```
INICIO — Hangar de misiones
  └─► Elegir misión (minijuego)
        └─► Pregunta matemática con contexto espacial
              ├─► Correcto → ⭐ puntos + animación celebración → siguiente pregunta
              └─► Incorrecto → feedback suave (sin penalización) → siguiente pregunta
                    └─► [10 preguntas] → Pantalla "Misión completada"
                          └─► Ingresar nombre de astronauta → Hall of Fame Galáctico → volver
```

**Sesión tipo:**
1. Pantalla inicio "Hangar" — elegir misión
2. 10 preguntas con contexto espacial narrativo
3. Bonus "órbita perfecta" por racha 3+ correctas seguidas
4. Pantalla final con rango de astronauta + score + TOP 10
5. "Nueva misión" o "Ver ranking galáctico"

---

## 3. Minijuegos

### 3.1 Cohete Explorador — Sumas ✅

| Parámetro | Valor |
|-----------|-------|
| Narrativa | El cohete recoge estrellas en dos planetas distintos |
| Operación | Suma (operandos 1–9, resultado máx 10) |
| Ejemplo | "Recogió ⭐⭐⭐ en Marte y ⭐⭐ en Venus. ¿Cuántas lleva?" |
| Formato | Pregunta + emojis visuales + 4 botones respuesta |
| Feedback ✓ | Animación cohete despegando / explosión de estrellas |
| Feedback ✗ | Cohete se tambalea (suave, sin penalización) |
| Duración | 10 preguntas por sesión |

### 3.2 Asteroides — Restas 🔜

| Parámetro | Valor |
|-----------|-------|
| Narrativa | El láser de la estación destruye asteroides que amenazan la Tierra |
| Operación | Resta (minuendo 1–10, resultado ≥ 0, sin negativos) |
| Ejemplo | "Había 🪨🪨🪨🪨🪨 asteroides. El láser destruyó 🪨🪨. ¿Cuántos quedan?" |
| Formato | Pregunta + emojis visuales + 4 botones respuesta |
| Feedback ✓ | Explosión de asteroides |
| Feedback ✗ | Asteroides rebotan (suave) |
| Duración | 10 preguntas por sesión |

### 3.3 Lunas de Júpiter — Conteo y Comparación 🔜

| Parámetro | Valor |
|-----------|-------|
| Narrativa | Científicos cuentan lunas que orbitan los planetas gigantes |
| Operación | Conteo (1–10) + comparación de cantidades (mayor/menor) |
| Ejemplo A | "🌕🌕🌕🌕 ¿Cuántas lunas orbitan este planeta?" |
| Ejemplo B | "Planeta A: 🌕🌕🌕 \| Planeta B: 🌕🌕🌕🌕🌕 ¿Cuál tiene más?" |
| Split | 50% conteo simple / 50% comparación |
| Feedback ✓ | Lunas girando en órbita |
| Feedback ✗ | Lunas caen (suave) |
| Duración | 10 preguntas por sesión |

---

## 4. Sistema de Puntuación

| Evento | Puntos |
|--------|--------|
| Respuesta correcta | +10 ⭐ |
| Racha ×3 "órbita perfecta" | +5 ⭐ extra |
| Racha ×5 | +10 ⭐ extra |
| Respuesta incorrecta | 0 (sin penalización) |

**Rangos finales por score:**

| Score | Rango |
|-------|-------|
| 0–40 | Cadete espacial 🚀 |
| 50–80 | Piloto galáctico 🌙 |
| 90–100 | Comandante del cosmos ⭐ |

---

## 5. Arquitectura

### Patrón: Plugin System

```
mathGalaxyKids-JRG/
├── index.html
├── css/
│   └── styles.css           ← fondo espacial, paleta, animaciones CSS
├── js/
│   ├── GameManager.js       ← núcleo: registro y ciclo de vida
│   ├── ScoreManager.js      ← puntos, racha, leaderboard localStorage
│   └── minigames/
│       ├── CoheteExplorador.js   ← sumas
│       ├── Asteroides.js         ← restas
│       └── LunasJupiter.js       ← conteo/comparación
└── (sin dependencias externas)
```

### Interfaz de minijuego

```javascript
class MiniGame {
  init(container)   // setup DOM
  start()           // lanzar lógica
  update(delta)     // tick (opcional)
  destroy()         // limpiar DOM y listeners
}
```

### Registro

```javascript
GameManager.registerMiniGame('cohete', CoheteExplorador);
GameManager.registerMiniGame('asteroides', Asteroides);
GameManager.registerMiniGame('lunas', LunasJupiter);
```

Añadir minijuego = crear archivo + `registerMiniGame`. Sin tocar core.

---

## 6. Restricciones Técnicas

| Restricción | Decisión |
|-------------|----------|
| Sin frameworks | JS vanilla, sin React/Vue/etc. |
| Sin build tools | Un `<script>` por archivo, sin bundler |
| Sin backend | localStorage para leaderboard |
| Sin assets externos | Emojis como assets visuales, CSS animations |
| Tamaño total | < 50 KB |
| Compatibilidad | Chrome/Firefox/Safari/Edge + iOS Safari |
| Resolución mínima | 320px ancho (móvil pequeño) |

---

## 7. UX Infantil (3–7 años)

**Principios:**
- **Botones grandes:** mínimo 80×80px, tap-friendly
- **Texto grande:** ≥24px preguntas, ≥18px respuestas
- **Paleta espacial:** azul oscuro + dorado, alto contraste
- **Feedback inmediato:** respuesta visual en <100ms
- **Sin texto de error:** solo animación/color
- **Sin menús profundos:** máximo 2 niveles
- **Sin temporizador agresivo:** aprendizaje sobre velocidad
- **Emojis como assets:** 🚀🌙⭐🪨🌕 — sin imágenes externas, carga instantánea

**Flujo de pantallas:**

```
Hangar (inicio) → Misión (juego) → Informe de misión (resultado) → Hall of Fame
        ↑______________________________________________________________|
```

**Alias — nombre de astronauta:**
- 2–12 caracteres, solo `[A-Z0-9]`
- Mayúsculas automáticas
- Obligatorio antes de guardar score

---

## 8. Leaderboard — Hall of Fame Galáctico

- Almacenamiento: `localStorage` clave `mathgalaxy_leaderboard`
- Máximo 10 entradas
- Orden: score desc, empate → más reciente primero
- Estructura:

```javascript
{ alias: "LUNA7", score: 120, date: 1716134400000 }
```

- try/catch en read/write, fallback a array vacío
- Sin sincronización remota (MVP)

---

## 9. Roadmap MVP

### ✅ v0.1 — Base
- Arquitectura plugin (GameManager + registerMiniGame)
- Fondo espacial CSS, HTML/JS cargando sin errores

### ✅ v0.2 — Cohete Explorador (sumas)
- Sumas 1–10 con narrativa espacial
- Emojis visuales, feedback animado

### ✅ v0.3 — Score + Hall of Fame
- Puntos + racha "órbita perfecta"
- Pantalla final con rango de astronauta
- Alias + TOP 10 localStorage

### ✅ v0.4 — Polish MVP
- Fondo espacial animado (estrellas parpadeantes)
- Paleta espacial completa
- Animaciones CSS cohete/estrellas mejoradas

### 🔜 v0.5 — Asteroides (restas)
- Segundo minijuego: restas básicas
- Pantalla inicio con 2 misiones

### 🔜 v1.0 — MVP completo
- Tercer minijuego: Lunas de Júpiter (conteo/comparación)
- Pantalla inicio con 3 misiones
- Selección por planeta/icono

### 🗺 Post-MVP (backlog)
- Multiplicaciones: "Anillos de Saturno" (grupos iguales)
- Modo 2 jugadores mismo dispositivo
- Efectos de sonido (Web Audio API)
- PWA (offline, instalar en homescreen)
- Niveles de dificultad por misión

---

## 10. Definición de "Hecho" para cada Prompt

Un feature está listo cuando:
1. Carga en navegador sin errores de consola
2. Flujo completo funciona (hangar → misión → informe → hall of fame)
3. No rompe minijuegos existentes
4. Añadir otro minijuego no requiere tocar el core

---

*Documento vivo — actualizar al cerrar cada iteración de desarrollo.*
