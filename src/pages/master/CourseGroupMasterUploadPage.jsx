import { FileSpreadsheet } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "CGU-01", batchId: "CGRP-2026-01", fileName: "CourseGroups_FY26.xlsx", groupsImported: 12, errors: 0, uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "CGU-02", batchId: "CGRP-2025-04", fileName: "OnlineWing_Streams.xlsx", groupsImported: 4, errors: 0, uploadedBy: "Admin Desk", status: "Completed" },
];

export default function CourseGroupMasterUploadPage() {
  return (
    <ErpModuleView
      title="Course Group Master Upload"
      category="Master"
      subtitle="Import academic course groups & faculty classifications via spreadsheet."
      icon={FileSpreadsheet}
      isUploadModule
      actionLabel="Upload Group Sheet"
      csvFilename="course-group-upload.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "fileName", label: "File Name", render: (r) => <span className="font-semibold text-slate-900">{r.fileName}</span> },
        { key: "groupsImported", label: "Groups Imported", align: "right" },
        { key: "errors", label: "Errors", align: "right" },
        { key: "uploadedBy", label: "Uploaded By" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchId", label: "Batch ID", defaultValue: "CGRP-2026-02" },
        { key: "fileName", label: "File Name", placeholder: "CourseGroups_Update.xlsx" },
        { key: "groupsImported", label: "Groups Imported", type: "number", defaultValue: "6" },
        { key: "errors", label: "Errors", type: "number", defaultValue: "0" },
        { key: "uploadedBy", label: "Uploaded By", defaultValue: "Kundan Singh" },
      ]}
    />
  );
}
