<p align="center"><picture><source media="(max-width: 1011px) and (prefers-color-scheme: dark)" srcset="assets/hero-m-dark.svg"><source media="(max-width: 1011px)" srcset="assets/hero-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg"><img src="assets/hero-light.svg" width="846" alt="Garri Figueroa. Ingeniero de software fullstack: Ruby on Rails, React Native, TypeScript y AWS. Software offline-first para operaciones en terreno. Disponible, remoto o híbrido en Santiago."></picture></p>

### Hola, soy Garri

Construyo software para operaciones donde el terreno está sin conexión, lo que está en juego
es físico y el papeleo es una obligación legal. Más de 15 años entregando software, casi
siempre como responsable de todo el stack: arquitectura, infraestructura y las partes que
nadie quiere mantener a las 2 de la mañana.

<p align="center"><a href="https://www.linkedin.com/in/garri-figueroa-valladares-65376a15/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/linkedin-dark.svg"><img src="assets/linkedin-light.svg" width="236" alt="LinkedIn: conectemos"></picture></a> <a href="https://gfiguero.github.io/vitrina/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/sitio-dark.svg"><img src="assets/sitio-light.svg" width="236" alt="Sitio y CV: gfiguero.github.io/vitrina"></picture></a></p>

<p align="center"><picture><source media="(max-width: 1011px) and (prefers-color-scheme: dark)" srcset="assets/cards-m-dark.svg"><source media="(max-width: 1011px)" srcset="assets/cards-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/cards-dark.svg"><img src="assets/cards-light.svg" width="846" alt="Lo que construyo: offline-first, plataformas SaaS, IA aplicada y sistemas heredados. Stack: Rails, Ruby, Hotwire, React Native, Expo, TypeScript, Node.js, PHP, Symfony, Go, MySQL, PostgreSQL, AWS, Docker, Sentry, Claude Code."></picture></p>

### Qué estoy construyendo

**[CaptaLog](https://www.captalog.com)**, como ingeniero de software del equipo fundador.
Plataforma offline-first de inspecciones en terreno y cumplimiento normativo para
construcción, minería y energía. Los equipos ejecutan pautas e inspecciones en faenas sin
conectividad; todo se sincroniza cuando se puede y la trazabilidad tiene que sostenerse
después.

- Monolito Rails 8 que sirve la aplicación web y la API móvil: pautas, inspecciones, tareas,
  incidencias y dashboards.
- App React Native (Expo) offline-first: la base local es la fuente de verdad hasta que la
  sincronización diga lo contrario, con conciliación entre dispositivo y servidor sin pérdida
  de datos.
- Servidor MCP propio que expone la plataforma a asistentes de IA, y un CLI en Go con OAuth2
  y salida JSON para que la plataforma sea scriptable.

Antes: **[Valopes](https://www.valopes.com)** (Rails 8 sobre AWS, huella de carbono y gestión
de residuos), **AIM Manager** (liderazgo técnico, Rails y Hotwire) y SIEC3 para Carabineros
(reescritura completa de un sistema sin documentación, con Clave Única).

### Proyectos públicos

- **[fintual-portfolio](https://github.com/gfiguero/fintual-portfolio)**: rebalanceo de un
  portafolio en Ruby con TDD, evals deterministas y guardrails.
- **[vitrina](https://github.com/gfiguero/vitrina)**: un solo YAML genera mi CV en PDF, el
  sitio y los textos de LinkedIn.
- **[hyprub](https://github.com/gfiguero/hyprub)**: Hyprland sobre Ubuntu 26.04, port de
  Omarchy sin Arch ni pacman.

### Open source

Contribuyo donde me topo con problemas reales.

**[uunicorn/python-validity#256](https://github.com/uunicorn/python-validity/pull/256)**:
sensores de huella Synaptics en Linux. Levanté un `06cb:00b7` (silicio `0xd51`) de fábrica,
sin particiones en la flash, hasta lograr el enrolamiento, y aporté el resultado como control
positivo para una falla de `reset_blob` que tenía trabado a otro contribuidor hace meses,
junto con la corrección de un bug de arranque que deja el driver inutilizable si se
interrumpe la carga del firmware.

**[libfprint!626](https://gitlab.freedesktop.org/libfprint/libfprint/-/merge_requests/626)**:
validé en hardware el driver nativo Validity/Synaptics sobre silicio al que su autor no tenía
acceso, y reporté dos bloqueos, uno de ellos en dispositivos que él ya había validado.

Ambos requirieron leer trazas USB, blobs de firmware firmados y handshakes TLS contra un
sensor sin documentación pública.

---

<sub>Contacto: gfiguero@gmail.com · Las imágenes se generan con <code>node scripts/build.mjs</code>.</sub>
