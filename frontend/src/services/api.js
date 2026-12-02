import axios from "axios";

const rawBaseUrl = (import.meta.env.VITE_BACKEND_API_URL || "").replace(
  /\/+$/,
  "",
);

export const API_BASE_URL = rawBaseUrl.endsWith("/api")
  ? rawBaseUrl.slice(0, -4)
  : rawBaseUrl;

const API = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("radah_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("radah_token");
      localStorage.removeItem("radah_client");
    }
    return Promise.reject(error);
  },
);

export default API;
