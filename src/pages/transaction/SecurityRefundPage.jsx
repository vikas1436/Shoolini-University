import { RotateCcw } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "SR-01", voucherNo: "SEC-RF-901", enrolmentNo: "GF/2022/0214", studentName: "Kabir Malhotra", noDuesDate: "2026-07-18", refundMode: "NEFT", amount: "INR 10,000", status: "Cleared" },
  { id: "SR-02", voucherNo: "SEC-RF-902", enrolmentNo: "GF/2021/0044", studentName: "Devansh Parmar", noDuesDate: "2026-08-05", refundMode: "Cheque", amount: "INR 10,000", status: "Cleared" },
  { id: "SR-03", voucherNo: "SEC-RF-903", enrolmentNo: "GF/2022/0176", studentName: "Siddharth Katoch", noDuesDate: "2026-12-10", refundMode: "Pending Hostel", amount: "INR 10,000", status: "Pending" },
];

export default function SecurityRefundPage() {
  return (
    <ErpModuleView
      title="Security Refund"
      category="Transaction"
      subtitle="Caution money & hostel security deposit refund processing after no-dues."
      icon={RotateCcw}
      actionLabel="Process Security Refund"
      csvFilename="security-refund.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "voucherNo", label: "Voucher No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.voucherNo}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "noDuesDate", label: "No-Dues Date" },
        { key: "refundMode", label: "Payout Mode" },
        { key: "amount", label: "Refund Amount", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "voucherNo", label: "Voucher No.", defaultValue: "SEC-RF-904" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2022/0109" },
        { key: "studentName", label: "Student Name", placeholder: "Niharika Joshi" },
        { key: "noDuesDate", label: "No-Dues Date", type: "date", defaultValue: "2026-12-23" },
        { key: "refundMode", label: "Payout Mode", type: "select", defaultValue: "NEFT", options: ["NEFT", "Cheque", "IMPS"] },
        { key: "amount", label: "Refund Amount", defaultValue: "INR 10,000" },
      ]}
    />
  );
}
