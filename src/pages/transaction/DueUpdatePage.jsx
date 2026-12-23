import { Edit3 } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "DU-01", reqId: "DUE-UPD-701", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", head: "Tuition Fee", previousDue: "INR 1,82,000", updatedDue: "INR 1,72,000", status: "Completed" },
  { id: "DU-02", reqId: "DUE-UPD-702", enrolmentNo: "GF/2024/0310", studentName: "Sneha Rana", head: "Annual Fee", previousDue: "INR 92,000", updatedDue: "INR 84,000", status: "Completed" },
];

export default function DueUpdatePage() {
  return (
    <ErpModuleView
      title="Due Update"
      category="Transaction"
      subtitle="Modify or rectify individual student fee demands with audit justification."
      icon={Edit3}
      actionLabel="Update Student Due"
      csvFilename="due-update.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "reqId", label: "Update ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.reqId}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "head", label: "Fee Head" },
        { key: "previousDue", label: "Previous Due", align: "right" },
        { key: "updatedDue", label: "Updated Due", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "reqId", label: "Update ID", defaultValue: "DUE-UPD-703" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "head", label: "Fee Head", defaultValue: "Tuition Fee" },
        { key: "previousDue", label: "Previous Due", defaultValue: "INR 1,45,000" },
        { key: "updatedDue", label: "Revised Due", defaultValue: "INR 1,35,000" },
      ]}
    />
  );
}
