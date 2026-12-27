import { useEffect, useState } from "react";
import { CATEGORIAS } from "../data/categorias";
import { IMAGENES_DISPONIBLES } from "../data/imagenesDisponibles";

const VACIO = { nombre: "", descripcion: "", categoria: "pizzas", precio: "", imagen: "" };

// Validación de los campos del producto: devuelve un objeto con los errores encontrados
function validar(datos) {
  const errores = {};
  if (datos.nombre.trim().length < 3) errores.nombre = "El nombre debe tener al menos 3 caracteres.";
  if (datos.descripcion.trim().length < 10) errores.descripcion = "La descripción debe tener al menos 10 caracteres.";
  if (!CATEGORIAS.some((c) => c.valor === datos.categoria)) errores.categoria = "Elegí una categoría.";
  if (!(Number(datos.precio) > 0)) errores.precio = "Ingresá un precio mayor a 0.";
  return errores;
}

// Formulario reutilizable para CREAR (sin "inicial") y EDITAR (con "inicial")
export default function ProductoForm({ inicial, onGuardar, onCancelar, guardando }) {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});

  // Cuando cambia el producto a editar, se cargan sus datos en el formulario
  useEffect(() => {
    setDatos(inicial ? { ...VACIO, ...inicial } : VACIO);
    setErrores({});
  }, [inicial]);

  const manejarCambio = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const manejarEnvio = (e) => {
    e.preventDefault();
    const encontrados = validar(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    onGuardar({
      nombre: datos.nombre.trim(),
      descripcion: datos.descripcion.trim(),
      categoria: datos.categoria,
      precio: Number(datos.precio),
      imagen: datos.imagen.trim(),
    });
  };

  return (
    <form className="formulario" onSubmit={manejarEnvio} noValidate>
      <h2>{inicial ? "Editar producto" : "Nuevo producto"}</h2>

      <div className="campo">
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" type="text" value={datos.nombre} onChange={manejarCambio} />
        {errores.nombre && <small className="error-campo">{errores.nombre}</small>}
      </div>

      <div className="campo">
        <label htmlFor="descripcion">Descripción</label>
        <textarea id="descripcion" name="descripcion" rows="3" value={datos.descripcion} onChange={manejarCambio} />
        {errores.descripcion && <small className="error-campo">{errores.descripcion}</small>}
      </div>

      <div className="fila-campos">
        <div className="campo">
          <label htmlFor="categoria">Categoría</label>
          <select id="categoria" name="categoria" value={datos.categoria} onChange={manejarCambio}>
            {CATEGORIAS.map((c) => (
              <option key={c.valor} value={c.valor}>{c.etiqueta}</option>
            ))}
          </select>
          {errores.categoria && <small className="error-campo">{errores.categoria}</small>}
        </div>

        <div className="campo">
          <label htmlFor="precio">Precio ($)</label>
          <input id="precio" name="precio" type="number" min="0" value={datos.precio} onChange={manejarCambio} />
          {errores.precio && <small className="error-campo">{errores.precio}</small>}
        </div>
      </div>

      <div className="campo">
        <label htmlFor="imagen">Imagen (nombre de archivo o URL, opcional)</label>
        <input id="imagen" name="imagen" type="text" list="lista-imagenes" value={datos.imagen} onChange={manejarCambio} />
        <datalist id="lista-imagenes">
          {IMAGENES_DISPONIBLES.map((img) => <option key={img} value={img} />)}
        </datalist>
      </div>

      <div className="botones-formulario">
        <button className="boton" type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : inicial ? "Guardar cambios" : "Agregar producto"}
        </button>
        {inicial && (
          <button className="boton boton-limpiar" type="button" onClick={onCancelar}>
            Cancelar edición
          </button>
        )}
      </div>
    </form>
  );
}
