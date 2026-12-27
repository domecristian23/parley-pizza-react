import { useState } from "react";
import { useProductos } from "../context/ProductosContext";
import { CATEGORIAS } from "../data/categorias";
import ProductoCard from "../components/ProductoCard";
import Cargando from "../components/Cargando";
import MensajeError from "../components/MensajeError";

export default function Menu() {
  const { productos, cargando, error, cargar } = useProductos();
  const [filtro, setFiltro] = useState("todas");

  const visibles = filtro === "todas" ? productos : productos.filter((p) => p.categoria === filtro);

  return (
    <section className="seccion">
      <div className="contenedor">
        <p className="etiqueta">Elegí tu favorito</p>
        <h1 className="titulo-pagina">Nuestro menú</h1>

        <div className="filtros" role="group" aria-label="Filtrar por categoría">
          {[{ valor: "todas", etiqueta: "Todas" }, ...CATEGORIAS].map((c) => (
            <button
              key={c.valor}
              className={`filtro ${filtro === c.valor ? "activo" : ""}`}
              onClick={() => setFiltro(c.valor)}
            >
              {c.etiqueta}
            </button>
          ))}
        </div>

        {cargando && <Cargando texto="Cargando el menú..." />}
        {error && <MensajeError mensaje={error} onReintentar={cargar} />}
        {!cargando && !error && visibles.length === 0 && <p className="vacio">No hay productos en esta categoría.</p>}
        {!cargando && !error && (
          <div className="tarjetas">
            {visibles.map((p) => <ProductoCard key={p.id} producto={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
