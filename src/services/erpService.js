import apiClient, { USE_MOCK_API } from "./apiClient";
import { ENDPOINTS } from "./endpoints";
import { INITIAL_RECEIPTS, INITIAL_STUDENTS } from "../data/portalData";

/**
 * Auth service — switches seamlessly between mock demo mode and live REST API
 * based on VITE_USE_MOCK_API in .env.
 */
export const authService = {
  async login({ username, password }) {
    if (USE_MOCK_API) {
      return {
        token: "demo-jwt-token",
        user: {
          username,
          displayName: username === "demo" ? "Demo User" : username,
          role: "Accounts Administrator",
        },
      };
    }

    const { data } = await apiClient.post(ENDPOINTS.AUTH.LOGIN, {
      username,
      password,
    });
    return data;
  },

  async logout() {
    if (USE_MOCK_API) return;
    await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
  },

  async getCurrentUser() {
    if (USE_MOCK_API) return null;
    const { data } = await apiClient.get(ENDPOINTS.AUTH.ME);
    return data;
  },
};

/**
 * Generic CRUD helper usable by all Master, Transaction, Hostel, Setup,
 * and Transport module pages when backend APIs go live.
 */
export function createResourceService(endpointPath) {
  return {
    async list(params = {}) {
      const { data } = await apiClient.get(endpointPath, { params });
      return data;
    },
    async getById(id) {
      const { data } = await apiClient.get(`${endpointPath}/${id}`);
      return data;
    },
    async create(payload) {
      const { data } = await apiClient.post(endpointPath, payload);
      return data;
    },
    async update(id, payload) {
      const { data } = await apiClient.put(`${endpointPath}/${id}`, payload);
      return data;
    },
    async remove(id) {
      const { data } = await apiClient.delete(`${endpointPath}/${id}`);
      return data;
    },
  };
}

export const institutionService = createResourceService(
  ENDPOINTS.MASTER.INSTITUTION
);

export const studentService = {
  ...createResourceService(ENDPOINTS.MASTER.STUDENT),
  async listInitial() {
    if (USE_MOCK_API) return INITIAL_STUDENTS;
    const { data } = await apiClient.get(ENDPOINTS.MASTER.STUDENT);
    return data;
  },
};

export const receiptService = {
  ...createResourceService(ENDPOINTS.TRANSACTION.OFFLINE_RECEIPT),
  async listInitial() {
    if (USE_MOCK_API) return INITIAL_RECEIPTS;
    const { data } = await apiClient.get(ENDPOINTS.REPORTS.RECEIPT_DAY_BOOK);
    return data;
  },
};
