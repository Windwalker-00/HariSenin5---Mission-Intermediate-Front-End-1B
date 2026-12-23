import { create } from "zustand";
import * as service from "../services/api/movieService";

export const useMovieStore = create((set) => {
  // Menjalankan aksi API dan menyimpan pesan error jika gagal
  const run = async (action) => {
    set({ error: null });
    try {
      await action();
      return true;
    } catch (e) {
      set({ error: e.message });
      return false;
    }
  };

  return {
    movies: [],
    loading: false,
    error: null,

    fetchMovies: async () => {
      set({ loading: true });
      await run(async () => set({ movies: await service.getMovies() }));
      set({ loading: false });
    },

    addMovie: (data) =>
      run(async () => {
        const created = await service.addMovie(data);
        set((s) => ({ movies: [...s.movies, created] }));
      }),

    updateMovie: (id, data) =>
      run(async () => {
        const updated = await service.updateMovie(id, data);
        set((s) => ({ movies: s.movies.map((m) => (m.id === id ? updated : m)) }));
      }),

    deleteMovie: (id) =>
      run(async () => {
        await service.deleteMovie(id);
        set((s) => ({ movies: s.movies.filter((m) => m.id !== id) }));
      }),
  };
});
