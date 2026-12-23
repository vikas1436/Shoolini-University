import { FileSpreadsheet } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "BDU-01", batchId: "DUE-BULK-2026-05", fileName: "BackPaper_Exam_Dues_Dec26.xlsx", students: 112, totalDue: "INR 2,24,000", uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "BDU-02", batchId: "DUE-BULK-2026-04", fileName: "Hostel_Electricity_Surcharge.xlsx", students: 84, totalDue: "INR 1,00,800", uploadedBy: "Hostel Office", status: "Completed" },
];

export default function BulkDueUploadPage() {
  return (
    <ErpModuleView
      title="Bulk Due Upload"
      category="Transaction"
      subtitle="Upload bulk fee demands (exam re-appear, fines, add-ons) from Excel sheets."
      icon={FileSpreadsheet}
      isUploadModule
      actionLabel="Upload Bulk Dues"
      csvFilename="bulk-due-upload.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "fileName", label: "Excel File", render: (r) => <span className="font-semibold text-slate-900">{r.fileName}</span> },
        { key: "students", label: "Students", align: "right" },
        { key: "totalDue", label: "Total Dues", align: "right" },
        { key: "uploadedBy", label: "Uploaded By" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchId", label: "Batch ID", defaultValue: "DUE-BULK-2026-06" },
        { key: "fileName", label: "Excel File", placeholder: "Lab_Consumables_Batch.xlsx" },
        { key: "students", label: "Student Count", type: "number", defaultValue: "40" },
        { key: "totalDue", label: "Total Dues", defaultValue: "INR 80,000" },
        { key: "uploadedBy", label: "Uploaded By", defaultValue: "Kundan Singh" },
      ]}
    />
  );
}
