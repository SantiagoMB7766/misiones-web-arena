# Club de lectura

Misión 4 — Formularios y peticiones HTTP.

## Descripción

Esta aplicación sirve para apuntarse a un club de lectura. El formulario pide nombre, correo, repetir correo, libro favorito y género. También hay que marcar una casilla antes de enviar.

Al enviar, Zod comprueba los campos. Si hay algún error, aparece debajo del campo correspondiente. Si todo está bien, la inscripción se guarda mediante una petición POST y se actualiza el listado de la derecha. El listado se carga con una petición GET.

Los datos se guardan en `db.json` con JSON Server. Es una API de prueba que funciona en mi ordenador, no un registro real de usuarios. Por eso los correos deben ser inventados.

## Cómo ejecutarlo

Se necesita Node.js y npm. Desde la carpeta del proyecto en la terminal de VS Code:

```bash
npm install
npm run dev
```

La página se abre en la dirección que indique Vite (normalmente `http://localhost:5173`). La API se puede consultar en `http://localhost:3001/inscripciones`.

Para comprobar que el proyecto compila:

```bash
npm run build
```

El comando `npm run dev` inicia la web y la API. Para pararlos se usa `Ctrl + C` en la terminal.

## Tecnologías utilizadas

- **React y Vite:** para montar la página y sus componentes.
- **React Hook Form:** para recoger los valores del formulario con `register` y `handleSubmit`.
- **Zod:** para comprobar los datos y mostrar errores personalizados.
- **TanStack Query v5:** para cargar las inscripciones con `useQuery` y guardarlas con `useMutation`.
- **JSON Server:** para tener una API local con GET y POST.
- **CSS:** para el diseño de dos columnas y la adaptación a móvil.

## Pruebas

Antes de entregar, conviene comprobar lo siguiente:

- Enviar el formulario vacío y ver los errores.
- Escribir un correo incorrecto o dos correos distintos.
- Dejar sin marcar la casilla o sin elegir un género.
- Enviar un registro válido y comprobar que aparece en la lista y en `db.json`.
- Apagar la API y comprobar que aparece un mensaje de error.
- Ejecutar `npm run build` sin errores.

## Uso de IA

Utilicé ChatGPT para plantear una aplicación pequeña, dividir el trabajo en fases y revisar cómo conectar el formulario con una API. También me ayudó a entender qué hace cada librería. Le pedí que se ajustara a las unidades 1 a 4, sin añadir herramientas que todavía no hemos dado.

Dos peticiones que sí hice en esta conversación fueron: «Hay que hacer la Mision 4, quiero un programa sencillisimo» y «vuelve a darle una vuelta [...] sencillo que sea un 10».

Las siguientes son **preguntas de ejemplo para repasar las partes del programa**. No son una transcripción literal del chat:

1. ¿Con qué comando creo el proyecto de React en Vite?
2. ¿Mejor separo el formulario y la lista en dos archivos?
3. Quiero ponerlos uno al lado del otro, ¿con CSS normal vale?
4. ¿Qué hace `register` en React Hook Form?
5. ¿Dónde meto `handleSubmit` para validar al enviar?
6. ¿Cómo pongo errores de nombre y correo con Zod?
7. Quiero que los dos correos coincidan. ¿Uso `refine`?
8. ¿Y el desplegable y la casilla cómo los valido?
9. ¿Puedo poner el error debajo de cada campo?
10. ¿Cómo hago una API local que guarde los registros?
11. ¿Para cargar el listado uso `useQuery`?
12. ¿El POST se hace con `useMutation`?
13. Se guarda, pero no cambia la lista. ¿Por qué?
14. ¿Con `safeParse` puedo detectar si la API devuelve algo mal?

Como revisión del código, se han comprobado la estructura de archivos, los cambios entre etapas y la sintaxis de JavaScript y JSX. La prueba final de funcionamiento debe hacerse en VS Code con los pasos de arriba.

**Cambios que hice personalmente y cómo los comprobé:** completar después de probar la aplicación en mi ordenador.

## Autopsia

**1. Separar la validación del formulario.** Las reglas están en `validacion.js` y el formulario las utiliza mediante `zodResolver`. Así no tengo que poner una comprobación diferente en cada campo. La otra opción era escribir condiciones dentro de `Formulario.jsx`, pero habría quedado más repetido y costaría más cambiar las reglas.

**2. Actualizar la lista después de guardar.** Cuando termina bien el POST, uso `invalidateQueries` para que TanStack Query vuelva a pedir las inscripciones. Podría haber añadido el nuevo registro a una lista con `useState`, pero tendría que mantener esa lista sincronizada con los datos de la API. Prefiero volver a consultarlos, que en este proyecto es más sencillo.
