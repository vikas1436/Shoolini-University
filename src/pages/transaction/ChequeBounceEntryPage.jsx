import { AlertOctagon } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "CB-01", chequeNo: "CHQ-412098", bank: "HDFC Bank", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", amount: "INR 62,000", penalty: "INR 500", reason: "Signature Mismatch", status: "Overdue" },
  { id: "CB-02", chequeNo: "CHQ-118742", bank: "SBI Solan", enrolmentNo: "GF/2024/0512", studentName: "Mehak Kapoor", amount: "INR 28,000", penalty: "INR 500", reason: "Insufficient Funds", status: "Pending" },
];

export default function ChequeBounceEntryPage() {
  return (
    <ErpModuleView
      title="Cheque Bounce Entry"
      category="Transaction"
      subtitle="Log dishonored cheques, reverse original receipts & apply bounce penalty."
      icon={AlertOctagon}
      actionLabel="Record Cheque Bounce"
      csvFilename="cheque-bounce-entry.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "chequeNo", label: "Cheque No.", render: (r) => <span className="font-mono font-semibold text-rose-700">{r.chequeNo}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "bank", label: "Drawee Bank" },
        { key: "reason", label: "Return Memo Reason" },
        { key: "amount", label: "Cheque Amt", align: "right" },
        { key: "penalty", label: "Penalty", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "chequeNo", label: "Cheque No.", placeholder: "CHQ-559011" },
        { key: "bank", label: "Drawee Bank", defaultValue: "SBI Solan" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "reason", label: "Return Memo Reason", defaultValue: "Insufficient Funds" },
        { key: "amount", label: "Cheque Amount", defaultValue: "INR 25,000" },
        { key: "penalty", label: "Bounce Penalty", defaultValue: "INR 500" },
        { key: "status", label: "Status", type: "select", defaultValue: "Pending", options: ["Pending", "Overdue"] },
      ]}
    />
  );
}
