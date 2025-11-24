export default function ImageCard({ src, alt, title, description, width = 1600, height = 900 }) {
  const srcLarge = src.includes('?') ? src.replace(/w=\d+/, `w=${width}`) : `${src}?w=${width}&auto=format`;
  const srcSmall = src.includes('?') ? src.replace(/w=\d+/, `w=${Math.round(width/2)}`) : `${src}?w=${Math.round(width/2)}&auto=format`;

  return (
    <div className="card">
      <div className="img-wrap">
        <img
          src={srcLarge}
          alt={alt}
          loading="lazy"
          decoding="async"
          srcSet={`${srcSmall} ${Math.round(width/2)}w, ${srcLarge} ${width}w`}
          sizes="(max-width:720px) 100vw, (max-width:1200px) 50vw, 33vw"
          width={width}
          height={height}
        />
      </div>
      {title && <h3>{title}</h3>}
      {description && <p className="kv" style={{ marginTop: 6 }}>{description}</p>}
    </div>
  );
}
