import Button from "../ui/Button";

export default function Hero({ title, description, rating }) {
  return (
    <section className="hero">
      <div className="hero__content">
        <div className="hero__text">
          <h1 className="hero__title">{title}</h1>
          <p className="hero__desc">{description}</p>
          <div className="hero__actions">
            <Button>▶ Mulai</Button>
            <Button variant="ghost">ⓘ Selengkapnya</Button>
            <span className="hero__rating">{rating}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
