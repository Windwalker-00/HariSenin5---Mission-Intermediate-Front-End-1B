export default function MovieCard({ title, color, image, landscape, badge, rating }) {
  return (
    <article
      className={`card ${landscape ? "card--landscape" : ""}`}
      style={{ background: `linear-gradient(135deg, ${color}, #0f172a)` }}
    >
      {image && <img src={image} alt={title} className="card__img" />}
      <div className="card__shade" />

      {badge && <span className="card__badge">{badge}</span>}

      <div className="card__info">
        <h3 className="card__title">{title}</h3>
        {rating && <span className="card__rating">★ {rating}</span>}
      </div>
    </article>
  );
}
