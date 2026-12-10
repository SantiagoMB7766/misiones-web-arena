import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export type Ruta = {
  slug: string;
  nombre: string;
  distancia: number;
  dificultad: string;
  duracion: string;
  descripcion: string;
};

export async function obtenerRutas(): Promise<Ruta[]> {
  const archivo = join(process.cwd(), 'src', 'lib', 'rutas.json');
  const datos = await readFile(archivo, 'utf8');
  return JSON.parse(datos);
}

export async function buscarRuta(slug: string) {
  const rutas = await obtenerRutas();
  return rutas.find((ruta) => ruta.slug === slug);
}
