import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  obtenerProductos,
} from "../api/productosApi";

// Contexto compartido: la lista de productos se pide una sola vez y la usan todas las páginas
const ProductosContext = createContext(null);

export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      setProductos(await obtenerProductos());
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  // Después de cada operación se actualiza el estado local con lo que devolvió la API
  const crear = async (datos) => {
    const nuevo = await crearProducto(datos);
    setProductos((actuales) => [...actuales, nuevo]);
    return nuevo;
  };

  const actualizar = async (id, datos) => {
    const modificado = await actualizarProducto(id, datos);
    setProductos((actuales) => actuales.map((p) => (p.id === id ? modificado : p)));
    return modificado;
  };

  const eliminar = async (id) => {
    await eliminarProducto(id);
    setProductos((actuales) => actuales.filter((p) => p.id !== id));
  };

  return (
    <ProductosContext.Provider value={{ productos, cargando, error, cargar, crear, actualizar, eliminar }}>
      {children}
    </ProductosContext.Provider>
  );
}

// Hook propio para consumir el contexto
export function useProductos() {
  const contexto = useContext(ProductosContext);
  if (!contexto) throw new Error("useProductos debe usarse dentro de ProductosProvider");
  return contexto;
}
