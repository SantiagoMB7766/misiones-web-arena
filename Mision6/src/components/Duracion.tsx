'use client';

import { useState } from 'react';

export default function Duracion({ slug }: { slug: string }) {
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  async function consultar() {
    setCargando(true);
    setMensaje('');
    try {
      const res = await fetch(`/api/rutas?slug=${encodeURIComponent(slug)}`);
      if (!res.ok) throw new Error('Error al consultar');
      const ruta = await res.json();
      setMensaje(`Duración estimada: ${ruta.duracion}`);
    } catch {
      setMensaje('No se ha podido consultar la duración. Inténtalo de nuevo.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="space-y-3">
      <button type="button" onClick={consultar} disabled={cargando} className="rounded-lg bg-pino px-4 py-3 text-white disabled:opacity-70">
        {cargando ? 'Consultando...' : 'Consultar duración'}
      </button>
      <p role="status">{mensaje}</p>
    </div>
  );
}
