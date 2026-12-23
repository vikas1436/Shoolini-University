import { UploadCloud } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "UP-101", batchId: "STU-IMP-2026-09", fileName: "Fresh_Admissions_2026_BatchA.xlsx", totalRows: 240, validRows: 238, uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "UP-102", batchId: "STU-IMP-2026-08", fileName: "Lateral_Entry_Engineering.xlsx", totalRows: 45, validRows: 45, uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "UP-103", batchId: "STU-IMP-2026-07", fileName: "PhD_Scholars_Autumn26.xlsx", totalRows: 28, validRows: 27, uploadedBy: "Accounts Desk", status: "Pending" },
];

export default function StudentMasterUploadPage() {
  return (
    <ErpModuleView
      title="Student Master Upload"
      category="Master"
      subtitle="Bulk Excel/CSV student master import batches & validation logs."
      icon={UploadCloud}
      isUploadModule
      actionLabel="Upload Student Sheet"
      csvFilename="student-master-upload-log.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "fileName", label: "Excel / CSV File", render: (r) => <span className="font-semibold text-slate-900">{r.fileName}</span> },
        { key: "totalRows", label: "Total Rows", align: "right" },
        { key: "validRows", label: "Valid Rows", align: "right" },
        { key: "uploadedBy", label: "Uploaded By" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchId", label: "Batch ID", defaultValue: "STU-IMP-2026-10" },
        { key: "fileName", label: "File Name", placeholder: "New_Batch_2026.xlsx" },
        { key: "totalRows", label: "Row Count", type: "number", defaultValue: "50" },
        { key: "validRows", label: "Validated Rows", type: "number", defaultValue: "50" },
        { key: "uploadedBy", label: "Uploaded By", defaultValue: "Kundan Singh" },
      ]}
    />
  );
}
