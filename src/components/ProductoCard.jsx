import { Link } from "react-router-dom";
import ProductoImagen from "./ProductoImagen";
import { formatearPrecio } from "../utils";

// Tarjeta reutilizable: se usa en Inicio y en Menú
export default function ProductoCard({ producto }) {
  return (
    <article className="tarjeta-producto">
      <ProductoImagen imagen={producto.imagen} alt={producto.nombre} />
      <div className="tarjeta-contenido">
        <h3>{producto.nombre}</h3>
        <p>{producto.descripcion}</p>
        <div className="tarjeta-pie">
          <span className="precio">{formatearPrecio(producto.precio)}</span>
          <Link className="boton boton-secundario" to={`/menu/${producto.id}`}>
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
