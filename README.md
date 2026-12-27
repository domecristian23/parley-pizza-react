# Parley Pizza - Aplicación web con React

Aplicación web de una rotisería (pizzas, hamburguesas y papas) desarrollada como _Trabajo Práctico Final_ de la Diplomatura en Desarrollo Web Fullstack. Muestra el menú consumiendo una API pública y permite _crear, leer, modificar y eliminar_ productos, además de enviar mensajes de contacto por correo.

## Cómo ejecutarlo localmente

Requisitos: Node.js 18 o superior.

1. Descargar o clonar este repositorio y abrir la carpeta en una terminal.
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el proyecto:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la dirección que aparece en la terminal (normalmente http://localhost:5173).

La API (MockAPI) y el formulario de contacto (Web3Forms) ya vienen configurados, así que no hace falta crear ningún archivo adicional.

## Funcionalidades

- **Inicio**: portada y productos destacados.
- **Menú**: listado de productos con filtro por categoría.
- **Detalle de producto** (`/menu/:id`): ruta dinámica con la información completa.
- **Administrar**: CRUD completo (crear, editar y eliminar productos) con validación de campos.
- **Contacto**: formulario con validación que envía correos reales con Web3Forms.
- Estados de **carga** y manejo de **errores** en todas las pantallas que usan la API.
- Diseño **responsive** (mobile first).

## Tecnologías utilizadas

- React 18 (Hooks: `useState`, `useEffect`, `useContext`, `useCallback`)
- React Router DOM 6 (`HashRouter`, rutas anidadas, `NavLink`, `useParams`)
- Vite
- [MockAPI](https://mockapi.io/) como API REST (recurso `productos`)
- [Web3Forms](https://web3forms.com/) para el envío de correos
- CSS puro (Flexbox) y Font Awesome

## Estructura del proyecto

```
public/img/            Fotos y logo
scripts/               Script para cargar los datos iniciales
src/
├── api/               Llamadas a la API (fetch)
├── components/        Componentes reutilizables (Header, ProductoCard, ProductoForm...)
├── context/           Estado global de productos (Context + Hooks)
├── data/              Categorías, imágenes y productos iniciales
├── pages/             Páginas: Inicio, Menú, Detalle, Administrar, Contacto, 404
├── styles/            Hoja de estilos
├── App.jsx            Definición de rutas
└── main.jsx           Punto de entrada
```

## Usar tu propia API (opcional)

Si querés conectar el proyecto a tu propia API de MockAPI con el recurso `productos` (campos: `nombre`, `descripcion`, `categoria`, `precio` e `imagen`), creá un archivo `.env` con la URL (`VITE_API_URL=...`) y cargá los productos iniciales con:

```bash
npm run cargar-datos -- https://TU-ID.mockapi.io/productos
```

## Autor

Proyecto desarrollado por Domé Cristian para la UTN (Diplomatura en Desarrollo Web Fullstack).
