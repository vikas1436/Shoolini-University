import { FileBadge } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "TC-01", tcNo: "TC-2026-0412", enrolmentNo: "GF/2022/0214", studentName: "Kabir Malhotra", reason: "Course Completed (Pass Out)", issueDate: "2026-07-24", noDues: "Cleared", status: "Completed" },
  { id: "TC-02", tcNo: "TC-2026-0488", enrolmentNo: "GF/2025/0231", studentName: "Arjun Gill", reason: "Admission Cancelled", issueDate: "2026-07-15", noDues: "Cleared", status: "Completed" },
  { id: "TC-03", tcNo: "TC-2026-0519", enrolmentNo: "GF/2024/0512", studentName: "Mehak Kapoor", reason: "University Transfer", issueDate: "2026-12-20", noDues: "Pending Accounts", status: "Pending" },
];

export default function TransferCertificatePage() {
  return (
    <ErpModuleView
      title="Transfer Certificate"
      category="Setup"
      subtitle="Verify no-dues clearance and generate official Transfer / Migration Certificates."
      icon={FileBadge}
      actionLabel="Issue Transfer Cert."
      csvFilename="transfer-certificate.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "tcNo", label: "TC No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.tcNo}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "reason", label: "Reason" },
        { key: "issueDate", label: "Issue Date" },
        { key: "noDues", label: "No-Dues Check" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "tcNo", label: "TC Number", defaultValue: "TC-2026-0520" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2022/0109" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "reason", label: "Reason", defaultValue: "Course Completed (Pass Out)" },
        { key: "issueDate", label: "Issue Date", type: "date", defaultValue: "2026-12-23" },
        { key: "noDues", label: "No-Dues Status", type: "select", defaultValue: "Cleared", options: ["Cleared", "Pending Accounts"] },
      ]}
    />
  );
}
