import { FileSpreadsheet } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "CMU-01", batchId: "CRS-2026-03", fileName: "All_UG_PG_Courses_2026.xlsx", coursesImported: 38, errors: 0, uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "CMU-02", batchId: "CRS-2026-01", fileName: "Doctoral_Programs_Rev2.xlsx", coursesImported: 14, errors: 0, uploadedBy: "Registrar Desk", status: "Completed" },
];

export default function CourseMasterUploadPage() {
  return (
    <ErpModuleView
      title="Course Master Upload"
      category="Master"
      subtitle="Bulk upload degree courses, duration metadata & semester counts."
      icon={FileSpreadsheet}
      isUploadModule
      actionLabel="Upload Course Sheet"
      csvFilename="course-master-upload.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "fileName", label: "File Name", render: (r) => <span className="font-semibold text-slate-900">{r.fileName}</span> },
        { key: "coursesImported", label: "Courses Imported", align: "right" },
        { key: "errors", label: "Errors", align: "right" },
        { key: "uploadedBy", label: "Uploaded By" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchId", label: "Batch ID", defaultValue: "CRS-2026-04" },
        { key: "fileName", label: "File Name", placeholder: "New_Courses_2026.xlsx" },
        { key: "coursesImported", label: "Courses Imported", type: "number", defaultValue: "10" },
        { key: "errors", label: "Errors", type: "number", defaultValue: "0" },
        { key: "uploadedBy", label: "Uploaded By", defaultValue: "Kundan Singh" },
      ]}
    />
  );
}
