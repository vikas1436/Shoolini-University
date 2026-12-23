import { Scale } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "OB-01", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", session: "2026-27", head: "Tuition Arrear OB", openingDr: "INR 18,000", openingCr: "INR 0", status: "Active" },
  { id: "OB-02", enrolmentNo: "GF/2024/0042", studentName: "Priya Thakur", session: "2026-27", head: "Excess Advance OB", openingDr: "INR 0", openingCr: "INR 5,000", status: "Active" },
  { id: "OB-03", enrolmentNo: "GF/2022/0176", studentName: "Siddharth Katoch", session: "2026-27", head: "Hostel Mess OB", openingDr: "INR 12,000", openingCr: "INR 0", status: "Active" },
];

export default function OpeningBalancePage() {
  return (
    <ErpModuleView
      title="Opening Balance"
      category="Transaction"
      subtitle="Session carry-forward debit/credit opening balances for student ledgers."
      icon={Scale}
      actionLabel="Post Opening Balance"
      csvFilename="opening-balance.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "session", label: "Session" },
        { key: "head", label: "OB Head" },
        { key: "openingDr", label: "Opening Dr", align: "right" },
        { key: "openingCr", label: "Opening Cr", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Aarav Sharma" },
        { key: "session", label: "Session", defaultValue: "2026-27" },
        { key: "head", label: "OB Head", defaultValue: "Tuition Arrear OB" },
        { key: "openingDr", label: "Opening Debit", defaultValue: "INR 0" },
        { key: "openingCr", label: "Opening Credit", defaultValue: "INR 0" },
      ]}
    />
  );
}
