import { Clock } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "SEM-01", code: "SEM-1", name: "Semester I (Odd)", term: "Jul - Dec", sequence: 1, status: "Active" },
  { id: "SEM-02", code: "SEM-2", name: "Semester II (Even)", term: "Jan - Jun", sequence: 2, status: "Active" },
  { id: "SEM-03", code: "SEM-3", name: "Semester III (Odd)", term: "Jul - Dec", sequence: 3, status: "Active" },
  { id: "SEM-04", code: "SEM-4", name: "Semester IV (Even)", term: "Jan - Jun", sequence: 4, status: "Active" },
  { id: "SEM-05", code: "SEM-5", name: "Semester V (Odd)", term: "Jul - Dec", sequence: 5, status: "Active" },
  { id: "SEM-06", code: "SEM-6", name: "Semester VI (Even)", term: "Jan - Jun", sequence: 6, status: "Active" },
];

export default function SemesterMasterPage() {
  return (
    <ErpModuleView
      title="Semester Master"
      category="Master"
      subtitle="Academic term cycles, odd/even parity & sequence ordering."
      icon={Clock}
      csvFilename="semester-master.csv"
      actionLabel="Add Semester"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Semester Title", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "term", label: "Academic Term" },
        { key: "sequence", label: "Order", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Semester Code", placeholder: "SEM-7" },
        { key: "name", label: "Semester Title", placeholder: "Semester VII (Odd)" },
        { key: "term", label: "Academic Term", defaultValue: "Jul - Dec" },
        { key: "sequence", label: "Sequence No.", type: "number", defaultValue: "7" },
      ]}
    />
  );
}
