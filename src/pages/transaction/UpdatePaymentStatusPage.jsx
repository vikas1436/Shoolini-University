import { RefreshCw } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "UPS-01", pgOrderId: "ORD-882104", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", gateway: "HDFC PG", bankStatus: "Settled", erpStatus: "Reconciled", status: "Cleared" },
  { id: "UPS-02", pgOrderId: "ORD-882119", enrolmentNo: "GF/2025/0089", studentName: "Ananya Chauhan", gateway: "Razorpay", bankStatus: "Captured", erpStatus: "Synced", status: "Cleared" },
  { id: "UPS-03", pgOrderId: "ORD-882144", enrolmentNo: "GF/2024/0310", studentName: "Sneha Rana", gateway: "PayU", bankStatus: "Awaiting Webhook", erpStatus: "Pending", status: "Pending" },
];

export default function UpdatePaymentStatusPage() {
  return (
    <ErpModuleView
      title="Update Payment Status"
      category="Transaction"
      subtitle="Reconcile pending online gateway transactions with bank settlement status."
      icon={RefreshCw}
      actionLabel="Sync Gateway Txn"
      csvFilename="update-payment-status.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "pgOrderId", label: "Gateway Order ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.pgOrderId}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "gateway", label: "Gateway" },
        { key: "bankStatus", label: "Bank Status" },
        { key: "status", label: "ERP Status" },
      ]}
      formFields={[
        { key: "pgOrderId", label: "Gateway Order ID", placeholder: "ORD-882150" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "gateway", label: "Gateway", type: "select", defaultValue: "Razorpay", options: ["Razorpay", "HDFC PG", "PayU"] },
        { key: "bankStatus", label: "Bank Status", defaultValue: "Captured" },
        { key: "status", label: "ERP Status", type: "select", defaultValue: "Cleared", options: ["Cleared", "Pending"] },
      ]}
    />
  );
}
