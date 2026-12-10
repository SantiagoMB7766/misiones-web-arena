import { notFound } from 'next/navigation';
import { buscarRuta } from '../../../lib/rutas';
import Duracion from '../../../components/Duracion';

export const dynamic = 'force-dynamic';

export default async function RutaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ruta = await buscarRuta(slug);
  if (!ruta) notFound();

  return (
    <article className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-3xl font-bold">{ruta.nombre}</h1>
      <p>{ruta.descripcion}</p>
      <p><strong>Distancia:</strong> {ruta.distancia} km</p>
      <p><strong>Dificultad:</strong> {ruta.dificultad}</p>
      <Duracion slug={ruta.slug} />
    </article>
  );
}
