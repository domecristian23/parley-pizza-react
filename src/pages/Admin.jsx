import { useState } from "react";
import { useProductos } from "../context/ProductosContext";
import ProductoForm from "../components/ProductoForm";
import ProductoImagen from "../components/ProductoImagen";
import Cargando from "../components/Cargando";
import MensajeError from "../components/MensajeError";
import { formatearPrecio } from "../utils";

// Página de gestión: acá están las 4 operaciones del CRUD
export default function Admin() {
  const { productos, cargando, error, cargar, crear, actualizar, eliminar } = useProductos();
  const [editando, setEditando] = useState(null); // producto que se está editando (null = modo "crear")
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState(null); // { tipo: "ok" | "error", texto }

  const guardar = async (datos) => {
    setGuardando(true);
    setAviso(null);
    try {
      if (editando) {
        await actualizar(editando.id, datos); // UPDATE
        setAviso({ tipo: "ok", texto: "Producto modificado correctamente." });
        setEditando(null);
      } else {
        await crear(datos); // CREATE
        setAviso({ tipo: "ok", texto: "Producto agregado correctamente." });
      }
    } catch (e) {
      setAviso({ tipo: "error", texto: e.message });
    } finally {
      setGuardando(false);
    }
  };

  const borrar = async (producto) => {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"?`)) return;
    setAviso(null);
    try {
      await eliminar(producto.id); // DELETE
      if (editando?.id === producto.id) setEditando(null);
      setAviso({ tipo: "ok", texto: "Producto eliminado." });
    } catch (e) {
      setAviso({ tipo: "error", texto: e.message });
    }
  };

  const editar = (producto) => {
    setEditando(producto);
    setAviso(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="seccion">
      <div className="contenedor">
        <p className="etiqueta">Panel</p>
        <h1 className="titulo-pagina">Administrar productos</h1>

        {aviso && <p className={`aviso aviso-${aviso.tipo}`} role="status">{aviso.texto}</p>}

        <div className="admin-contenido">
          <ProductoForm
            inicial={editando}
            onGuardar={guardar}
            onCancelar={() => setEditando(null)}
            guardando={guardando}
          />

          <div className="admin-lista">
            <h2>Productos ({productos.length})</h2>
            {cargando && <Cargando />}
            {error && <MensajeError mensaje={error} onReintentar={cargar} />}
            {!cargando && !error && productos.length === 0 && <p className="vacio">Todavía no hay productos.</p>}
            <ul>
              {productos.map((p) => (
                <li key={p.id} className="fila-producto">
                  <ProductoImagen imagen={p.imagen} alt={p.nombre} />
                  <div className="fila-info">
                    <strong>{p.nombre}</strong>
                    <span>{p.categoria} · {formatearPrecio(p.precio)}</span>
                  </div>
                  <div className="fila-botones">
                    <button className="boton boton-secundario" onClick={() => editar(p)}>Editar</button>
                    <button className="boton boton-secundario boton-peligro" onClick={() => borrar(p)}>Eliminar</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
