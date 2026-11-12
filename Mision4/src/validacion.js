import { z } from "zod";

export const generos = ["Aventuras", "Misterio", "Fantasía", "Ensayo"];

export const esquemaFormulario = z.object({
  nombre: z.string().trim().min(2, "Escribe al menos 2 letras"),
  email: z.email("El correo no es válido"),
  repetirEmail: z.email("El correo no es válido"),
  libro: z.string().trim().min(2, "Escribe el nombre de un libro"),
  genero: z.enum(generos, { error: "Elige un género" }),
  acepta: z.literal(true, { error: "Debes aceptar las condiciones" }),
}).refine((datos) => datos.email.toLowerCase() === datos.repetirEmail.toLowerCase(), {
  error: "Los correos no coinciden",
  path: ["repetirEmail"],
});

export const esquemaInscripcion = z.object({
  id: z.string().min(1),
  nombre: z.string().min(2),
  email: z.email(),
  libro: z.string().min(2),
  genero: z.enum(generos),
});
