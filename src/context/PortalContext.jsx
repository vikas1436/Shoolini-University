import { useState } from "react";
import {
  CAMPUSES,
  INITIAL_RECEIPTS,
  INITIAL_STUDENTS,
} from "../data/portalData";
import { PortalContext } from "./usePortal";

const AUTH_STORAGE_KEY = "elogisol_auth";

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.isAuthenticated) {
      return {
        isAuthenticated: true,
        username: parsed.username || "demo",
        displayName: parsed.displayName || "Kundan Singh",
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
  const [campus, setCampus] = useState(CAMPUSES[0]);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);

  const signIn = (payload) => {
    const session = {
      isAuthenticated: true,
      username: payload.username,
      displayName: payload.displayName || "Kundan Singh",
      role: payload.role || "Accounts Administrator",
      loginAt: payload.loginAt,
    };

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    setAuth(session);
  };

  const signOut = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuth(null);
  };

  const addStudent = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  const recordOfflinePayment = (paymentInput) => {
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
      collectedBy: auth?.displayName || "Kundan Singh",
      status: paymentInput.mode === "Cheque" ? "Pending Clearing" : "Cleared",
    };

    setReceipts((prev) => [newReceipt, ...prev]);
    setStudents((prev) =>
      prev.map((stu) =>
        stu.enrolmentNo === paymentInput.enrolmentNo
          ? { ...stu, paidFee: stu.paidFee + amountNum }
          : stu
      )
    );

    return newReceipt;
  };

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
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}
