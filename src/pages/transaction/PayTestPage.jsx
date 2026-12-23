import { FlaskConical } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "PT-01", txnId: "TEST-PG-9901", gateway: "Razorpay Sandbox", enrolmentNo: "GF/2024/0001", amount: "INR 1.00", responseCode: "200 OK", status: "Completed" },
  { id: "PT-02", txnId: "TEST-PG-9902", gateway: "PayU Test Env", enrolmentNo: "GF/2024/0042", amount: "INR 10.00", responseCode: "E000 Success", status: "Completed" },
  { id: "PT-03", txnId: "TEST-PG-9903", gateway: "HDFC SmartGateway", enrolmentNo: "GF/2025/0089", amount: "INR 5.00", responseCode: "Timeout Retry", status: "Pending" },
];

export default function PayTestPage() {
  return (
    <ErpModuleView
      title="Pay Test"
      category="Transaction"
      subtitle="Sandbox payment gateway diagnostics & callback webhook verification logs."
      icon={FlaskConical}
      actionLabel="Run Gateway Test"
      csvFilename="pay-test-logs.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "txnId", label: "Test Txn ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.txnId}</span> },
        { key: "gateway", label: "Payment Gateway", render: (r) => <span className="font-semibold text-slate-900">{r.gateway}</span> },
        { key: "enrolmentNo", label: "Test Enrolment", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "responseCode", label: "Callback Response" },
        { key: "amount", label: "Test Amt", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "txnId", label: "Test Txn ID", defaultValue: "TEST-PG-9904" },
        { key: "gateway", label: "Payment Gateway", type: "select", defaultValue: "Razorpay Sandbox", options: ["Razorpay Sandbox", "PayU Test Env", "HDFC SmartGateway"] },
        { key: "enrolmentNo", label: "Test Enrolment", defaultValue: "GF/2024/0001" },
        { key: "responseCode", label: "Expected Response", defaultValue: "200 OK" },
        { key: "amount", label: "Test Amount", defaultValue: "INR 1.00" },
      ]}
    />
  );
}
