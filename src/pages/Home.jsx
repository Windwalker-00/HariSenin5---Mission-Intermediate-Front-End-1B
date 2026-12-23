import { useEffect, useRef, useState } from "react";
import Footer from "../components/home/Footer";
import Hero from "../components/home/Hero";
import MovieForm from "../components/home/MovieForm";
import MovieRow from "../components/home/MovieRow";
import Navbar from "../components/home/Navbar";
import { categories } from "../data/categories";
import { useMovies } from "../hooks/useMovies";

export default function Home() {
  const { movies, loading, error, addMovie, updateMovie, deleteMovie } = useMovies();
  const [editing, setEditing] = useState(null);
  const formRef = useRef(null);

  // Gulir ke form saat tombol ubah ditekan
  useEffect(() => {
    if (editing) formRef.current.scrollIntoView({ behavior: "smooth" });
  }, [editing]);

  const handleSubmit = async (data) => {
    if (!editing) return addMovie(data);
    const ok = await updateMovie(editing.id, data);
    if (ok) setEditing(null);
    return ok;
  };

  const handleDelete = async (movie) => {
    if (!window.confirm(`Hapus "${movie.title}"?`)) return;
    const ok = await deleteMovie(movie.id);
    if (ok && editing?.id === movie.id) setEditing(null);
  };

  return (
    <>
      <Navbar />
      <Hero
        title="Duty After School"
        description="Sebuah benda tak dikenal mengancam dunia. Para siswa dipanggil untuk menjalani wajib militer dan melawan ancaman tersebut."
        rating="18+"
      />
      <main className="home-main">
        {loading && movies.length === 0 && <p className="status">Memuat film...</p>}
        {error && <p className="status status--error">Terjadi kesalahan: {error}</p>}

        {categories.map(({ key, ...row }) => (
          <MovieRow
            key={key}
            {...row}
            movies={movies.filter((m) => m.category === key)}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        ))}

        <div ref={formRef}>
          <MovieForm
            key={editing?.id ?? "new"}
            movie={editing}
            onSubmit={handleSubmit}
            onCancel={() => setEditing(null)}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
