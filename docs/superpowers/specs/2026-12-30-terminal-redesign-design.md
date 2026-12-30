# Rediseño del portfolio con estética de terminal (Claude Code)

**Estado:** enfoque y diseño aprobados en la conversación (opción A).

## Para qué
Que un recruiter vea a Nahuel como backend al abrir la web y encuentre pronto su mejor proyecto. (El motivo es lectura nuestra, no palabras de Nahuel.)

## Enfoques
- **A. Terminal Claude Code (elegido):** se lee de arriba abajo y va bien en móvil. Riesgo: que parezca un disfraz.
- **B. Editor tipo VS Code:** se reconoce al instante, pero es un recurso muy visto y queda apretado en móvil.

## Diseño aprobado
- Cabecera en caja: `✻ Nahuel Argañaraz` y rol. Cada sección es un prompt (`> /proyectos`) con su salida (`●` y `⎿`).
- Orden: inicio, proyectos, experiencia, sobre mí, contacto. Shift Management es el primer proyecto.
- Fondo casi negro, texto crema y un solo acento: el verde actual `#6fb970`.
- Monospace en títulos, comandos y datos; sans en párrafos.
- Los comandos son enlaces normales: nadie tiene que escribir nada.
- Un único movimiento: escritura breve al inicio, desactivada con `prefers-reduced-motion`.
- Se mantienen los textos, ES/EN, los CV y el formulario.
- Los colores pasan a design tokens; ningún componente lleva colores a mano.

## No objetivos
Terminal interactiva, tema claro, cambios en `cv/` o en los PDF, y copiar la marca de Claude.

## Decisiones propias (corregibles)
- Fuentes: IBM Plex Mono e IBM Plex Sans.
- Tokens: `bg #0d0f0d`, `surface #151815`, `line #2b302b`, `text #ece8dd`, `muted #a09d92`, `accent #6fb970`, `danger #e58a7b` (solo errores).
- Se conservan los anchors `#projects`, `#work`, `#about` y `#contact`, para no romper enlaces ya compartidos.
- En móvil los cuatro comandos van en una segunda fila; desaparece el menú hamburguesa.
- La animación es CSS puro: el texto está siempre en el DOM.
- El resultado del formulario sale como línea de terminal en vez de `alert()`, traducido. Los campos pasan a ser obligatorios.
- `<html lang>` sigue al idioma elegido.
- Se quitan las dependencias que este cambio deja sin uso: `framer-motion`, `react-parallax-tilt`, `react-vertical-timeline-component` y sus tipos. `three`, `drei`, `fiber` y `maath` ya estaban sin uso y quedan fuera de este trabajo.
- Se añade Vitest con Testing Library, porque el repo no tiene tests.

## Ampliación: contenido de la búsqueda laboral
Se une la rama `claude/project-thread-bils6o` (perfil acordado, Bar Costes, chat de hoteles, IA aplicada y CV nuevos). Orden de proyectos, igual que en el CV: Shift Management, Bar Costes, chat de hoteles y Cash Register. Los proyectos sin demo muestran solo el código, o un vídeo si lo hay.
