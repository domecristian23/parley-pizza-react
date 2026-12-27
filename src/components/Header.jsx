import { NavLink } from "react-router-dom";

const ENLACES = [
  { to: "/", texto: "Inicio" },
  { to: "/menu", texto: "Menú" },
  { to: "/admin", texto: "Administrar" },
  { to: "/contacto", texto: "Contacto" },
];

export default function Header() {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado-contenido">
        <NavLink className="marca" to="/" aria-label="Ir al inicio de Parley Pizza">
          <img src={`${import.meta.env.BASE_URL}img/logo.png`} alt="Logo de Parley Pizza" />
          <span>Parley Pizza</span>
        </NavLink>

        <nav className="navegacion" aria-label="Navegación principal">
          {ENLACES.map((enlace) => (
            <NavLink key={enlace.to} to={enlace.to} end={enlace.to === "/"}>
              {enlace.texto}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
