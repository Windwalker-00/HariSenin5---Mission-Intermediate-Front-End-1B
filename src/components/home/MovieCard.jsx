export default function MovieCard({ title, color, image, landscape, badge, rating, onEdit, onDelete }) {
  return (
    <article
      className={`card ${landscape ? "card--landscape" : ""}`}
      style={{ background: `linear-gradient(135deg, ${color}, #0f172a)` }}
    >
      {image && <img src={image} alt={title} className="card__img" />}
      <div className="card__shade" />

      {!image && badge && <span className="card__badge">{badge}</span>}

      <div className="card__actions">
        <button type="button" onClick={onEdit} aria-label={`Ubah ${title}`}>✎</button>
        <button type="button" onClick={onDelete} aria-label={`Hapus ${title}`}>✕</button>
      </div>

      <div className="card__info">
        <h3 className="card__title">{title}</h3>
        {Number(rating) > 0 && <span className="card__rating">★ {rating}/5</span>}
      </div>
    </article>
  );
}
