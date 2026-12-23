import api from "./axiosInstance";

export const getMovies = async () => (await api.get("/movies")).data;
export const addMovie = async (movie) => (await api.post("/movies", movie)).data;
export const updateMovie = async (id, movie) => (await api.put(`/movies/${id}`, movie)).data;
export const deleteMovie = async (id) => (await api.delete(`/movies/${id}`)).data;
