import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="seccion">
      <div className="contenedor estado">
        <h1>404</h1>
        <p>La página que buscás no existe.</p>
        <Link className="boton" to="/">Volver al inicio</Link>
      </div>
    </section>
  );
}
