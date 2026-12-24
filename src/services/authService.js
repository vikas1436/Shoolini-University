import { ENV } from "../config/env";
import { apiClient, getApiErrorMessage } from "./apiClient";
import { ENDPOINTS } from "./endpoints";

const DEMO_USERNAME = "demo";
const DEMO_PASSWORD = "Demo@123";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const authService = {
  /**
   * Authenticates a user.
   * Mock mode (`VITE_USE_MOCK=true`): checks demo credentials locally.
   * Live mode (`VITE_USE_MOCK=false`): calls POST /auth/login and expects
   * `{ token, user: { username, displayName, role } }` (or flat equivalent).
   */
  async login({ username, password }) {
    const cleanUsername = username.trim();

    if (ENV.USE_MOCK_API) {
      await delay(650);

      if (cleanUsername !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
        throw new Error("Invalid username or password.");
      }

      return {
        token: "mock-jwt-token",
        user: {
          username: DEMO_USERNAME,
          displayName: "Demo User",
          role: "Accounts Administrator",
          loginAt: new Date().toISOString(),
        },
      };
    }

    try {
      const { data } = await apiClient.post(ENDPOINTS.AUTH.LOGIN, {
        username: cleanUsername,
        password,
      });

      const user = data?.user || data;
      return {
        token: data?.token || data?.accessToken || "",
        user: {
          username: user?.username || cleanUsername,
          displayName: user?.displayName || user?.name || cleanUsername,
          role: user?.role || "Portal User",
          loginAt: user?.loginAt || new Date().toISOString(),
        },
      };
    } catch (error) {
      throw new Error(
        getApiErrorMessage(error, "Unable to sign in. Please check credentials.")
      );
    }
  },

  async logout() {
    if (ENV.USE_MOCK_API) return;
    try {
      await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
    } catch {
      // Ignore network errors during client sign-out so local session always clears
    }
  },

  async getMe() {
    if (ENV.USE_MOCK_API) return null;
    const { data } = await apiClient.get(ENDPOINTS.AUTH.ME);
    return data?.user || data;
  },
};
