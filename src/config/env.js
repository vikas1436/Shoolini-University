const rawUseMock = import.meta.env.VITE_USE_MOCK;

export const ENV = {
  API_BASE_URL:
    (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(
      /\/+$/,
      ""
    ),
  USE_MOCK_API: rawUseMock === undefined ? true : rawUseMock !== "false",
  API_TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT) || 15000,
};

export const STORAGE_KEYS = {
  AUTH: "elogisol_auth",
  TOKEN: "elogisol_token",
  REMEMBERED_USERNAME: "elogisol_remembered_username",
  CAMPUS: "elogisol_active_campus",
};

export const UNAUTHORIZED_EVENT = "elogisol:unauthorized";
