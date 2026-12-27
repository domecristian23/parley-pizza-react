// Carga los productos iniciales en tu API de MockAPI (se ejecuta UNA sola vez).
// Uso: npm run cargar-datos -- https://TU-ID.mockapi.io/api/v1/productos
import { readFile } from "node:fs/promises";

const url = process.argv[2];
if (!url) {
  console.error("Falta la URL. Ejemplo: npm run cargar-datos -- https://TU-ID.mockapi.io/api/v1/productos");
  process.exit(1);
}

const productos = JSON.parse(await readFile(new URL("../src/data/productosIniciales.json", import.meta.url)));

for (const p of productos) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p),
  });
  console.log(res.ok ? "OK   " : `ERROR ${res.status}`, p.nombre);
}
