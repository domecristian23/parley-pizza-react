import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Inicio from "./pages/Inicio";
import Menu from "./pages/Menu";
import ProductoDetalle from "./pages/ProductoDetalle";
import Admin from "./pages/Admin";
import Contacto from "./pages/Contacto";
import NotFound from "./pages/NotFound";

// Definición de rutas de la aplicación
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:id" element={<ProductoDetalle />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
