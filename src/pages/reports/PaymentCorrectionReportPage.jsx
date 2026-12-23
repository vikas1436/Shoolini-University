import { FileCheck } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "PCR-01", receiptNo: "ELP-2026-4810", date: "2026-12-22", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", changeType: "Cheque Ref Updated", amount: 62000, updatedBy: "Kundan Singh", status: "Cleared" },
  { id: "PCR-02", receiptNo: "ELP-2026-4809", date: "2026-12-22", enrolmentNo: "GF/2025/0089", studentName: "Ananya Chauhan", changeType: "Fee Head Split", amount: 16000, updatedBy: "Accounts Desk", status: "Cleared" },
];

export default function PaymentCorrectionReportPage() {
  return (
    <ReportView
      title="Payment Correction Report"
      subtitle="Log of all post-entry receipt modifications, payment mode corrections & splits."
      icon={FileCheck}
      badge="Reports"
      csvFilename="payment-correction-report.csv"
      summaryCards={[
        { label: "Corrected Receipts", value: ROWS.length, hint: "Verified modifications" },
        { label: "Total Receipt Value", value: formatINR(ROWS.reduce((s, r) => s + r.amount, 0)), hint: "Audited transactions" },
      ]}
      columns={[
        { key: "receiptNo", label: "Receipt No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.receiptNo}</span> },
        { key: "date", label: "Date" },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "changeType", label: "Correction Type" },
        { key: "updatedBy", label: "Updated By" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "amount", label: "Amount", align: "right", render: (r) => formatINR(r.amount) },
      ]}
      rows={ROWS}
    />
  );
}
