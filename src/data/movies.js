// Poster memakai gradient sebagai placeholder. Ganti `image` dengan URL poster asli jika ada.
const colors = ["#4338ca", "#be123c", "#047857", "#d97706", "#0369a1", "#a21caf", "#0d9488", "#c2410c"];

const make = (titles, offset = 0, extra = {}) =>
  titles.map((title, i) => ({
    id: `${title}-${offset + i}`,
    title,
    color: colors[(offset + i) % colors.length],
    image: null,
    ...extra,
  }));

export const continueWatching = make(
  ["Don't Look Up", "The Batman", "Blue Lock", "A Man Called Otto", "Avengers"],
  0,
  { landscape: true, rating: "4.5/5" }
);

export const topRatedToday = make(
  ["Suzume", "Jujutsu Kaisen", "Big Hero 6", "Quantum Man", "Black Adam", "Spider-Man"],
  2,
  { badge: "Episode Baru" }
);

export const trending = make(
  ["Ice Age", "Tiny Pretty Things", "Kingdom", "Wolf Hunt", "Turning Red", "Space Chase"],
  4,
  { badge: "Top 10" }
);

export const newReleases = make(
  ["Orbit", "Rumah Kaca", "Dua Garis", "Lampu Merah", "Senja", "Hujan Turun"],
  1,
  { badge: "Baru" }
);
