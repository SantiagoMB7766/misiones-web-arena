import Link from 'next/link';

export default function Inicio() {
  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-pino">Cuaderno de montaña</p>
      <h1 className="text-3xl font-bold sm:text-4xl">Encuentra tu próxima ruta</h1>
      <p>Consulta tres recorridos de ejemplo, su distancia y su duración estimada.</p>
      <Link href="/rutas" className="inline-block rounded-lg bg-pino px-5 py-3 font-semibold text-white">Ver rutas</Link>
    </section>
  );
}
