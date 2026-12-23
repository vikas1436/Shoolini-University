import { BadgePercent } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { CONCESSION_RECORDS, formatINR } from "../../data/portalData";

export default function ConcessionReportPage() {
  const totalWaiver = CONCESSION_RECORDS.reduce((sum, r) => sum + r.waiverAmount, 0);

  return (
    <ReportView
      title="Concession Report"
      subtitle="Audit trail of fee waivers, sibling concessions, and staff dependent discounts."
      icon={BadgePercent}
      badge="Reports"
      csvFilename="concession-report.csv"
      summaryCards={[
        { label: "Approved Waivers", value: CONCESSION_RECORDS.length, hint: "Active concession entries" },
        { label: "Total Concession", value: formatINR(totalWaiver), hint: "Adjusted in student accounts" },
        { label: "Applied Standard", value: CONCESSION_RECORDS.filter((r) => r.status === "Applied").length, hint: "Full-term approved waivers" },
        { label: "Pro-rata Adjusted", value: CONCESSION_RECORDS.filter((r) => r.status === "Pro-rata Adjusted").length, hint: "Exit adjusted waivers" },
      ]}
      filterKey="status"
      filterOptions={["Applied", "Pro-rata Adjusted"]}
      columns={[
        { key: "id", label: "Concession ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.id}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "category", label: "Category" },
        { key: "feeHead", label: "Fee Head" },
        { key: "approvedBy", label: "Approved By" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "waiverAmount", label: "Waiver Amount", align: "right", render: (r) => formatINR(r.waiverAmount) },
      ]}
      rows={CONCESSION_RECORDS}
    />
  );
}
