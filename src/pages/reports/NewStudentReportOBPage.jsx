import { UserPlus } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "NSOB-01", enrolmentNo: "GF/2026/0011", studentName: "Devika Rana", program: "B.Tech CSE", openingOB: 0, billed: 145000, paid: 75000, closingBal: 70000, status: "Pending" },
  { id: "NSOB-02", enrolmentNo: "GF/2026/0019", studentName: "Yashvardhan Thakur", program: "B.Pharm", openingOB: 5000, billed: 136000, paid: 141000, closingBal: 0, status: "Cleared" },
];

export default function NewStudentReportOBPage() {
  return (
    <ReportView
      title="New Student Report OB"
      subtitle="New admission cohort statement reconciling admission advance OB & current billing."
      icon={UserPlus}
      badge="Reports (OB)"
      csvFilename="new-student-report-ob.csv"
      summaryCards={[
        { label: "New Cohort Accounts", value: ROWS.length, hint: "With advance/registration OB" },
        { label: "Total Closing Balance", value: formatINR(ROWS.reduce((s, r) => s + r.closingBal, 0)), hint: "Balance after OB adjustment" },
      ]}
      filterKey="status"
      filterOptions={["Cleared", "Pending"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "program", label: "Program" },
        { key: "openingOB", label: "Registration OB", align: "right", render: (r) => formatINR(r.openingOB) },
        { key: "billed", label: "Billed", align: "right", render: (r) => formatINR(r.billed) },
        { key: "paid", label: "Paid", align: "right", render: (r) => formatINR(r.paid) },
        { key: "closingBal", label: "Closing Bal.", align: "right", render: (r) => formatINR(r.closingBal) },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={ROWS}
    />
  );
}
