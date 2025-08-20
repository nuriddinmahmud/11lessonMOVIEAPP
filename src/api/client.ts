import axios, { AxiosError, type InternalAxiosRequestConfig, AxiosHeaders } from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const bearer = import.meta.env.VITE_TMDB_TOKEN; 
  const apiKey = import.meta.env.VITE_TMDB_KEY;   

  if (bearer) {
    if (config.headers && typeof (config.headers as AxiosHeaders).set === "function") {
      (config.headers as AxiosHeaders).set("Authorization", `Bearer ${bearer}`);
    } else {
      config.headers = { ...(config.headers || {}), Authorization: `Bearer ${bearer}` } as any;
    }
  }

  if (!bearer && apiKey) {
    config.params = { ...(config.params || {}), api_key: apiKey };
  }

  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err: AxiosError) => {
    console.error("[API ERROR]", {
      url: err.config?.url,
      status: err.response?.status,
      data: err.response?.data,
    });
    return Promise.reject(err);
  }
);
