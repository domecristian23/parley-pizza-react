import { Link, useParams } from "react-router-dom";
import { useProductos } from "../context/ProductosContext";
import ProductoImagen from "../components/ProductoImagen";
import Cargando from "../components/Cargando";
import MensajeError from "../components/MensajeError";
import { formatearPrecio } from "../utils";

// Ruta dinámica: /menu/:id
export default function ProductoDetalle() {
  const { id } = useParams();
  const { productos, cargando, error, cargar } = useProductos();
  const producto = productos.find((p) => String(p.id) === id);

  if (cargando) return <section className="seccion"><div className="contenedor"><Cargando /></div></section>;
  if (error) return <section className="seccion"><div className="contenedor"><MensajeError mensaje={error} onReintentar={cargar} /></div></section>;

  if (!producto) {
    return (
      <section className="seccion">
        <div className="contenedor estado">
          <p>No encontramos ese producto.</p>
          <Link className="boton" to="/menu">Volver al menú</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="seccion">
      <div className="contenedor detalle">
        <div className="detalle-imagen"><ProductoImagen imagen={producto.imagen} alt={producto.nombre} /></div>
        <div className="detalle-texto">
          <p className="etiqueta">{producto.categoria}</p>
          <h1>{producto.nombre}</h1>
          <p>{producto.descripcion}</p>
          <p className="precio precio-grande">{formatearPrecio(producto.precio)}</p>
          <div className="botones-formulario">
            <Link className="boton" to="/contacto">Consultar</Link>
            <Link className="boton boton-limpiar" to="/menu">Volver al menú</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
