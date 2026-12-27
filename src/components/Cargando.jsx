export default function Cargando({ texto = "Cargando..." }) {
  return (
    <div className="estado" role="status">
      <div className="spinner" aria-hidden="true"></div>
      <p>{texto}</p>
    </div>
  );
}
