import axios from "axios";
import { ENV, STORAGE_KEYS, UNAUTHORIZED_EVENT } from "../config/env";

export const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const campus = localStorage.getItem(STORAGE_KEYS.CAMPUS);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (campus) {
      config.headers["X-Campus-Name"] = campus;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401 && !ENV.USE_MOCK_API) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.AUTH);
      window.dispatchEvent(new CustomEvent(UNAUTHORIZED_EVENT));
    }

    return Promise.reject(error);
  }
);

export function getApiErrorMessage(
  error,
  fallback = "Something went wrong. Please try again."
) {
  if (!error) return fallback;
  if (typeof error === "string") return error;

  const responseData = error?.response?.data;
  if (typeof responseData === "string") return responseData;
  if (responseData?.message) return responseData.message;
  if (responseData?.error) return responseData.error;
  if (error?.message) return error.message;

  return fallback;
}
