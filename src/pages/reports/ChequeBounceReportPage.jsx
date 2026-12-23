import { AlertOctagon } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "CBR-01", chequeNo: "CHQ-412098", bounceDate: "2026-12-22", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", bank: "HDFC Bank", reason: "Signature Mismatch", amount: 62000, penalty: 500, status: "Overdue" },
  { id: "CBR-02", chequeNo: "CHQ-118742", bounceDate: "2026-12-18", enrolmentNo: "GF/2024/0512", studentName: "Mehak Kapoor", bank: "SBI Solan", reason: "Insufficient Funds", amount: 28000, penalty: 500, status: "Pending" },
];

export default function ChequeBounceReportPage() {
  return (
    <ReportView
      title="Cheque Bounce Report"
      subtitle="Summary of returned cheques, bank memo reasons & recovery status."
      icon={AlertOctagon}
      badge="Reports"
      csvFilename="cheque-bounce-report.csv"
      summaryCards={[
        { label: "Bounced Cheques", value: ROWS.length, hint: "Logged dishonored instruments" },
        { label: "Reversed Amount", value: formatINR(ROWS.reduce((s, r) => s + r.amount, 0)), hint: "Restored to student dues" },
        { label: "Penalty Billed", value: formatINR(ROWS.reduce((s, r) => s + r.penalty, 0)), hint: "Bounce charges applied" },
      ]}
      filterKey="status"
      filterOptions={["Overdue", "Pending"]}
      columns={[
        { key: "chequeNo", label: "Cheque No.", render: (r) => <span className="font-mono font-semibold text-rose-700">{r.chequeNo}</span> },
        { key: "bounceDate", label: "Return Date" },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "bank", label: "Bank" },
        { key: "reason", label: "Memo Reason" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "amount", label: "Cheque Amt", align: "right", render: (r) => formatINR(r.amount) },
      ]}
      rows={ROWS}
    />
  );
}
