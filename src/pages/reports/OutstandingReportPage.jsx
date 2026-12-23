import { useMemo } from "react";
import { AlertCircle } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { formatINR } from "../../data/portalData";

export default function OutstandingReportPage() {
  const { students } = usePortal();

  const dueRows = useMemo(
    () =>
      students
        .map((stu) => {
          const due = Math.max(
            0,
            stu.totalFee - stu.paidFee - stu.scholarship - stu.concession
          );
          return {
            ...stu,
            due,
            dueCategory: due > 40000 ? "Overdue" : "Pending",
          };
        })
        .filter((stu) => stu.due > 0),
    [students]
  );

  const totalDue = useMemo(
    () => dueRows.reduce((sum, item) => sum + item.due, 0),
    [dueRows]
  );

  return (
    <ReportView
      title="Outstanding Report"
      subtitle="Live pending fee receivables across active and irregular student accounts."
      icon={AlertCircle}
      badge="Reports"
      csvFilename="outstanding-report.csv"
      summaryCards={[
        { label: "Accounts With Dues", value: dueRows.length, hint: "Students with pending balance" },
        { label: "Total Outstanding", value: formatINR(totalDue), hint: "Net receivable amount" },
        { label: "High Priority (>40k)", value: dueRows.filter((r) => r.due > 40000).length, hint: "Requires immediate follow-up" },
        { label: "Highest Due", value: formatINR(dueRows.reduce((max, r) => Math.max(max, r.due), 0)), hint: "Single account peak balance" },
      ]}
      filterKey="dueCategory"
      filterOptions={["Overdue", "Pending"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "name", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "program", label: "Program" },
        { key: "semester", label: "Semester" },
        { key: "dueCategory", label: "Priority", render: (r) => <StatusBadge status={r.dueCategory} /> },
        { key: "totalFee", label: "Billed", align: "right", render: (r) => formatINR(r.totalFee) },
        { key: "paidFee", label: "Paid", align: "right", render: (r) => formatINR(r.paidFee) },
        { key: "due", label: "Balance Due", align: "right", render: (r) => <span className="text-orange-600">{formatINR(r.due)}</span> },
      ]}
      rows={dueRows}
    />
  );
}
