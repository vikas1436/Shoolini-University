import { UploadCloud } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "RBU-01", batchId: "REC-BULK-2026-19", fileName: "SBI_NEFT_Recon_22Dec.csv", receiptCount: 48, totalAmount: "INR 18,45,000", uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "RBU-02", batchId: "REC-BULK-2026-18", fileName: "Counter_DD_Batch_20Dec.xlsx", receiptCount: 22, totalAmount: "INR 7,90,000", uploadedBy: "Accounts Desk", status: "Completed" },
];

export default function ReceiptBulkUploadPage() {
  return (
    <ErpModuleView
      title="Receipt Bulk Upload"
      category="Transaction"
      subtitle="Import bank NEFT/RTGS/challan collection sheets to auto-post fee receipts."
      icon={UploadCloud}
      isUploadModule
      actionLabel="Upload Receipt Batch"
      csvFilename="receipt-bulk-upload.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "fileName", label: "Bank / Sheet File", render: (r) => <span className="font-semibold text-slate-900">{r.fileName}</span> },
        { key: "receiptCount", label: "Receipts", align: "right" },
        { key: "totalAmount", label: "Total Posted", align: "right" },
        { key: "uploadedBy", label: "Uploaded By" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchId", label: "Batch ID", defaultValue: "REC-BULK-2026-20" },
        { key: "fileName", label: "Spreadsheet File", placeholder: "HDFC_Challan_23Dec.xlsx" },
        { key: "receiptCount", label: "Receipt Count", type: "number", defaultValue: "30" },
        { key: "totalAmount", label: "Total Amount", defaultValue: "INR 9,60,000" },
        { key: "uploadedBy", label: "Uploaded By", defaultValue: "Kundan Singh" },
      ]}
    />
  );
}
