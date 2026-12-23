import { BadgeCheck } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "SA-01", enrolmentNo: "GF/2024/0001", studentName: "Aarav Sharma", scheme: "Merit Academic (25%)", approvedBy: "Scholarship Committee", amount: "INR 20,000", status: "Approved" },
  { id: "SA-02", enrolmentNo: "GF/2024/0042", studentName: "Priya Thakur", scheme: "Chancellor Scholarship", approvedBy: "Vice Chancellor Office", amount: "INR 25,000", status: "Approved" },
  { id: "SA-03", enrolmentNo: "GF/2025/0089", studentName: "Ananya Chauhan", scheme: "Himachal Domicile Grant", approvedBy: "Registrar Desk", amount: "INR 15,000", status: "Pending" },
  { id: "SA-04", enrolmentNo: "GF/2023/0405", studentName: "Vikramaditya Negi", scheme: "JRF Research Fellowship", approvedBy: "Dean Research", amount: "INR 45,000", status: "Approved" },
];

export default function ScholarshipApprovalMasterPage() {
  return (
    <ErpModuleView
      title="Scholarship Approval Master"
      category="Master"
      subtitle="Sanctioning authorities, approval workflow & student scholarship sign-offs."
      icon={BadgeCheck}
      csvFilename="scholarship-approval-master.csv"
      actionLabel="Approve Scholarship"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "scheme", label: "Scholarship Scheme" },
        { key: "approvedBy", label: "Approving Authority" },
        { key: "amount", label: "Sanctioned", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2026/0014" },
        { key: "studentName", label: "Student Name", placeholder: "Student Full Name" },
        { key: "scheme", label: "Scheme", defaultValue: "Merit Academic (25%)" },
        { key: "approvedBy", label: "Approving Authority", defaultValue: "Scholarship Committee" },
        { key: "amount", label: "Sanctioned Amount", defaultValue: "INR 20,000" },
        { key: "status", label: "Approval Status", type: "select", defaultValue: "Approved", options: ["Approved", "Pending"] },
      ]}
    />
  );
}
