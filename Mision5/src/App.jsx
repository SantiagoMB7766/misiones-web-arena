import Header from './components/Header.jsx';
import RoutePreview from './components/RoutePreview.jsx';

const features = [
  { number: '01', title: 'Elige tu recorrido', text: 'Compara rutas por distancia y desnivel antes de decidir cuánto quieres caminar.' },
  { number: '02', title: 'Calcula tu esfuerzo', text: 'Consulta el tiempo estimado y la dificultad para organizar la salida a tu ritmo.' },
  { number: '03', title: 'Lleva un plan claro', text: 'Reúne el trazado y los datos del recorrido en una sola vista, sin distraerte con menús.' },
];

const questions = [
  { question: '¿Puedo seguir estas rutas en la montaña?', answer: 'No. Los mapas y recorridos de esta demo son ilustrativos. Para una excursión real, consulta cartografía actualizada y las condiciones del terreno.' },
  { question: '¿Tengo que registrarme?', answer: 'No. Puedes probar las tres rutas directamente desde la página, sin crear una cuenta.' },
  { question: '¿Qué datos guarda Cota?', answer: 'Solo guarda la preferencia de tema claro u oscuro en el navegador. La demo no solicita datos personales.' },
];

function FeatureCard({ feature }) {
  return (
    <article className="flex flex-col gap-3 rounded-panel border border-line bg-surface p-6 dark:border-night-line dark:bg-night-panel">
      <span className="font-display text-3xl text-pine dark:text-lime">{feature.number}</span>
      <h3 className="text-xl font-bold">{feature.title}</h3>
      <p className="leading-relaxed text-muted dark:text-mist">{feature.text}</p>
    </article>
  );
}

export default function App() {
  return (
    <div id="inicio" className="min-h-screen bg-paper font-sans text-ink antialiased dark:bg-night dark:text-paper">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:block focus:p-4">Saltar al contenido</a>
      <Header />
      <main id="contenido" className="mx-auto max-w-7xl px-5 md:px-8">
        <section aria-labelledby="hero-title" className="grid items-center gap-10 py-10 md:gap-12 md:py-section lg:grid-cols-2 lg:py-20 xl:gap-20">
          <div className="motion-safe:animate-enter">
            <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-pine uppercase dark:text-lime"><span className="size-2 rounded-full bg-pine dark:bg-lime" aria-hidden="true" /> Planificador de montaña</p>
            <h1 id="hero-title" className="mt-5 max-w-xl font-display text-5xl leading-none tracking-tight sm:text-6xl xl:text-7xl">El camino empieza <span className="text-pine italic dark:text-lime">antes de salir.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted dark:text-mist">Encuentra un recorrido a tu medida, compara el desnivel y prepara tu próxima escapada sin perderte entre mapas y hojas de cálculo.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#rutas" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-pine px-6 py-3 font-semibold text-white transition-colors hover:bg-pine-deep dark:bg-lime dark:text-night dark:hover:bg-paper">Probar la demo <span aria-hidden="true">→</span></a>
              <a href="#funciones" className="inline-flex min-h-12 items-center justify-center rounded-full border border-line px-6 py-3 font-semibold transition-colors hover:bg-map dark:border-night-line dark:hover:bg-night-panel">Cómo funciona</a>
            </div>
            <p className="mt-5 text-sm text-muted dark:text-mist">Tres recorridos de ejemplo · Sin registro</p>
          </div>
          <RoutePreview />
        </section>
        <section id="funciones" aria-labelledby="features-title" className="scroll-mt-6 border-t border-line py-12 md:py-section dark:border-night-line">
          <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="features-title" className="max-w-lg font-display text-3xl leading-tight tracking-tight md:text-4xl">Menos tiempo preparando.<br />Más tiempo fuera.</h2>
            <p className="max-w-sm text-muted dark:text-mist">Lo necesario para elegir una ruta y saber qué te espera antes de ponerte las botas.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => <FeatureCard key={feature.number} feature={feature} />)}
          </div>
        </section>
        <section id="preguntas" aria-labelledby="faq-title" className="grid scroll-mt-6 gap-6 border-t border-line py-12 md:grid-cols-2 md:gap-12 md:py-section dark:border-night-line">
          <div>
            <p className="mb-3 text-xs font-bold tracking-widest text-pine uppercase dark:text-lime">Antes de salir</p>
            <h2 id="faq-title" className="font-display text-3xl tracking-tight md:text-4xl">Preguntas frecuentes</h2>
          </div>
          <div className="divide-y divide-line border-y border-line dark:divide-night-line dark:border-night-line">
            {questions.map(({ question, answer }) => (
              <details key={question} className="group py-1">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">{question}<span className="shrink-0 text-xl text-pine group-open:rotate-45 dark:text-lime" aria-hidden="true">+</span></summary>
                <p className="pb-4 pr-6 text-sm leading-relaxed text-muted dark:text-mist">{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section aria-labelledby="cta-title" className="mb-12 flex flex-col items-start justify-between gap-6 rounded-panel bg-pine-deep p-7 text-white md:mb-section md:flex-row md:items-center md:p-10 dark:bg-lime dark:text-night">
          <div><h2 id="cta-title" className="font-display text-3xl md:text-4xl">¿Una vuelta por la montaña?</h2><p className="mt-2 text-paper dark:text-pine-deep">Prueba los recorridos y elige tu dificultad.</p></div>
          <a href="#rutas" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-lime px-6 py-3 font-bold text-night hover:bg-white focus-visible:outline-lime dark:bg-night dark:text-white dark:hover:bg-pine-deep dark:focus-visible:outline-night">Explorar rutas <span className="ml-2" aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer className="border-t border-line dark:border-night-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-8 dark:text-mist">
          <a href="#inicio" className="flex min-h-11 items-center font-bold text-ink dark:text-paper">cota.</a>
          <p>Proyecto conceptual · Cartografía de ejemplo</p>
          <a href="#inicio" className="flex min-h-11 items-center underline underline-offset-4">Volver arriba ↑</a>
        </div>
      </footer>
    </div>
  );
}
