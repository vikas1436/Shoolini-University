import { Award } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "ADS-01", enrolmentNo: "GF/2024/0001", studentName: "Aarav Sharma", grantTitle: "AI Innovation Grant", approvedBy: "Dean Engineering", amount: "INR 10,000", status: "Approved" },
  { id: "ADS-02", enrolmentNo: "GF/2023/0405", studentName: "Vikramaditya Negi", grantTitle: "Patent Filing Incentive", approvedBy: "Research Cell", amount: "INR 15,000", status: "Approved" },
];

export default function AdditionalScholarshipPage() {
  return (
    <ErpModuleView
      title="Additional Scholarship"
      category="Transaction"
      subtitle="Sanction supplemental research, merit, or emergency fee grants."
      icon={Award}
      actionLabel="Grant Scholarship"
      csvFilename="additional-scholarship.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "grantTitle", label: "Grant Title" },
        { key: "approvedBy", label: "Approved By" },
        { key: "amount", label: "Amount", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "grantTitle", label: "Grant Title", defaultValue: "Merit Top-Up Grant" },
        { key: "approvedBy", label: "Approved By", defaultValue: "Registrar Office" },
        { key: "amount", label: "Amount", defaultValue: "INR 10,000" },
        { key: "status", label: "Status", type: "select", defaultValue: "Approved", options: ["Approved", "Pending"] },
      ]}
    />
  );
}
