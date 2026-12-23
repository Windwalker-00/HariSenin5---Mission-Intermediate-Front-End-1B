import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

// Interceptor: menangani error API di satu tempat
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error.message);
    return Promise.reject(error);
  }
);

export default api;
