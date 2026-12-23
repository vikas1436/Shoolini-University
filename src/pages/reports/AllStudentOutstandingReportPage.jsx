import { Users } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { formatINR } from "../../data/portalData";

export default function AllStudentOutstandingReportPage() {
  const { students } = usePortal();

  const rows = students.map((s) => {
    const due = Math.max(0, s.totalFee - s.paidFee - s.scholarship - s.concession);
    return { ...s, due };
  });

  return (
    <ReportView
      title="All Student Outstanding Report"
      subtitle="Comprehensive cross-campus ledger balance register covering every student status."
      icon={Users}
      badge="Reports"
      csvFilename="all-student-outstanding-report.csv"
      summaryCards={[
        { label: "Total Students", value: rows.length, hint: "Active, Pass Out & Left Out" },
        { label: "Accounts With Dues", value: rows.filter((r) => r.due > 0).length, hint: "Non-zero balances" },
        { label: "Aggregate Balance", value: formatINR(rows.reduce((a, r) => a + r.due, 0)), hint: "Combined outstanding" },
      ]}
      filterKey="status"
      filterOptions={["Active", "Pass Out", "Left Out"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "name", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "campus", label: "Campus" },
        { key: "program", label: "Program" },
        { key: "status", label: "Cohort", render: (r) => <StatusBadge status={r.status} /> },
        { key: "paidFee", label: "Paid", align: "right", render: (r) => formatINR(r.paidFee) },
        { key: "due", label: "Outstanding", align: "right", render: (r) => formatINR(r.due) },
      ]}
      rows={rows}
    />
  );
}
