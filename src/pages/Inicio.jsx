import { Link } from "react-router-dom";
import { useProductos } from "../context/ProductosContext";
import ProductoCard from "../components/ProductoCard";
import Cargando from "../components/Cargando";
import MensajeError from "../components/MensajeError";

export default function Inicio() {
  const { productos, cargando, error, cargar } = useProductos();
  const destacados = productos.slice(0, 3);

  return (
    <>
      {/* Portada con imagen de fondo a todo el ancho */}
      <section
        className="portada"
        style={{ "--portada-img": `url(${import.meta.env.BASE_URL}img/pizza-calabresa.jpg)` }}
      >
        <div className="contenedor">
          <div className="portada-texto">
            <p className="etiqueta">Pizzas, hamburguesas y papas</p>
            <h1>El sabor de compartir</h1>
            <p>Comida rica, hecha con ganas y para disfrutar en casa.</p>
            <Link className="boton" to="/menu">Conocé nuestro menú</Link>
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor">
          <p className="etiqueta">Algo rico para hoy</p>
          <h2>Para empezar</h2>
          {cargando && <Cargando />}
          {error && <MensajeError mensaje={error} onReintentar={cargar} />}
          {!cargando && !error && (
            <div className="tarjetas">
              {destacados.map((p) => <ProductoCard key={p.id} producto={p} />)}
            </div>
          )}
        </div>
      </section>

      <section className="seccion especialidades">
        <div className="contenedor">
          <p className="etiqueta">Hecho para disfrutar</p>
          <h2>Nuestras especialidades</h2>
          <div className="especialidades-contenido">
            <article><h3>Pizzas caseras</h3><p>Pizzas grandes con masa casera y combinaciones para todos los gustos.</p></article>
            <article><h3>Hamburguesas con papas</h3><p>Pan de queso, medallones de carne y acompañamientos abundantes.</p></article>
            <article><h3>Papas para compartir</h3><p>Una opción clásica para acompañar tu pedido, con distintas variedades.</p></article>
          </div>
          <p className="horarios">
            <i className="fa-solid fa-clock" aria-hidden="true"></i> Viernes y sábados: 19:30 a 23:00 · Domingos: 19:30 a 22:30
          </p>
        </div>
      </section>
    </>
  );
}
