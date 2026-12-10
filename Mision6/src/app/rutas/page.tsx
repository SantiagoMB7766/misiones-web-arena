import Link from 'next/link';
import { obtenerRutas } from '../../lib/rutas';

export const dynamic = 'force-dynamic';

export default async function RutasPage() {
  const rutas = await obtenerRutas();
  return (
    <>
      <h1 className="text-3xl font-bold">Elige un recorrido</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {rutas.map((ruta) => (
          <article key={ruta.slug} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-pino">{ruta.dificultad}</p>
            <h2 className="text-xl font-bold">{ruta.nombre}</h2>
            <p>{ruta.distancia} km</p>
            <Link href={`/rutas/${ruta.slug}`} className="inline-block font-semibold text-pino underline">Ver recorrido</Link>
          </article>
        ))}
      </div>
    </>
  );
}
