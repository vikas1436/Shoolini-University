import { FileEdit } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "FDC-01", reqId: "DUE-UPD-701", date: "2026-12-20", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", head: "Tuition Fee", oldAmt: 182000, newAmt: 172000, modifiedBy: "Kundan Singh", status: "Approved" },
  { id: "FDC-02", reqId: "DUE-UPD-702", date: "2026-12-21", enrolmentNo: "GF/2024/0310", studentName: "Sneha Rana", head: "Annual Fee", oldAmt: 92000, newAmt: 84000, modifiedBy: "Accounts Desk", status: "Approved" },
];

export default function FeeDueCorrectionReportPage() {
  return (
    <ReportView
      title="Fee Due Correction Report"
      subtitle="Audit trail of fee demand modifications, head reversals & due rectifications."
      icon={FileEdit}
      badge="Reports"
      csvFilename="fee-due-correction-report.csv"
      summaryCards={[
        { label: "Total Corrections", value: ROWS.length, hint: "Audited changes" },
        { label: "Net Reduction", value: formatINR(ROWS.reduce((s, r) => s + (r.oldAmt - r.newAmt), 0)), hint: "Adjusted from demands" },
      ]}
      columns={[
        { key: "reqId", label: "Correction ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.reqId}</span> },
        { key: "date", label: "Date" },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "head", label: "Fee Head" },
        { key: "oldAmt", label: "Old Due", align: "right", render: (r) => formatINR(r.oldAmt) },
        { key: "newAmt", label: "Revised Due", align: "right", render: (r) => formatINR(r.newAmt) },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={ROWS}
    />
  );
}
