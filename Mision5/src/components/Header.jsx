import { useState } from 'react';

export default function Header() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    setDark(next);
    try {
      localStorage.setItem('cota-theme', next ? 'dark' : 'light');
    } catch {
      // El tema sigue funcionando aunque el almacenamiento esté bloqueado.
    }
  }

  return (
    <header className="border-b border-line dark:border-night-line">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 px-5 py-3 md:flex-nowrap md:px-8">
        <a href="#inicio" className="flex min-h-11 w-full items-center gap-2 text-2xl font-black tracking-tight md:w-auto" aria-label="Cota, inicio">
          <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="currentColor" className="text-pine dark:text-lime" />
            <path d="M5 23 14 8l5 9 3-5 6 11H5Z" fill="currentColor" className="text-lime dark:text-night" />
          </svg>
          <span>cota<span className="text-pine dark:text-lime">.</span></span>
        </a>
        <nav aria-label="Principal" className="flex flex-1 flex-wrap items-center justify-start gap-x-3 text-sm font-medium text-muted md:flex-none md:gap-8 dark:text-mist">
          <a className="flex min-h-11 items-center hover:underline" href="#rutas">Rutas</a>
          <a className="flex min-h-11 items-center hover:underline" href="#funciones">Funciones</a>
          <a className="flex min-h-11 items-center hover:underline" href="#preguntas">Preguntas</a>
        </nav>
        <button type="button" onClick={toggleTheme} aria-label="Modo oscuro" aria-pressed={dark} className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface transition-colors hover:bg-map dark:border-night-line dark:bg-night-panel dark:hover:bg-map-night">
          {dark ? (
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M20.5 14A8.7 8.7 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z"/></svg>
          )}
        </button>
      </div>
    </header>
  );
}
