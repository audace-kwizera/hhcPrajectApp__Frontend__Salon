import axios from "axios";

export const STORAGE_KEYS = {
  TOKEN: "hhc_salon_token",
  USER: "hhc_salon_user",
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem(
      STORAGE_KEYS.TOKEN
    );

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (
      typeof window !== "undefined" &&
      error.response?.status === 401
    ) {
      localStorage.removeItem(
        STORAGE_KEYS.TOKEN
      );

      localStorage.removeItem(
        STORAGE_KEYS.USER
      );

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;