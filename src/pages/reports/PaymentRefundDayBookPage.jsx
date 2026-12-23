import { RotateCcw } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "PRDB-01", voucherNo: "PAY-RF-301", date: "2026-12-21", enrolmentNo: "GF/2025/0231", studentName: "Arjun Gill", mode: "NEFT", head: "Admission Refund", amount: 48000, status: "Cleared" },
  { id: "PRDB-02", voucherNo: "PAY-RF-302", date: "2026-12-22", enrolmentNo: "GF/2024/0042", studentName: "Priya Thakur", mode: "Gateway Reversal", head: "Duplicate Fee", amount: 12500, status: "Cleared" },
  { id: "PRDB-03", voucherNo: "SEC-RF-901", date: "2026-12-23", enrolmentNo: "GF/2022/0214", studentName: "Kabir Malhotra", mode: "NEFT", head: "Security Deposit", amount: 10000, status: "Cleared" },
];

export default function PaymentRefundDayBookPage() {
  return (
    <ReportView
      title="Payment Refund Day Book"
      subtitle="Daily register of all security deposits & fee refunds disbursed."
      icon={RotateCcw}
      badge="Reports"
      csvFilename="payment-refund-day-book.csv"
      summaryCards={[
        { label: "Refund Vouchers", value: ROWS.length, hint: "Processed payouts" },
        { label: "Total Disbursed", value: formatINR(ROWS.reduce((s, r) => s + r.amount, 0)), hint: "Verified bank payouts" },
        { label: "NEFT Payouts", value: ROWS.filter((r) => r.mode === "NEFT").length, hint: "Direct account transfers" },
      ]}
      filterKey="mode"
      filterOptions={["NEFT", "Gateway Reversal"]}
      columns={[
        { key: "voucherNo", label: "Voucher No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.voucherNo}</span> },
        { key: "date", label: "Date" },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "head", label: "Refund Head" },
        { key: "mode", label: "Mode" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "amount", label: "Amount", align: "right", render: (r) => formatINR(r.amount) },
      ]}
      rows={ROWS}
    />
  );
}
