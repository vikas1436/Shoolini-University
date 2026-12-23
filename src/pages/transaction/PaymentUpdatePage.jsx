import { FileEdit } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "PU-01", receiptNo: "ELP-2026-4810", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", fieldChanged: "Instrument Ref Updated", newValue: "CHQ-412098 (HDFC)", updatedBy: "Kundan Singh", status: "Completed" },
  { id: "PU-02", receiptNo: "ELP-2026-4809", enrolmentNo: "GF/2025/0089", studentName: "Ananya Chauhan", fieldChanged: "Fee Head Re-tagged", newValue: "Exam & Lab Fee", updatedBy: "Accounts Desk", status: "Completed" },
];

export default function PaymentUpdatePage() {
  return (
    <ErpModuleView
      title="Payment Update"
      category="Transaction"
      subtitle="Correct receipt date, payment instrument reference, or fee-head allocation."
      icon={FileEdit}
      actionLabel="Update Receipt Entry"
      csvFilename="payment-update.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "receiptNo", label: "Receipt No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.receiptNo}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "fieldChanged", label: "Modification" },
        { key: "newValue", label: "Updated Value" },
        { key: "updatedBy", label: "Modified By" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "receiptNo", label: "Receipt No.", placeholder: "ELP-2026-4812" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "fieldChanged", label: "Field Modified", defaultValue: "Instrument Ref Updated" },
        { key: "newValue", label: "New Value", placeholder: "Updated reference or date" },
        { key: "updatedBy", label: "Modified By", defaultValue: "Kundan Singh" },
      ]}
    />
  );
}
