import { ENV } from "../config/env";
import { INITIAL_RECEIPTS, INITIAL_STUDENTS } from "../data/portalData";
import { apiClient } from "./apiClient";
import { ENDPOINTS } from "./endpoints";

/**
 * Core portal API services.
 * Automatically returns mock data when `VITE_USE_MOCK=true`,
 * and sends real Axios HTTP requests when `VITE_USE_MOCK=false`.
 */
export const portalService = {
  async listStudents() {
    if (ENV.USE_MOCK_API) return INITIAL_STUDENTS;
    const { data } = await apiClient.get(ENDPOINTS.STUDENTS.LIST);
    return Array.isArray(data) ? data : data?.data || [];
  },

  async createStudent(payload) {
    if (ENV.USE_MOCK_API) return payload;
    const { data } = await apiClient.post(ENDPOINTS.STUDENTS.CREATE, payload);
    return data?.data || data;
  },

  async listReceipts() {
    if (ENV.USE_MOCK_API) return INITIAL_RECEIPTS;
    const { data } = await apiClient.get(ENDPOINTS.TRANSACTIONS.RECEIPTS_LIST);
    return Array.isArray(data) ? data : data?.data || [];
  },

  async createOfflineReceipt(payload) {
    if (ENV.USE_MOCK_API) return payload;
    const { data } = await apiClient.post(
      ENDPOINTS.TRANSACTIONS.OFFLINE_RECEIPT,
      payload
    );
    return data?.data || data;
  },
};

export const institutionService = {
  async list(fallbackRows = []) {
    if (ENV.USE_MOCK_API) return fallbackRows;
    const { data } = await apiClient.get(ENDPOINTS.INSTITUTIONS.LIST);
    return Array.isArray(data) ? data : data?.data || [];
  },

  async create(payload) {
    if (ENV.USE_MOCK_API) return payload;
    const { data } = await apiClient.post(ENDPOINTS.INSTITUTIONS.CREATE, payload);
    return data?.data || data;
  },

  async update(id, payload) {
    if (ENV.USE_MOCK_API) return { ...payload, id };
    const { data } = await apiClient.put(
      ENDPOINTS.INSTITUTIONS.UPDATE(id),
      payload
    );
    return data?.data || data;
  },

  async remove(id) {
    if (ENV.USE_MOCK_API) return { deleted: true, id };
    const { data } = await apiClient.delete(ENDPOINTS.INSTITUTIONS.DELETE(id));
    return data;
  },

  async uploadLogo(id, file) {
    if (ENV.USE_MOCK_API) return { fileName: file?.name || "" };
    const formData = new FormData();
    formData.append("logo", file);
    const { data } = await apiClient.post(
      ENDPOINTS.INSTITUTIONS.UPLOAD_LOGO(id),
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return data?.data || data;
  },
};

/**
 * Reusable CRUD factory for any Master / Transaction / Setup / Transport / Report module.
 * Example: const quotaApi = createModuleService("master", "quota-master");
 */
export function createModuleService(category, slug) {
  const endpoint = ENDPOINTS.GENERIC_MODULE(category, slug);

  return {
    async list(params = {}, fallbackRows = []) {
      if (ENV.USE_MOCK_API) return fallbackRows;
      const { data } = await apiClient.get(endpoint, { params });
      return Array.isArray(data) ? data : data?.data || [];
    },

    async create(payload) {
      if (ENV.USE_MOCK_API) return payload;
      const { data } = await apiClient.post(endpoint, payload);
      return data?.data || data;
    },

    async update(id, payload) {
      if (ENV.USE_MOCK_API) return { ...payload, id };
      const { data } = await apiClient.put(`${endpoint}/${id}`, payload);
      return data?.data || data;
    },

    async remove(id) {
      if (ENV.USE_MOCK_API) return { deleted: true, id };
      const { data } = await apiClient.delete(`${endpoint}/${id}`);
      return data;
    },
  };
}
