import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata = { title: 'Cota | Rutas', description: 'Catálogo de rutas de montaña.' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-papel text-slate-900">
        <header className="bg-pino text-white">
          <nav className="mx-auto flex max-w-3xl items-center justify-between gap-4 p-5">
            <Link href="/" className="text-xl font-bold">Cota</Link>
            <Link href="/rutas" className="underline underline-offset-4">Rutas</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-3xl p-5 sm:p-8">{children}</main>
      </body>
    </html>
  );
}
