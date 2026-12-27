import { useState } from "react";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "08462b2a-71f0-404a-919a-ab4135c01a7b";
const INICIAL = { nombre: "", email: "", mensaje: "" };

function validar({ nombre, email, mensaje }) {
  const errores = {};
  if (nombre.trim().length < 2) errores.nombre = "Ingresá tu nombre.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errores.email = "Ingresá un correo válido.";
  if (mensaje.trim().length < 10) errores.mensaje = "El mensaje debe tener al menos 10 caracteres.";
  return errores;
}

export default function Contacto() {
  const [datos, setDatos] = useState(INICIAL);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState("inicial"); // inicial | enviando | enviado | error
  const [errorEnvio, setErrorEnvio] = useState("");

  const manejarCambio = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    const encontrados = validar(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setEstado("enviando");
    setErrorEnvio("");
    try {
      if (!WEB3FORMS_KEY) throw new Error("El envío de correos todavía no está configurado.");

      // Web3Forms envía el mensaje a tu correo sin necesidad de backend propio
      const respuesta = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Nuevo mensaje desde Parley Pizza",
          name: datos.nombre,
          email: datos.email,
          message: datos.mensaje,
        }),
      });
      const resultado = await respuesta.json();
      if (!resultado.success) throw new Error(resultado.message || "No se pudo enviar el mensaje.");

      setEstado("enviado");
      setDatos(INICIAL);
    } catch (err) {
      setErrorEnvio(err instanceof TypeError ? "No hay conexión. Intentá de nuevo." : err.message);
      setEstado("error");
    }
  };

  return (
    <section className="seccion">
      <div className="contenedor contacto-contenido">
        <div className="contacto-texto">
          <p className="etiqueta">Estamos para ayudarte</p>
          <h1 className="titulo-pagina">Contacto</h1>
          <p>¿Querés consultar por nuestros productos? Escribinos.</p>
          <p><i className="fa-solid fa-location-dot" aria-hidden="true"></i> Aldea Brasilera, Entre Ríos</p>
          <p><i className="fa-brands fa-instagram" aria-hidden="true"></i> @parleypizza</p>
          <p><i className="fa-solid fa-phone" aria-hidden="true"></i> 343 532 5591</p>
        </div>

        <form className="formulario" onSubmit={enviar} noValidate>
          {estado === "enviado" && (
            <p className="aviso aviso-ok" role="status">¡Gracias! Recibimos tu mensaje y te responderemos pronto.</p>
          )}
          {estado === "error" && <p className="aviso aviso-error" role="alert">{errorEnvio}</p>}

          <div className="campo">
            <label htmlFor="c-nombre">Nombre</label>
            <input id="c-nombre" name="nombre" type="text" value={datos.nombre} onChange={manejarCambio} />
            {errores.nombre && <small className="error-campo">{errores.nombre}</small>}
          </div>
          <div className="campo">
            <label htmlFor="c-email">Correo electrónico</label>
            <input id="c-email" name="email" type="email" value={datos.email} onChange={manejarCambio} />
            {errores.email && <small className="error-campo">{errores.email}</small>}
          </div>
          <div className="campo">
            <label htmlFor="c-mensaje">Mensaje</label>
            <textarea id="c-mensaje" name="mensaje" rows="5" value={datos.mensaje} onChange={manejarCambio} />
            {errores.mensaje && <small className="error-campo">{errores.mensaje}</small>}
          </div>

          <button className="boton" type="submit" disabled={estado === "enviando"}>
            {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>
      </div>
    </section>
  );
}
