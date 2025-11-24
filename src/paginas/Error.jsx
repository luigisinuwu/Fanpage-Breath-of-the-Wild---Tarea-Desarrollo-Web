import ImageCard from '../componentes/ImageCard';

export default function Error() {
  return (
    <section className="container">
      <div className="card" style={{ textAlign: 'center', padding: '1.5rem' }}>
        <ImageCard
          src="https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=800&auto=format&fit=crop"
          alt="404"
          title="404 — Página no encontrada"
        />
        <p style={{ marginTop: '.75rem', color: 'var(--muted)' }}>
          La ruta que buscaste no existe o fue escrita incorrectamente.
        </p>
        <a className="btn" href="/" style={{ marginTop: '.5rem', display: 'inline-block' }}>Volver al inicio</a>
      </div>
    </section>
  );
}
