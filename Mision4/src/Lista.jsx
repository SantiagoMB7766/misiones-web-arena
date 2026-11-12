import { useQuery } from "@tanstack/react-query";
import { obtenerInscripciones } from "./api.js";

export default function Lista() {
  const { data = [], isPending, isError, error, isFetching, refetch } = useQuery({
    queryKey: ["inscripciones"],
    queryFn: obtenerInscripciones,
    retry: 1,
  });

  return (
    <section className="panel">
      <h2>Personas inscritas</h2>
      {isPending && <p role="status">Cargando inscripciones...</p>}
      {isError && (
        <div>
          <p role="alert" className="error">{error.message}</p>
          <button type="button" onClick={() => refetch()}>Volver a intentar</button>
        </div>
      )}
      {!isPending && !isError && (
        <>
          {isFetching && <p role="status" className="aviso">Actualizando...</p>}
          {data.length === 0 ? (
            <p>Todavía no hay inscripciones.</p>
          ) : (
            <ul className="lista">
              {data.map((persona) => (
                <li key={persona.id}>
                  <strong>{persona.nombre}</strong>
                  <span>{persona.libro} · {persona.genero}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
