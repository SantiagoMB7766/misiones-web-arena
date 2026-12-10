# Cota

M6 · Boss Final: Next.js — Programación Web I.

Cota es un pequeño catálogo de tres rutas de montaña ficticias. Se puede consultar el listado, entrar en cada recorrido y solicitar su duración a través de una API propia.

## Funcionamiento

- Next.js 16, React, TypeScript y Tailwind CSS v4.
- App Router con un layout general, otro para el catálogo y la ruta dinámica `/rutas/[slug]`.
- Las páginas leen los datos del JSON local en el servidor mediante `async/await` y `readFile`. No dependen de una API externa.
- El botón de duración es un Client Component con `useState` y `fetch`.
- La API `GET /api/rutas` devuelve el catálogo. Con `?slug=bosque` devuelve un recorrido; si no existe, responde 404. Si falla la lectura, responde 500.
- `notFound()` muestra la página de error 404 y `error.tsx` permite reintentar la carga.

## Cómo probarlo

Con Node.js 22 o superior, desde la carpeta Mision6:

```cmd
npm.cmd install
npm.cmd run dev
```

Abrir http://localhost:3000. Entrar en una ruta y pulsar «Consultar duración». Probar también `/rutas/no-existe` y `/api/rutas?slug=no-existe`.

Para comprobar la compilación, detener el servidor y ejecutar `npm.cmd run build`.

## Uso de IA

Se utilizó ChatGPT para crear una aplicación sencilla siguiendo los apuntes de la unidad 6. La instrucción principal fue «que sea lo más simple posible, lo más sencillo». Se delegó la implementación y la revisión del código. No se han documentado cambios manuales del estudiante.

Preguntas de apoyo propuestas para entender y revisar el proyecto:

1. ¿Cómo instalo Next.js 16?
2. ¿Para qué sirve App Router?
3. ¿Cómo creo una página con page.tsx?
4. ¿Cómo funciona layout.tsx?
5. ¿Cómo creo un layout anidado?
6. ¿Cómo funciona una ruta con [slug]?
7. ¿Por qué tengo que esperar params?
8. ¿Cómo leo un JSON en el servidor?
9. ¿Cuándo necesito use client?
10. ¿Cómo creo un endpoint GET?
11. ¿Cómo consulto mi API con fetch?
12. ¿Cuándo devuelvo un 404?
13. ¿Cómo uso notFound()?
14. ¿Para qué sirve error.tsx?

La revisión local comprueba la sintaxis TypeScript y el comportamiento del acceso a datos y del handler GET. La instalación y la compilación completa de Next.js quedan pendientes de comprobar en el ordenador del estudiante por falta de acceso a npm en el entorno de revisión.

## Autopsia

- Se eligió un JSON local en vez de una base de datos o una API externa para que el catálogo sea pequeño y fácil de ejecutar. Las páginas leen directamente la fuente de datos.
- Solo el botón de duración y la pantalla de error son componentes de cliente. Se descartó convertir todas las páginas en componentes de cliente porque el listado y el detalle no necesitan estado ni eventos.
