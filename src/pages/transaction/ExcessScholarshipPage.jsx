import { Sparkles } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "EXC-01", enrolmentNo: "GF/2023/0405", studentName: "Vikramaditya Negi", scheme: "JRF Research Fellowship", excessCredit: "INR 15,000", treatment: "Carry Forward Next Sem", status: "Approved" },
  { id: "EXC-02", enrolmentNo: "GF/2024/0042", studentName: "Priya Thakur", scheme: "Chancellor Scholarship", excessCredit: "INR 8,000", treatment: "Refund to Guardian", status: "Pending" },
];

export default function ExcessScholarshipPage() {
  return (
    <ErpModuleView
      title="Excess Scholarship"
      category="Transaction"
      subtitle="Handle surplus scholarship credits when awards exceed current semester demand."
      icon={Sparkles}
      actionLabel="Adjust Excess Grant"
      csvFilename="excess-scholarship.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "scheme", label: "Scholarship Scheme" },
        { key: "treatment", label: "Disposition Rule" },
        { key: "excessCredit", label: "Excess Credit", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "scheme", label: "Scholarship Scheme", defaultValue: "Merit Academic (25%)" },
        { key: "treatment", label: "Disposition Rule", type: "select", defaultValue: "Carry Forward Next Sem", options: ["Carry Forward Next Sem", "Refund to Guardian", "Adjust Hostel Dues"] },
        { key: "excessCredit", label: "Excess Amount", defaultValue: "INR 10,000" },
        { key: "status", label: "Status", type: "select", defaultValue: "Approved", options: ["Approved", "Pending"] },
      ]}
    />
  );
}
