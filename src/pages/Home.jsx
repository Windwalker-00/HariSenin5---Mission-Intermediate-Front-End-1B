import Footer from "../components/home/Footer";
import Hero from "../components/home/Hero";
import MovieRow from "../components/home/MovieRow";
import Navbar from "../components/home/Navbar";
import { continueWatching, newReleases, topRatedToday, trending } from "../data/movies";

const rows = [
  { title: "Melanjutkan Tonton Film", movies: continueWatching },
  { title: "Top Rating Film dan Series Hari ini", movies: topRatedToday },
  { title: "Film Trending", movies: trending },
  { title: "Rilis Baru", movies: newReleases },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero
        title="Duty After School"
        description="Sebuah benda tak dikenal mengancam dunia. Para siswa dipanggil untuk menjalani wajib militer dan melawan ancaman tersebut."
        rating="18+"
      />
      <main className="home-main">
        {rows.map((r) => (
          <MovieRow key={r.title} {...r} />
        ))}
      </main>
      <Footer />
    </>
  );
}
