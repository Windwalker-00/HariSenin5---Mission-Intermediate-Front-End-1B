import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies, landscape, badge, onEdit, onDelete }) {
  return (
    <section>
      <h2 className="row__title">{title}</h2>
      <div className="row__list no-scrollbar">
        {movies.map((m) => (
          <MovieCard
            key={m.id}
            {...m}
            landscape={landscape}
            badge={badge}
            onEdit={() => onEdit(m)}
            onDelete={() => onDelete(m)}
          />
        ))}
      </div>
    </section>
  );
}
