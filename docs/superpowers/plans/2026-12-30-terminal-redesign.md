# Terminal Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dar al portfolio la estética de una sesión de Claude Code sin perder contenido ni enlaces.

**Architecture:** Los tokens viven en Tailwind. Dos primitivas (`TerminalSection`, `OutputLine`) definen el lenguaje visual y cada sección las compone. El texto sigue en `src/locales`; los datos, en `src/constants`.

**Tech Stack:** React 18, TypeScript, Tailwind 3, i18next, Vite 4, Vitest 0.34, Testing Library, jsdom 22.

**Spec:** `docs/superpowers/specs/2026-12-30-terminal-redesign-design.md`

## Global Constraints
- Tokens: `bg #0d0f0d`, `surface #151815`, `line #2b302b`, `text #ece8dd`, `muted #a09d92`, `accent #6fb970`, `danger #e58a7b`. Sin hex en `src/**/*.tsx`.
- Fuentes: IBM Plex Mono (`font-mono`), IBM Plex Sans (`font-sans`).
- Anchors: `projects`, `work`, `about`, `contact`, en ese orden.
- Sin `any`. No tocar `cv/` ni `public/*.pdf`. No reescribir textos existentes; solo añadir claves.
- Toda clave nueva existe en `en.json` y `es.json`.

## Review Focus
- Visitante con `prefers-reduced-motion`: texto completo y quieto (Task 2).
- Pantalla de 360 px: sin scroll horizontal y comandos accesibles (Task 5).
- Fallo de EmailJS: error visible y mensaje conservado (Task 4).
- Doble envío del formulario: botón deshabilitado mientras envía (Task 4).
- Cambio de idioma: cambian comandos, CV y `<html lang>` (Task 2).

---

### Task 1: Tokens, primitivas y tests

**Files:** Create `src/components/terminal/TerminalSection.tsx`, `src/components/terminal/OutputLine.tsx`, `src/test/setup.ts`, `src/components/terminal/terminal.test.tsx`. Modify `package.json`, `vite.config.ts`, `tailwind.config.cjs`, `src/index.css`.

**Interfaces — Produces:**
- `TerminalSection: FC<{ id: string; command: string; title: string; children: ReactNode }>`
- `OutputLine: FC<{ children: ReactNode; status?: "info" | "success" | "error" }>`

- [ ] Instalar en dev `vitest@^0.34`, `jsdom@^22`, `@testing-library/react@^14`, `@testing-library/user-event@^14`, `@testing-library/jest-dom@^6`; script `"test": "vitest run"`; entorno jsdom con `src/test/setup.ts`, que carga jest-dom e `src/i18n.ts`.
- [ ] Tests que fallan: `TerminalSection` con `id="projects"`, `command="/proyectos"`, `title="Proyectos"` produce una región llamada "Proyectos" con `id` `projects` y el texto `/proyectos`; `OutputLine status="error"` tiene `role="alert"`, `success` tiene `role="status"` y sin `status` no hay rol. `npm test` falla.
- [ ] Implementar. `TerminalSection` es un `<section aria-labelledby>` con `scroll-mt-28`; `>`, `●` y `⎿` llevan `aria-hidden`. Añadir los tokens y fuentes; borrar de `index.css` `.green-gradient`, `mulShdSpin` y `.hash-span` cuando dejen de usarse (Task 5).
- [ ] `npm test && npm run build` pasan. Commit `feat(ui): add terminal design tokens and primitives`.

### Task 2: Cabecera e inicio

**Files:** Modify `NavBar.tsx`, `Hero.tsx`, `Menu.tsx` (en `src/components/`), `src/constants/index.ts`, `src/i18n.ts`, `src/index.css`, ambos locales. Test `src/components/header.test.tsx`.

**Interfaces — Produces:** claves `commands.{projects,work,about,contact}` = ES `/proyectos /experiencia /sobre-mi /contacto`, EN `/projects /experience /about /contact`. `Menu: FC` sin props. `navLinks` en el orden de los anchors.

- [ ] Tests que fallan: los enlaces de `Menu` son `#projects, #work, #about, #contact`; al pulsar `ES` aparece `/proyectos`, `document.documentElement.lang` es `es` y el CV apunta a `/CV_Nahuel_Arganaraz_ES.pdf`; el botón de idioma activo tiene `aria-pressed="true"`; el `h1` contiene "Nahuel Argañaraz".
- [ ] Implementar. `i18n.ts` actualiza `lang` en el evento `languageChanged` y al iniciar. Hero: caja `rounded border-line` con `✻`, nombre, badge, pills, descripción, métrica `−3h` y dos CTA. Clase `.typing` en el prompt `> whoami`: `width` de 0 a `8ch`, `steps(8)`, 0,8 s, una vez, solo dentro de `@media (prefers-reduced-motion: no-preference)`.
- [ ] `npm test && npm run build` pasan. Commit `feat(ui): terminal header and hero`.

### Task 3: Proyectos, experiencia y sobre mí

**Files:** Modify `works/Works.tsx`, `works/ProjectCard.tsx`, `experience/Experience.tsx`, `experience/ExperienceCard.tsx`, `about/About.tsx`, `src/constants/index.ts`, `src/models/constants.model.ts`, ambos locales. Test `src/components/sections.test.tsx`.

**Interfaces — Consumes:** primitivas de Task 1 y `commands.*` de Task 2. **Produces:** claves `projects.<slug>.highlights: string[]`, `works.code` (`código`/`code`), `works.demo` (`demo`).

Highlights ES / EN:
- shift: `SaaS multi-tenant · RBAC · JWT`, `~220 tests`, `CI con GitHub Actions` / `Multi-tenant SaaS · RBAC · JWT`, `~220 tests`, `CI with GitHub Actions`
- caja: `Operaciones atómicas con Prisma`, `Reportes con agregaciones SQL` / `Atomic operations with Prisma`, `Reports with SQL aggregations`

- [ ] Tests que fallan: el primer `h3` de Works es Shift Management; cada proyecto tiene enlaces de código y demo cuyo nombre accesible incluye el proyecto, con `rel="noopener noreferrer"`; Experience muestra las tres experiencias y `−3h`; About muestra las cuatro categorías y el enlace `https://cert.efset.org/en/GvvoUw`.
- [ ] Implementar. Proyecto: `●` nombre, highlights en `OutputLine`, descripción, captura con borde `line`, tags en `muted` y enlaces. Captura al lado desde `lg`, debajo en móvil. Quitar `color` de los tags e `iconBg` de las experiencias. Tipar las traducciones con interfaces en `constants.model.ts`.
- [ ] `npm test && npm run build` pasan. Commit `feat(ui): terminal projects, experience and about`.

### Task 4: Contacto

**Files:** Modify `Contact.tsx`, `Input.tsx`, ambos locales. Test `src/components/contact.test.tsx`.

**Interfaces — Produces:** `type SubmitState = "idle" | "sending" | "success" | "error"`; `contact.success` = `Gracias. Te responderé lo antes posible.` / `Thank you. I will get back to you as soon as possible.`; `contact.error` = `No se pudo enviar. Inténtalo de nuevo.` / `Something went wrong. Please try again.`

- [ ] Tests que fallan, con `@emailjs/browser` mockeado: éxito muestra `role="status"` y vacía los campos; rechazo muestra `role="alert"` y conserva el mensaje; con la promesa pendiente el botón está deshabilitado y un segundo clic no llama otra vez; los tres campos son `required`.
- [ ] Implementar con un único `SubmitState`. `onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void`. `id` en cada campo para que `htmlFor` funcione y foco visible en `accent`.
- [ ] `npm test && npm run build` pasan. Commit `feat(contact): terminal form with inline status`.

### Task 5: Montaje, limpieza y verificación visual

**Files:** Modify `src/App.tsx`, `src/components/index.ts`, `src/assets/index.ts`, `src/index.css`, `tailwind.config.cjs`, `package.json`, `public/favicon.svg`. Delete `src/hoc/SectionWrapper.tsx`, `src/utils/motion.ts`, `src/styles.ts`, `src/components/Tech.tsx`, `src/components/about/ServiceCard.tsx`. Test `src/App.test.tsx`.

- [ ] Test que falla: las regiones aparecen con ids `projects, work, about, contact`, en ese orden.
- [ ] Reordenar `App`, envolver las secciones en `<main>` y pasar el favicon a los tokens. Borrar los archivos listados y desinstalar `framer-motion`, `react-parallax-tilt`, `react-vertical-timeline-component` y sus tipos, comprobando antes con `grep` que nadie los importa.
- [ ] `grep -rnE '#[0-9a-fA-F]{6}|\bany\b' src --include=*.tsx` no devuelve nada; `npm test && npm run build` pasan.
- [ ] Con Playwright, capturas a 360, 768 y 1440 px en ES y EN. En todas `document.documentElement.scrollWidth <= innerWidth`; con `reducedMotion: "reduce"`, `.typing` tiene `animation-name: none`; los cuatro comandos llevan a su sección sin que la cabecera tape el título.
- [ ] Commit `refactor(ui): assemble terminal layout and drop unused motion code`.
