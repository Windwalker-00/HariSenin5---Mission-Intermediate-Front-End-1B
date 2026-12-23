import { useEffect } from "react";
import { useMovieStore } from "../store/movieStore";

export function useMovies() {
  const store = useMovieStore();
  const { fetchMovies } = store;

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return store;
}
