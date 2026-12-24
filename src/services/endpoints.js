/**
 * Central API Endpoint Map.
 * Update paths here once when connecting to your real backend.
 */
export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
    RESET_PASSWORD: "/auth/reset-password",
  },

  INSTITUTIONS: {
    LIST: "/masters/institutions",
    CREATE: "/masters/institutions",
    UPDATE: (id) => `/masters/institutions/${id}`,
    DELETE: (id) => `/masters/institutions/${id}`,
    UPLOAD_LOGO: (id) => `/masters/institutions/${id}/logo`,
  },

  STUDENTS: {
    LIST: "/masters/students",
    DETAIL: (enrolmentNo) =>
      `/masters/students/${encodeURIComponent(enrolmentNo)}`,
    CREATE: "/masters/students",
    UPDATE: (id) => `/masters/students/${id}`,
    BULK_UPLOAD: "/masters/students/upload",
  },

  TRANSACTIONS: {
    OFFLINE_RECEIPT: "/transactions/offline-receipts",
    RECEIPTS_LIST: "/transactions/receipts",
    ACADEMIC_FEE_GEN: "/transactions/academic-fee-generation",
    TRANSPORT_FEE_GEN: "/transactions/transport-fee-generation",
    HOSTEL_FEE_GEN: "/transactions/hostel-fee-generation",
    SECURITY_REFUND: "/transactions/security-refund",
    PAYMENT_REFUND: "/transactions/payment-refund",
    CHEQUE_BOUNCE: "/transactions/cheque-bounce",
    ADVANCE_ADJUSTMENT: "/transactions/advance-adjustment",
  },

  REPORTS: {
    RECEIPT_DAY_BOOK: "/reports/receipt-day-book",
    STUDENT_LEDGER: (enrolmentNo) =>
      `/reports/student-ledger/${encodeURIComponent(enrolmentNo)}`,
    OUTSTANDING: "/reports/outstanding",
    CONCESSION: "/reports/concession",
    SCHOLARSHIP: "/reports/scholarship",
    PASS_OUT: "/reports/pass-out",
    LEFT_OUT: "/reports/left-out",
    PASS_OUT_OB: "/reports/pass-out-ob",
    LEFT_OUT_OB: "/reports/left-out-ob",
    DEPARTMENT_SUMMARY: "/reports/summary-department-wise",
    COURSE_SUMMARY: "/reports/summary-course-wise",
  },

  GENERIC_MODULE: (category, slug) => `/${category}/${slug}`,

  SETTINGS: {
    GET: "/settings",
    UPDATE: "/settings",
  },
};
