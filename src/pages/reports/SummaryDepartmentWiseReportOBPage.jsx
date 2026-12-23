import { Building2 } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "DOBR-01", department: "School of Engineering & Technology", openingOB: 1450000, currentBilled: 60900000, collectedInclOB: 55100000, closingInclOB: 7250000, status: "Active" },
  { id: "DOBR-02", department: "Faculty of Biotechnology", openingOB: 420000, currentBilled: 33920000, collectedInclOB: 32050000, closingInclOB: 2290000, status: "Active" },
  { id: "DOBR-03", department: "School of Business Management", openingOB: 860000, currentBilled: 34580000, collectedInclOB: 30320000, closingInclOB: 5120000, status: "Active" },
];

export default function SummaryDepartmentWiseReportOBPage() {
  return (
    <ReportView
      title="Summary Department Wise Report (OB)"
      subtitle="Department-wise financial summary incorporating brought-forward Opening Balances (OB)."
      icon={Building2}
      badge="Reports (OB)"
      csvFilename="summary-department-wise-ob.csv"
      summaryCards={[
        { label: "Total Opening OB", value: formatINR(ROWS.reduce((s, r) => s + r.openingOB, 0)), hint: "Prior session balance" },
        { label: "Current Billed", value: formatINR(ROWS.reduce((s, r) => s + r.currentBilled, 0)), hint: "2026-27 billing" },
        { label: "Closing Bal. (With OB)", value: formatINR(ROWS.reduce((s, r) => s + r.closingInclOB, 0)), hint: "Cumulative department due" },
      ]}
      columns={[
        { key: "department", label: "Department / School", render: (r) => <span className="font-semibold text-slate-900">{r.department}</span> },
        { key: "openingOB", label: "Opening OB", align: "right", render: (r) => formatINR(r.openingOB) },
        { key: "currentBilled", label: "Current Billed", align: "right", render: (r) => formatINR(r.currentBilled) },
        { key: "collectedInclOB", label: "Collected", align: "right", render: (r) => formatINR(r.collectedInclOB) },
        { key: "closingInclOB", label: "Closing (With OB)", align: "right", render: (r) => formatINR(r.closingInclOB) },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={ROWS}
    />
  );
}
