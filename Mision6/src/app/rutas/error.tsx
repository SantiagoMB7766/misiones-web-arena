'use client';

export default function ErrorRutas({ reset }: { reset: () => void }) {
  return (
    <section role="alert" className="space-y-4">
      <h1 className="text-2xl font-bold">No se han podido cargar las rutas</h1>
      <button onClick={reset} className="rounded-lg bg-pino px-4 py-2 text-white">Reintentar</button>
    </section>
  );
}
