import Link from 'next/link';
import type { ReactNode } from 'react';

export default function RutasLayout({ children }: { children: ReactNode }) {
  return (
    <section className="space-y-5">
      <Link href="/rutas" className="inline-block font-semibold text-pino underline">Catálogo de rutas</Link>
      {children}
      <p className="text-sm text-slate-600">Recorridos ficticios, solo para consultar la aplicación.</p>
    </section>
  );
}
