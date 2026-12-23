import { FileSpreadsheet } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { formatINR } from "../../data/portalData";

export default function DueReportPage() {
  const { students } = usePortal();

  const rows = students.map((stu) => {
    const netDue = Math.max(0, stu.totalFee - stu.paidFee - stu.scholarship - stu.concession);
    return {
      ...stu,
      netDue,
      dueState: netDue === 0 ? "Cleared" : "Pending",
    };
  });

  return (
    <ReportView
      title="Due Report"
      subtitle="Head-wise and student-wise fee demand vs collection due statement."
      icon={FileSpreadsheet}
      badge="Reports"
      csvFilename="due-report.csv"
      summaryCards={[
        { label: "Total Students", value: rows.length, hint: "Evaluated ledgers" },
        { label: "Total Billed", value: formatINR(rows.reduce((s, r) => s + r.totalFee, 0)), hint: "Gross session demand" },
        { label: "Total Net Due", value: formatINR(rows.reduce((s, r) => s + r.netDue, 0)), hint: "Unpaid receivables" },
      ]}
      filterKey="dueState"
      filterOptions={["Pending", "Cleared"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "name", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "program", label: "Program" },
        { key: "semester", label: "Sem" },
        { key: "dueState", label: "Status", render: (r) => <StatusBadge status={r.dueState} /> },
        { key: "totalFee", label: "Demand", align: "right", render: (r) => formatINR(r.totalFee) },
        { key: "paidFee", label: "Paid", align: "right", render: (r) => formatINR(r.paidFee) },
        { key: "netDue", label: "Net Due", align: "right", render: (r) => formatINR(r.netDue) },
      ]}
      rows={rows}
    />
  );
}
