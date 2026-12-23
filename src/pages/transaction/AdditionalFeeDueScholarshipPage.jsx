import { PlusCircle } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "AFDS-01", enrolmentNo: "GF/2024/0001", studentName: "Aarav Sharma", entryType: "Additional Due", head: "AI Cloud Lab Add-on", amount: "INR 6,500", status: "Approved" },
  { id: "AFDS-02", enrolmentNo: "GF/2025/0089", studentName: "Ananya Chauhan", entryType: "Scholarship Credit", head: "Special Research Stipend", amount: "INR 10,000", status: "Approved" },
];

export default function AdditionalFeeDueScholarshipPage() {
  return (
    <ErpModuleView
      title="Additional Fee Due/Scholarship"
      category="Transaction"
      subtitle="Post ad-hoc lab/supplementary dues or special scholarship adjustments."
      icon={PlusCircle}
      actionLabel="Add Due / Scholarship"
      csvFilename="additional-fee-due-scholarship.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "entryType", label: "Type" },
        { key: "head", label: "Fee / Grant Head" },
        { key: "amount", label: "Amount", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "entryType", label: "Entry Type", type: "select", defaultValue: "Additional Due", options: ["Additional Due", "Scholarship Credit"] },
        { key: "head", label: "Fee / Grant Head", defaultValue: "Supplementary Exam Fee" },
        { key: "amount", label: "Amount", defaultValue: "INR 2,500" },
        { key: "status", label: "Status", type: "select", defaultValue: "Approved", options: ["Approved", "Pending"] },
      ]}
    />
  );
}
