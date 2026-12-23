import { ArrowLeftRight } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "ADV-01", refNo: "ADJ-MAN-501", enrolmentNo: "GF/2024/0042", studentName: "Priya Thakur", fromHead: "Advance Credit", toHead: "Hostel Fee", amount: "INR 12,000", status: "Completed" },
  { id: "ADV-02", refNo: "ADJ-MAN-502", enrolmentNo: "GF/2024/0001", studentName: "Aarav Sharma", fromHead: "Excess Tuition", toHead: "Exam & Lab Fee", amount: "INR 4,500", status: "Completed" },
];

export default function AdvanceAdjustmentPage() {
  return (
    <ErpModuleView
      title="Advance Adjustment"
      category="Transaction"
      subtitle="Manually map student advance credit balances against open fee demands."
      icon={ArrowLeftRight}
      actionLabel="Adjust Advance"
      csvFilename="advance-adjustment.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "refNo", label: "Adjustment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.refNo}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "fromHead", label: "Source Credit" },
        { key: "toHead", label: "Target Demand" },
        { key: "amount", label: "Adjusted", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "refNo", label: "Adjustment No.", defaultValue: "ADJ-MAN-503" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "fromHead", label: "Source Credit", defaultValue: "Advance Credit" },
        { key: "toHead", label: "Target Demand", defaultValue: "Tuition Fee" },
        { key: "amount", label: "Adjusted Amount", defaultValue: "INR 5,000" },
      ]}
    />
  );
}
