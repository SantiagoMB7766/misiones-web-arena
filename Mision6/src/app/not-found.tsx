import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Página no encontrada</h1>
      <p>El recorrido o la dirección no existen.</p>
      <Link href="/rutas" className="text-pino underline">Volver al catálogo</Link>
    </section>
  );
}
