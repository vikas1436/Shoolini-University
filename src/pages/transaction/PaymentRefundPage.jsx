import { ArrowDownLeft } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "PRF-01", voucherNo: "PAY-RF-301", enrolmentNo: "GF/2025/0231", studentName: "Arjun Gill", reason: "Admission Cancellation", mode: "NEFT", amount: "INR 48,000", status: "Cleared" },
  { id: "PRF-02", voucherNo: "PAY-RF-302", enrolmentNo: "GF/2024/0042", studentName: "Priya Thakur", reason: "Duplicate Online Txn", mode: "Gateway Reversal", amount: "INR 12,500", status: "Cleared" },
  { id: "PRF-03", voucherNo: "PAY-RF-303", enrolmentNo: "GF/2024/0601", studentName: "Tanvi Mehta", reason: "Hostel Withdrawal", mode: "NEFT", amount: "INR 22,000", status: "Pending" },
];

export default function PaymentRefundPage() {
  return (
    <ErpModuleView
      title="Payment Refund"
      category="Transaction"
      subtitle="Process excess fee & duplicate payment refunds back to student bank accounts."
      icon={ArrowDownLeft}
      actionLabel="Initiate Refund"
      csvFilename="payment-refund.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "voucherNo", label: "Refund ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.voucherNo}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "reason", label: "Refund Reason" },
        { key: "mode", label: "Mode" },
        { key: "amount", label: "Amount", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "voucherNo", label: "Refund ID", defaultValue: "PAY-RF-304" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "reason", label: "Reason", defaultValue: "Excess Payment Refund" },
        { key: "mode", label: "Payout Mode", type: "select", defaultValue: "NEFT", options: ["NEFT", "Gateway Reversal", "Cheque"] },
        { key: "amount", label: "Refund Amount", defaultValue: "INR 10,000" },
      ]}
    />
  );
}
