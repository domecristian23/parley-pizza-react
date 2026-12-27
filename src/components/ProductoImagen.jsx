// Muestra la foto de un producto. Acepta un nombre de archivo (public/img) o una URL completa.
// Si la imagen falla o no existe, muestra el logo.
const base = import.meta.env.BASE_URL;

export default function ProductoImagen({ imagen, alt }) {
  const src = !imagen ? `${base}img/logo.png` : imagen.startsWith("http") ? imagen : `${base}img/${imagen}`;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = `${base}img/logo.png`;
      }}
    />
  );
}
