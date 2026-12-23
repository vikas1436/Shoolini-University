import { KeyRound } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "PSC-01", userId: "kundan.singh", fullName: "Kundan Singh", role: "Accounts Administrator", lastReset: "2026-12-01", accountState: "Unlocked", status: "Active" },
  { id: "PSC-02", userId: "GF/2024/0001", fullName: "Aarav Sharma", role: "Student Portal", lastReset: "2026-08-19", accountState: "Unlocked", status: "Active" },
  { id: "PSC-03", userId: "GF/2024/0512", fullName: "Mehak Kapoor", role: "Student Portal", lastReset: "2026-08-18", accountState: "Left Out Locked", status: "Pending" },
];

export default function PasswordStatusChangePage() {
  return (
    <ErpModuleView
      title="Password/Status Change"
      category="Setup"
      subtitle="Reset portal credentials and toggle active/locked user access states."
      icon={KeyRound}
      actionLabel="Update Account Access"
      csvFilename="password-status-change.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "userId", label: "User ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.userId}</span> },
        { key: "fullName", label: "Name", render: (r) => <span className="font-semibold text-slate-900">{r.fullName}</span> },
        { key: "role", label: "Role" },
        { key: "lastReset", label: "Last Updated" },
        { key: "accountState", label: "Access State" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "userId", label: "User / Enrolment ID", placeholder: "GF/2024/0001" },
        { key: "fullName", label: "Full Name", placeholder: "Student or Staff Name" },
        { key: "role", label: "Role", type: "select", defaultValue: "Student Portal", options: ["Student Portal", "Counter Cashier", "Accounts Administrator"] },
        { key: "lastReset", label: "Reset Date", type: "date", defaultValue: "2026-12-23" },
        { key: "accountState", label: "Access State", type: "select", defaultValue: "Unlocked", options: ["Unlocked", "Password Reset Sent", "Locked"] },
      ]}
    />
  );
}
