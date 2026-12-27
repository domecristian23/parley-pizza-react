import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

// Estructura común a todas las páginas: Header + contenido de la ruta (Outlet) + Footer
export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
