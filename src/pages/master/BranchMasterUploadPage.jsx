import { FileSpreadsheet } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "BMU-01", batchId: "BRN-2026-02", fileName: "Engineering_Specializations.xlsx", branchesImported: 24, errors: 0, uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "BMU-02", batchId: "BRN-2026-01", fileName: "MBA_Elective_Branches.xlsx", branchesImported: 9, errors: 0, uploadedBy: "Admin Desk", status: "Completed" },
];

export default function BranchMasterUploadPage() {
  return (
    <ErpModuleView
      title="Branch Master Upload"
      category="Master"
      subtitle="Bulk upload branch codes, intake limits & course mappings."
      icon={FileSpreadsheet}
      isUploadModule
      actionLabel="Upload Branch Sheet"
      csvFilename="branch-master-upload.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "fileName", label: "File Name", render: (r) => <span className="font-semibold text-slate-900">{r.fileName}</span> },
        { key: "branchesImported", label: "Branches Imported", align: "right" },
        { key: "errors", label: "Errors", align: "right" },
        { key: "uploadedBy", label: "Uploaded By" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchId", label: "Batch ID", defaultValue: "BRN-2026-03" },
        { key: "fileName", label: "File Name", placeholder: "Branches_Rev3.xlsx" },
        { key: "branchesImported", label: "Branches Imported", type: "number", defaultValue: "12" },
        { key: "errors", label: "Errors", type: "number", defaultValue: "0" },
        { key: "uploadedBy", label: "Uploaded By", defaultValue: "Kundan Singh" },
      ]}
    />
  );
}
