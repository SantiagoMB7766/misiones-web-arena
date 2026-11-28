import { useState } from 'react';

const routes = [
  { id: 'bosque', name: 'Pinar del Norte', level: 'Fácil', distance: '5,2 km', elevation: '+180 m', time: '1 h 45 min', description: 'Un paseo circular entre pinos, con poco desnivel y un mirador a mitad de camino.', path: 'M83 213 C53 162 103 123 157 152 S238 183 269 128 324 108 347 151 312 221 248 233 130 250 83 213', start: [83, 213] },
  { id: 'lago', name: 'Laguna Alta', level: 'Moderada', distance: '9,8 km', elevation: '+420 m', time: '3 h 20 min', description: 'Una subida progresiva hasta una laguna de montaña, con regreso por el valle.', path: 'M68 224 C113 233 142 195 151 139 S202 58 255 87 267 140 307 163 361 207 301 241 147 269 68 224', start: [68, 224] },
  { id: 'cresta', name: 'Cresta del Viento', level: 'Difícil', distance: '14,3 km', elevation: '+890 m', time: '5 h 30 min', description: 'Un recorrido largo con una subida exigente y un tramo por la cresta.', path: 'M56 240 C85 196 100 139 148 128 S189 43 245 47 282 105 338 85 382 136 339 185 224 192 186 242 93 273 56 240', start: [56, 240] },
];

const contours = [
  'M-30 50 Q80 85 142 36 T310 35 T460 10',
  'M-20 78 Q80 115 152 62 T308 64 T450 43',
  'M-15 108 Q68 151 163 89 T303 94 T450 76',
  'M-15 137 Q78 177 174 117 T308 124 T450 109',
  'M-10 166 Q80 211 181 148 T312 154 T450 140',
  'M-12 200 Q91 247 195 179 T315 184 T450 173',
  'M-10 232 Q102 277 200 211 T320 214 T450 206',
  'M-10 264 Q112 306 216 245 T330 243 T450 235',
  'M-10 297 Q117 333 230 275 T340 277 T450 267',
];

function RouteMap({ route }) {
  return (
    <div className="overflow-hidden rounded-xl bg-map dark:bg-map-night">
      <svg viewBox="0 0 420 300" className="block h-auto w-full" role="img" aria-label={`Mapa ilustrativo de ${route.name}`}>
        <g fill="none" stroke="currentColor" strokeWidth="1.2" className="text-map-line dark:text-map-night-line">
          {contours.map((path) => <path key={path} d={path} />)}
          <ellipse cx="258" cy="77" rx="42" ry="21" transform="rotate(-20 258 77)" />
          <ellipse cx="258" cy="77" rx="25" ry="11" transform="rotate(-20 258 77)" />
        </g>
        <path d="M0 177 Q70 130 98 166 T165 173 Q205 152 239 188 T320 210 Q362 195 420 220" fill="none" stroke="#809f9b" strokeWidth="3" strokeDasharray="5 5" opacity=".8" />
        <path d={route.path} stroke="currentColor" strokeWidth="9" fill="none" strokeLinecap="round" className="text-surface dark:text-night" />
        <path d={route.path} stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" className="text-pine dark:text-lime" />
        <circle cx={route.start[0]} cy={route.start[1]} r="7" fill="currentColor" className="text-pine dark:text-lime" />
        <circle cx={route.start[0]} cy={route.start[1]} r="3" fill="currentColor" className="text-white dark:text-night" />
        <g className="text-ink dark:text-mist" fill="currentColor" fontSize="11" fontWeight="600">
          <text x="18" y="25">N</text><path d="M22 32l-5 16 5-4 5 4Z" />
          <text x="278" y="38">1.740 m</text>
          <text x="290" y="285">Mapa ilustrativo</text>
        </g>
      </svg>
    </div>
  );
}

export default function RoutePreview() {
  const [selected, setSelected] = useState(routes[0].id);
  const route = routes.find((item) => item.id === selected);

  return (
    <section id="rutas" aria-labelledby="routes-title" className="scroll-mt-6 rounded-panel border border-line bg-surface p-4 shadow-sm sm:p-6 dark:border-night-line dark:bg-night-panel">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id="routes-title" className="font-display text-xl font-bold">Explora una ruta</h2>
        <span className="rounded-full bg-map px-3 py-1 text-xs font-semibold text-pine-deep dark:bg-map-night dark:text-lime">Demo interactiva</span>
      </div>
      <RouteMap route={route} />
      <div className="mt-4" aria-live="polite" aria-atomic="true">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-bold">{route.name}</h3>
          <span className="text-sm font-semibold text-pine dark:text-lime">{route.level}</span>
        </div>
        <dl className="mt-3 grid grid-cols-3 gap-2 border-y border-line py-3 text-sm dark:border-night-line">
          {[["Distancia", route.distance], ["Desnivel", route.elevation], ["Duración", route.time]].map(([label, value]) => (
            <div key={label}><dt className="text-xs text-muted dark:text-mist">{label}</dt><dd className="mt-1 font-bold tabular-nums">{value}</dd></div>
          ))}
        </dl>
        <p className="mt-3 text-sm leading-relaxed text-muted dark:text-mist">{route.description}</p>
      </div>
      <div role="group" aria-label="Seleccionar ruta" className="mt-4 grid grid-cols-3 gap-2">
        {routes.map((item) => (
          <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)} className={`min-h-11 cursor-pointer rounded-lg border px-1 py-2 text-xs font-semibold transition-colors sm:text-sm ${selected === item.id ? 'border-pine bg-pine text-white dark:border-lime dark:bg-lime dark:text-night' : 'border-line text-muted hover:bg-map dark:border-night-line dark:text-mist dark:hover:bg-map-night'}`}>
            {item.level}
          </button>
        ))}
      </div>
    </section>
  );
}
