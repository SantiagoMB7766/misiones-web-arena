# Club de lectura

Misión 4 — Formularios y peticiones HTTP.

## Descripción

Esta aplicación sirve para apuntarse a un club de lectura. El formulario pide nombre, correo, repetir correo, libro favorito y género. También hay que marcar una casilla antes de enviar.

Al enviar, Zod comprueba los campos. Si hay algún error, aparece debajo del campo correspondiente. Si todo está bien, la inscripción se guarda mediante una petición POST y se actualiza el listado de la derecha. El listado se carga con una petición GET.

Los datos se guardan en `db.json` con JSON Server. Es una API de prueba que funciona en mi ordenador, no un registro real de usuarios. Por eso los correos deben ser inventados.


## Tecnologías utilizadas

- React y Vite: para montar la página y sus componentes.
- **React Hook Form: para recoger los valores del formulario con `register` y `handleSubmit`.
- Zod: para comprobar los datos y mostrar errores personalizados.
- TanStack Query v5: para cargar las inscripciones con `useQuery` y guardarlas con `useMutation`.
- JSON Server: para tener una API local con GET y POST.
- CSS: para el diseño de dos columnas y la adaptación a móvil.

## Uso de IA

Utilicé ChatGPT para plantear una aplicación pequeña, dividir el trabajo en fases y revisar cómo conectar el formulario con una API. También me ayudó a entender qué hace cada librería. 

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

## Autopsia

1. Separar la validación del formulario. Las reglas están en `validacion.js` y el formulario las utiliza mediante `zodResolver`. Así no tengo que poner una comprobación diferente en cada campo. La otra opción era escribir condiciones dentro de `Formulario.jsx`, pero habría quedado más repetido y costaría más cambiar las reglas.

2. Actualizar la lista después de guardar. Cuando termina bien el POST, uso `invalidateQueries` para que TanStack Query vuelva a pedir las inscripciones. Podría haber añadido el nuevo registro a una lista con `useState`, pero tendría que mantener esa lista sincronizada con los datos de la API. Prefiero volver a consultarlos, que en este proyecto es más sencillo.
