import { buscarRuta, obtenerRutas } from '../../../lib/rutas';

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get('slug');
  try {
    if (slug === null) return Response.json(await obtenerRutas());
    const ruta = await buscarRuta(slug);
    if (!ruta) return Response.json({ error: 'Ruta no encontrada' }, { status: 404 });
    return Response.json(ruta);
  } catch {
    return Response.json({ error: 'No se han podido cargar las rutas' }, { status: 500 });
  }
}
