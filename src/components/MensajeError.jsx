export default function MensajeError({ mensaje, onReintentar }) {
  return (
    <div className="estado estado-error" role="alert">
      <p>⚠️ {mensaje}</p>
      {onReintentar && (
        <button className="boton boton-secundario" onClick={onReintentar}>
          Reintentar
        </button>
      )}
    </div>
  );
}
