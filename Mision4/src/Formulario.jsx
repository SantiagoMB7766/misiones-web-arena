import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { esquemaFormulario, generos } from "./validacion.js";
import { crearInscripcion } from "./api.js";

export default function Formulario() {
  const [mensaje, setMensaje] = useState("");
  const cliente = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(esquemaFormulario),
    defaultValues: {
      nombre: "",
      email: "",
      repetirEmail: "",
      libro: "",
      genero: "",
      acepta: false,
    },
  });

  const mutacion = useMutation({
    mutationFn: crearInscripcion,
    onSuccess: () => {
      cliente.invalidateQueries({ queryKey: ["inscripciones"] });
      reset();
      setMensaje("Inscripción guardada correctamente.");
    },
  });

  function enviar(datos) {
    setMensaje("");
    mutacion.mutate({
      nombre: datos.nombre,
      email: datos.email,
      libro: datos.libro,
      genero: datos.genero,
    });
  }

  return (
    <section className="panel">
      <h2>Apuntarme al club</h2>
      <form onSubmit={handleSubmit(enviar, () => setMensaje(""))} noValidate>
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          autoComplete="name"
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? "error-nombre" : undefined}
          {...register("nombre")}
        />
        {errors.nombre && <p id="error-nombre" role="alert" className="error">{errors.nombre.message}</p>}

        <label htmlFor="email">Correo</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "error-email" : undefined}
          {...register("email")}
        />
        {errors.email && <p id="error-email" role="alert" className="error">{errors.email.message}</p>}

        <label htmlFor="repetirEmail">Repetir correo</label>
        <input
          id="repetirEmail"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.repetirEmail}
          aria-describedby={errors.repetirEmail ? "error-repetir" : undefined}
          {...register("repetirEmail")}
        />
        {errors.repetirEmail && <p id="error-repetir" role="alert" className="error">{errors.repetirEmail.message}</p>}

        <label htmlFor="libro">Libro favorito</label>
        <input
          id="libro"
          aria-invalid={!!errors.libro}
          aria-describedby={errors.libro ? "error-libro" : undefined}
          {...register("libro")}
        />
        {errors.libro && <p id="error-libro" role="alert" className="error">{errors.libro.message}</p>}

        <label htmlFor="genero">Género favorito</label>
        <select
          id="genero"
          aria-invalid={!!errors.genero}
          aria-describedby={errors.genero ? "error-genero" : undefined}
          {...register("genero")}
        >
          <option value="">Elige uno</option>
          {generos.map((genero) => (
            <option key={genero} value={genero}>{genero}</option>
          ))}
        </select>
        {errors.genero && <p id="error-genero" role="alert" className="error">{errors.genero.message}</p>}

        <label className="casilla" htmlFor="acepta">
          <input
            id="acepta"
            type="checkbox"
            aria-invalid={!!errors.acepta}
            aria-describedby={errors.acepta ? "error-acepta" : undefined}
            {...register("acepta")}
          />
          Acepto que mis datos se usen para esta inscripción de prueba.
        </label>
        {errors.acepta && <p id="error-acepta" role="alert" className="error">{errors.acepta.message}</p>}

        <button type="submit" disabled={isSubmitting || mutacion.isPending}>
          {mutacion.isPending ? "Guardando..." : "Inscribirme"}
        </button>
        {mutacion.isError && <p role="alert" className="error">{mutacion.error.message}</p>}
        {mensaje && <p role="status" className="exito">{mensaje}</p>}
      </form>
    </section>
  );
}
