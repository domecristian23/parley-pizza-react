// Capa de acceso a la API (MockAPI). Todas las funciones usan fetch y lanzan Error si algo falla.
const API_URL = (import.meta.env.VITE_API_URL || "https://6b312bca3e2ec0070e9db787.mockapi.io/productos").replace(/\/$/, "");

async function request(path = "", options = {}) {
  if (!API_URL) {
    throw new Error("Falta configurar VITE_API_URL en el archivo .env (ver README).");
  }

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    // fetch solo rechaza por problemas de red
    throw new Error("No se pudo conectar con la API. Revisá tu conexión.");
  }

  if (!respuesta.ok) {
    throw new Error(`La API respondió con un error (${respuesta.status}).`);
  }
  return respuesta.json();
}

// READ
export const obtenerProductos = () => request();
// CREATE
export const crearProducto = (datos) => request("", { method: "POST", body: JSON.stringify(datos) });
// UPDATE
export const actualizarProducto = (id, datos) => request(`/${id}`, { method: "PUT", body: JSON.stringify(datos) });
// DELETE
export const eliminarProducto = (id) => request(`/${id}`, { method: "DELETE" });
