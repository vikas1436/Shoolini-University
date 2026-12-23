import { UploadCloud } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "TSU-01", batchId: "TXN-STU-UP-14", fileName: "FeePlan_Assignment_Sem4.xlsx", recordsProcessed: 165, syncedToLedger: 165, uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "TSU-02", batchId: "TXN-STU-UP-13", fileName: "Hostel_Transport_Flags.xlsx", recordsProcessed: 92, syncedToLedger: 92, uploadedBy: "Accounts Desk", status: "Completed" },
];

export default function TransactionStudentMasterUploadPage() {
  return (
    <ErpModuleView
      title="Student Master Upload"
      category="Transaction"
      subtitle="Transaction-stage bulk upload of student fee plans, flags & billing groups."
      icon={UploadCloud}
      isUploadModule
      actionLabel="Upload Billing Sheet"
      csvFilename="transaction-student-upload.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "fileName", label: "Billing File", render: (r) => <span className="font-semibold text-slate-900">{r.fileName}</span> },
        { key: "recordsProcessed", label: "Processed", align: "right" },
        { key: "syncedToLedger", label: "Synced to Ledger", align: "right" },
        { key: "uploadedBy", label: "Uploaded By" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchId", label: "Batch ID", defaultValue: "TXN-STU-UP-15" },
        { key: "fileName", label: "Billing File", placeholder: "Student_FeePlan_Update.xlsx" },
        { key: "recordsProcessed", label: "Processed Count", type: "number", defaultValue: "50" },
        { key: "syncedToLedger", label: "Synced Count", type: "number", defaultValue: "50" },
        { key: "uploadedBy", label: "Uploaded By", defaultValue: "Kundan Singh" },
      ]}
    />
  );
}
