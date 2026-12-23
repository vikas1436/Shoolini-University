import { UserPlus } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "NS-01", enrolmentNo: "GF/2026/0011", studentName: "Devika Rana", program: "B.Tech CSE (AI & ML)", admissionDate: "2026-08-02", quota: "General Merit", paid: 75000, status: "Cleared" },
  { id: "NS-02", enrolmentNo: "GF/2026/0019", studentName: "Yashvardhan Thakur", program: "B.Pharm", admissionDate: "2026-08-05", quota: "HP Domicile", paid: 68000, status: "Cleared" },
  { id: "NS-03", enrolmentNo: "GF/2026/0034", studentName: "Simran Kaur", program: "MBA Finance", admissionDate: "2026-08-11", quota: "General Merit", paid: 52000, status: "Pending" },
];

export default function NewStudentReportPage() {
  return (
    <ReportView
      title="New Student Report"
      subtitle="Fresh batch admission intake report with quota & initial registration fee status."
      icon={UserPlus}
      badge="Reports"
      csvFilename="new-student-report.csv"
      summaryCards={[
        { label: "New Admissions", value: ROWS.length, hint: "Session 2026-27 intake" },
        { label: "Fee Verified", value: ROWS.filter((r) => r.status === "Cleared").length, hint: "Registration cleared" },
        { label: "Total Initial Paid", value: formatINR(ROWS.reduce((s, r) => s + r.paid, 0)), hint: "First installment receipts" },
      ]}
      filterKey="status"
      filterOptions={["Cleared", "Pending"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "program", label: "Program" },
        { key: "admissionDate", label: "Admission Date" },
        { key: "quota", label: "Quota" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "paid", label: "Initial Paid", align: "right", render: (r) => formatINR(r.paid) },
      ]}
      rows={ROWS}
    />
  );
}
