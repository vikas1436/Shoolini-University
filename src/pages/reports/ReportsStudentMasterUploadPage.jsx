import { UploadCloud } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";

const ROWS = [
  { id: "RSMU-01", batchId: "STU-IMP-2026-09", fileName: "Fresh_Admissions_2026_BatchA.xlsx", date: "2026-12-20", rowsTotal: 240, rowsSuccess: 238, uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "RSMU-02", batchId: "STU-IMP-2026-08", fileName: "Lateral_Entry_Engineering.xlsx", date: "2026-12-16", rowsTotal: 45, rowsSuccess: 45, uploadedBy: "Kundan Singh", status: "Completed" },
  { id: "RSMU-03", batchId: "STU-IMP-2026-07", fileName: "PhD_Scholars_Autumn26.xlsx", date: "2026-12-12", rowsTotal: 28, rowsSuccess: 27, uploadedBy: "Accounts Desk", status: "Pending" },
];

export default function ReportsStudentMasterUploadPage() {
  return (
    <ReportView
      title="Student Master Upload (Audit Report)"
      subtitle="Audit report of historical Excel/CSV student master import batches & exceptions."
      icon={UploadCloud}
      badge="Reports"
      csvFilename="student-master-upload-audit.csv"
      summaryCards={[
        { label: "Import Batches", value: ROWS.length, hint: "Logged spreadsheet uploads" },
        { label: "Total Rows Processed", value: ROWS.reduce((s, r) => s + r.rowsTotal, 0), hint: "Student records parsed" },
        { label: "Successful Imports", value: ROWS.reduce((s, r) => s + r.rowsSuccess, 0), hint: "Committed to database" },
      ]}
      filterKey="status"
      filterOptions={["Completed", "Pending"]}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "fileName", label: "Spreadsheet File", render: (r) => <span className="font-semibold text-slate-900">{r.fileName}</span> },
        { key: "date", label: "Upload Date" },
        { key: "rowsTotal", label: "Total Rows", align: "right" },
        { key: "rowsSuccess", label: "Imported", align: "right" },
        { key: "uploadedBy", label: "Uploaded By" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={ROWS}
    />
  );
}
