# Guía de conexión: Firebase + Google Workspace for Education (`@asob.es`) · 3.º de Primaria

**Ortografía Socrática 3.º** comparte el mismo proyecto Firebase del colegio (`ortografia-socratica-asob`) que 4.º de Primaria, pero guarda el progreso del alumnado de 3.º en su propia colección independiente **`students_3p/{uid}`** para que los paneles docentes de cada curso no se mezclen.

El inicio de sesión es **opcional**: el alumnado puede practicar sin iniciar sesión (guardado local en el dispositivo) o entrar en 1 clic con su cuenta `@asob.es` para sincronizar su progreso con el Panel Docente.

---

## Único paso necesario en Firebase Console (si ya tienes 4.º funcionando)

Como las variables públicas de Firebase (`NEXT_PUBLIC_FIREBASE_*`, `NEXT_PUBLIC_TEACHER_EMAILS` y `NEXT_PUBLIC_ALLOWED_STUDENT_DOMAIN`) ya se configuran en GitHub Actions y el dominio `jokintxu-bit.github.io` ya está autorizado en el proyecto `ortografia-socratica-asob`, solo necesitas activar la colección `students_3p` en las reglas de Firestore:

1. Entra en [console.firebase.google.com](https://console.firebase.google.com/) → proyecto **`ortografia-socratica-asob`**.
2. Ve a **Compilación → Firestore Database → Reglas (Rules)**.
3. Copia y pega el contenido de [`firestore.rules`](firestore.rules) de este repositorio (incluye las reglas para `students`, `students_4p` y la nueva colección `students_3p`).
4. Pulsa **Publicar**.

¡Listo! Desde ese momento el alumnado de 3.º podrá guardar su progreso en la nube y verlo reflejado en `/docente` sin interferir con los datos de 4.º ni de 5.º.
