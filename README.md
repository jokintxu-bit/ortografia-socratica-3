# Ortografía Socrática 3.º · American School of Bilbao

Entrenador ortográfico interactivo para **3.º de Educación Primaria (8-9 años · Segundo Ciclo · Decreto 77/2023 del Gobierno Vasco / LOMLOE)** basado en un **Motor Socrático Determinista** local, sin conexión a APIs de IA generativa en tiempo real para garantizar la privacidad del alumnado.

- **Autoría y dirección pedagógica:** Jokin Bitorika · American School of Bilbao
- **Marco curricular:** Decreto 77/2023, de 30 de mayo, del currículo de Educación Básica en la Comunidad Autónoma de Euskadi (Lengua Castellana y Literatura · 2.º Ciclo · Convenciones del código escrito y Reflexión sobre la lengua).
- **Transparencia IA:** Desarrollo técnico y estructuración curricular asistidos por Inteligencia Artificial (Gemini / Antigravity) bajo supervisión docente. En el aula funciona 100 % en local y de forma determinista.

## Características

- **Mapa de Saberes LOMLOE completo (3.º de Primaria · 8 módulos activos · 80 retos):**
  1. *Mayúsculas y el Punto*
  2. *Sílabas y Palabras*
  3. *Sonidos C/Q/Z* (`ca, que, qui, co, cu` y `za, ce, ci, zo, zu`)
  4. *Sonido G suave* (`ga, gue, gui, go, gu` y diéresis `güe, güi`)
  5. *Sonido R suave y RR fuerte*
  6. *M antes de P y B · Grupos BR y BL*
  7. *Signos ¿?, ¡! y Coma en Listas*
  8. *Primeras Reglas de H, B/V y J/G*
- **Diseño en Lectura Fácil (DUA · apoyo a la decodificación y comprensión lectora):** Oraciones cortas y directas (5–9 palabras), vocabulario cotidiano de alta frecuencia, ausencia de jerga gramatical densa, diálogos socráticos en 2 pasos con 2 opciones breves por paso y espaciado tipográfico amplio para facilitar la lectura.
- **Ciclo Socrático («¡Pensemos juntos!»):** Ante un error, evita el rojo agresivo y despliega un diálogo guiado con pistas suaves en tonos ámbar acompañado por la ardilla tutora, con orden de opciones aleatorizado por sesión.
- **Repetición adaptativa:** Los retos resueltos con ayuda socrática regresan más adelante en la sesión con una oración diferente.
- **Panel Docente (`/docente`):** Métricas locales en `localStorage` y sincronización en la nube con Firebase Auth (`@asob.es`) + Cloud Firestore (colección `students_3p`, compartiendo proyecto con 4.º y 5.º de Primaria).

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Publicación automática en GitHub Pages

El repositorio incluye el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que compila automáticamente la exportación estática (`out/`) cada vez que haces `push` a `main` y la publica en `https://jokintxu-bit.github.io/ortografia-socratica-3/`.
