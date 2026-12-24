import { useCallback, useEffect, useState } from "react";
import { ENV, STORAGE_KEYS, UNAUTHORIZED_EVENT } from "../config/env";
import {
  CAMPUSES,
  INITIAL_RECEIPTS,
  INITIAL_STUDENTS,
} from "../data/portalData";
import { authService, portalService } from "../services";
import { PortalContext } from "./usePortal";

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.isAuthenticated) {
      return {
        isAuthenticated: true,
        username: parsed.username || "demo",
        displayName:
          !parsed.displayName || parsed.displayName === "Kundan Singh"
            ? "Demo User"
            : parsed.displayName,
        role: parsed.role || "Accounts Administrator",
        loginAt: parsed.loginAt || "",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function PortalProvider({ children }) {
  const [auth, setAuth] = useState(() => readStoredAuth());
  const [campus, setCampusState] = useState(
    () => localStorage.getItem(STORAGE_KEYS.CAMPUS) || CAMPUSES[0]
  );
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);

  const setCampus = useCallback((nextCampus) => {
    setCampusState(nextCampus);
    localStorage.setItem(STORAGE_KEYS.CAMPUS, nextCampus);
  }, []);

  const signIn = useCallback((payload, token = "") => {
    const session = {
      isAuthenticated: true,
      username: payload.username,
      displayName: payload.displayName || "Demo User",
      role: payload.role || "Accounts Administrator",
      loginAt: payload.loginAt || new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(session));
    if (token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    }
    setAuth(session);
  }, []);

  const signOut = useCallback(() => {
    authService.logout();
    localStorage.removeItem(STORAGE_KEYS.AUTH);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    setAuth(null);
  }, []);

  // Auto-logout whenever backend returns HTTP 401 in live mode
  useEffect(() => {
    const handleUnauthorized = () => {
      setAuth(null);
    };

    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    return () =>
      window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, []);

  // Hydrate students & receipts from real backend when VITE_USE_MOCK=false
  useEffect(() => {
    if (ENV.USE_MOCK_API || !auth?.isAuthenticated) return;

    let cancelled = false;
    (async () => {
      try {
        const [liveStudents, liveReceipts] = await Promise.all([
          portalService.listStudents(),
          portalService.listReceipts(),
        ]);

        if (!cancelled) {
          if (liveStudents.length) setStudents(liveStudents);
          if (liveReceipts.length) setReceipts(liveReceipts);
        }
      } catch {
        // Keep current state gracefully if backend endpoint is not wired yet
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [auth?.isAuthenticated, campus]);

  const addStudent = useCallback(async (newStudent) => {
    const saved = await portalService.createStudent(newStudent);
    setStudents((prev) => [saved, ...prev]);
    return saved;
  }, []);

  const recordOfflinePayment = useCallback(
    async (paymentInput) => {
      const amountNum = Number(paymentInput.amount) || 0;
      const newReceipt = {
        receiptNo: paymentInput.receiptNo,
        date: paymentInput.date,
        enrolmentNo: paymentInput.enrolmentNo,
        studentName: paymentInput.studentName,
        program: paymentInput.program,
        feeHead: paymentInput.feeHead,
        mode: paymentInput.mode,
        reference: paymentInput.reference,
        amount: amountNum,
        collectedBy: auth?.displayName || "Demo User",
        status: paymentInput.mode === "Cheque" ? "Pending Clearing" : "Cleared",
      };

      const saved = await portalService.createOfflineReceipt(newReceipt);

      setReceipts((prev) => [saved, ...prev]);
      setStudents((prev) =>
        prev.map((stu) =>
          stu.enrolmentNo === paymentInput.enrolmentNo
            ? { ...stu, paidFee: stu.paidFee + amountNum }
            : stu
        )
      );

      return saved;
    },
    [auth?.displayName]
  );

  return (
    <PortalContext.Provider
      value={{
        auth,
        campus,
        setCampus,
        students,
        receipts,
        signIn,
        signOut,
        addStudent,
        recordOfflinePayment,
        apiMode: ENV.USE_MOCK_API ? "mock" : "live",
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}
