# Cota

M5 · Pixel Perfect — Programación Web I.

Cota es una landing de un planificador ficticio de rutas de montaña. Permite consultar tres recorridos con distintos niveles de dificultad, ver su trazado y comparar distancia, desnivel y duración. Los mapas y los datos son ilustrativos.

## Funcionamiento

- React y Vite para los componentes y la ejecución.
- Tailwind CSS v4 con `@import` y `@theme` en `src/index.css` para los colores, tipografías, espaciado y animación.
- Diseño mobile-first con Flexbox y Grid, adaptable a móvil, tablet y escritorio.
- Modo oscuro mediante `dark:` y `localStorage`. Se conserva al recargar la página.
- Selector de rutas con `useState`, mapas SVG y preguntas frecuentes desplegables.
- Animación de entrada con `@keyframes` y `motion-safe:animate-enter`.

## Uso de IA

Se utilizó ChatGPT para desarrollar la landing, organizar los componentes y revisar la maquetación. Se pidió una implementación funcional basada en los apuntes de la unidad 5.

Preguntas de apoyo propuestas para revisar y entender el proyecto:

1. ¿Cómo instalo Tailwind v4 con Vite?
2. ¿Cómo configuro `@theme`?
3. ¿Cómo defino mis propios colores?
4. ¿Cómo hago un diseño mobile-first?
5. ¿Cuándo uso Flexbox y cuándo Grid?
6. ¿Cómo adapto la página a 768 px?
7. ¿Cómo cambio a dos columnas en escritorio?
8. ¿Cómo activo el modo oscuro con un botón?
9. ¿Cómo guardo el tema en `localStorage`?
10. ¿Cómo cambio la ruta con `useState`?
11. ¿Cómo dibujo un recorrido en SVG?
12. ¿Cómo hago preguntas desplegables?
13. ¿Cómo creo una animación con `@keyframes`?
14. ¿Cómo compruebo que la página no desborda?

Se revisó la sintaxis JSX, la generación del CSS y la maquetación estática en Chromium a 360, 768 y 1280 px en ambos temas. Queda por verificar la compilación completa y la interacción con React en local. No se han documentado cambios manuales del estudiante en esta versión.

## Autopsia

- Grid para el contenido y las tarjetas, Flexbox para la navegación y los botones. Se descartó el posicionamiento absoluto para facilitar el diseño responsive.
- El tema se controla mediante la clase `dark` y se guarda en `localStorage`, en lugar de depender únicamente de la preferencia del sistema.
