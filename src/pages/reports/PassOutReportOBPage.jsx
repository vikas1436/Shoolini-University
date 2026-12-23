import { Archive } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR, PASS_OUT_OB_RECORDS } from "../../data/portalData";

export default function PassOutReportOBPage() {
  const totalOB = PASS_OUT_OB_RECORDS.reduce((sum, r) => sum + r.openingBalance, 0);
  const totalClosing = PASS_OUT_OB_RECORDS.reduce((sum, r) => sum + r.closingBalance, 0);

  return (
    <ReportView
      title="Pass Out Report OB"
      subtitle="Opening Balance (OB) carry-forward and settlement reconciliation for graduated cohorts."
      icon={Archive}
      badge="Reports (OB)"
      csvFilename="pass-out-report-ob.csv"
      summaryCards={[
        { label: "OB Accounts", value: PASS_OUT_OB_RECORDS.length, hint: "Carried-forward pass-out ledgers" },
        { label: "Total Opening Bal.", value: formatINR(totalOB), hint: "Brought forward into 2026-27" },
        { label: "Adjusted / Paid", value: formatINR(totalOB - totalClosing), hint: "Cleared via deposits & NEFT" },
        { label: "Closing Balance", value: formatINR(totalClosing), hint: "Remaining pass-out OB" },
      ]}
      filterKey="status"
      filterOptions={["Reconciled", "OB Pending"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "batch", label: "Batch" },
        { key: "auditNote", label: "Audit Note" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "openingBalance", label: "Opening Bal.", align: "right", render: (r) => formatINR(r.openingBalance) },
        { key: "adjustment", label: "Adjustment", align: "right", render: (r) => <span className="text-emerald-700">{formatINR(r.adjustment)}</span> },
        { key: "closingBalance", label: "Closing Bal.", align: "right", render: (r) => formatINR(r.closingBalance) },
      ]}
      rows={PASS_OUT_OB_RECORDS}
    />
  );
}
