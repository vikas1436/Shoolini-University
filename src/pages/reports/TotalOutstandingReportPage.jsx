import { BarChart2 } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { formatINR } from "../../data/portalData";

export default function TotalOutstandingReportPage() {
  const { students } = usePortal();

  const rows = students.map((s) => {
    const due = Math.max(0, s.totalFee - s.paidFee - s.scholarship - s.concession);
    return { ...s, due, statusLabel: due > 0 ? "Pending" : "Cleared" };
  });

  const totalBilled = rows.reduce((acc, r) => acc + r.totalFee, 0);
  const totalDue = rows.reduce((acc, r) => acc + r.due, 0);

  return (
    <ReportView
      title="Total Outstanding Report"
      subtitle="Consolidated receivable snapshot across tuition, hostel, transport & waivers."
      icon={BarChart2}
      badge="Reports"
      csvFilename="total-outstanding-report.csv"
      summaryCards={[
        { label: "Gross Billed", value: formatINR(totalBilled), hint: "Current academic session" },
        { label: "Collected", value: formatINR(rows.reduce((a, r) => a + r.paidFee, 0)), hint: "Verified receipts" },
        { label: "Total Waivers", value: formatINR(rows.reduce((a, r) => a + r.scholarship + r.concession, 0)), hint: "Scholarships + concessions" },
        { label: "Net Outstanding", value: formatINR(totalDue), hint: "Recoverable balance" },
      ]}
      filterKey="statusLabel"
      filterOptions={["Pending", "Cleared"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "name", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "program", label: "Program" },
        { key: "totalFee", label: "Gross Fee", align: "right", render: (r) => formatINR(r.totalFee) },
        { key: "paidFee", label: "Paid", align: "right", render: (r) => formatINR(r.paidFee) },
        { key: "due", label: "Outstanding", align: "right", render: (r) => formatINR(r.due) },
        { key: "statusLabel", label: "Status", render: (r) => <StatusBadge status={r.statusLabel} /> },
      ]}
      rows={rows}
    />
  );
}
