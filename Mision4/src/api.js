import { z } from "zod";
import { esquemaInscripcion } from "./validacion.js";

const URL_API = "http://localhost:3001/inscripciones";

async function pedir(opciones) {
  try {
    return await fetch(URL_API, opciones);
  } catch {
    throw new Error("No se puede conectar con la API. Comprueba que el servidor está encendido.");
  }
}

export async function obtenerInscripciones() {
  const respuesta = await pedir();
  if (!respuesta.ok) {
    throw new Error("No se pudo cargar el listado.");
  }

  const datos = await respuesta.json();
  const comprobacion = z.array(esquemaInscripcion).safeParse(datos);
  if (!comprobacion.success) {
    throw new Error("La API ha devuelto datos con un formato incorrecto.");
  }
  return comprobacion.data;
}

export async function crearInscripcion(inscripcion) {
  const respuesta = await pedir({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inscripcion),
  });
  if (!respuesta.ok) {
    throw new Error("No se pudo guardar la inscripción.");
  }

  const datos = await respuesta.json();
  const comprobacion = esquemaInscripcion.safeParse(datos);
  if (!comprobacion.success) {
    throw new Error("La API ha respondido con datos incorrectos.");
  }
  return comprobacion.data;
}
