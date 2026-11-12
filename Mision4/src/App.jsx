import Formulario from "./Formulario.jsx";
import Lista from "./Lista.jsx";

export default function App() {
  return (
    <div className="contenedor">
      <header>
        <h1>Club de lectura</h1>
        <p>Un sitio para apuntarse y compartir libros.</p>
      </header>
      <main className="columnas">
        <Formulario />
        <Lista />
      </main>
    </div>
  );
}
