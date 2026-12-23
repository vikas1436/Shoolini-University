import { UserCog } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "PLU-01", enrolmentNo: "GF/2022/0214", studentName: "Kabir Malhotra", previousState: "Active (Sem 8)", updatedState: "Pass Out", effectiveDate: "2026-06-30", status: "Completed" },
  { id: "PLU-02", enrolmentNo: "GF/2024/0512", studentName: "Mehak Kapoor", previousState: "Active (Sem 4)", updatedState: "Left Out", effectiveDate: "2026-08-18", status: "Completed" },
];

export default function PassOutLeftOutUpdatePage() {
  return (
    <ErpModuleView
      title="Pass Out Left Out Update"
      category="Setup"
      subtitle="Transition student enrolment status to Pass Out or Left Out with effective dates."
      icon={UserCog}
      actionLabel="Update Student Status"
      csvFilename="pass-out-left-out-update.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "previousState", label: "Previous Status" },
        { key: "updatedState", label: "Updated Status" },
        { key: "effectiveDate", label: "Effective Date" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2023/0118" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "previousState", label: "Previous Status", defaultValue: "Active" },
        { key: "updatedState", label: "New Status", type: "select", defaultValue: "Pass Out", options: ["Pass Out", "Left Out", "Active"] },
        { key: "effectiveDate", label: "Effective Date", type: "date", defaultValue: "2026-12-23" },
      ]}
    />
  );
}
