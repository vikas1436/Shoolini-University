import { Calculator } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "AFG-01", batchNo: "DEM-AC-2026-S4", course: "B.Tech CSE (AI & ML)", semester: "Sem 4", students: 168, totalDemand: "INR 1,21,80,000", status: "Completed" },
  { id: "AFG-02", batchNo: "DEM-AC-2026-S2", course: "B.Pharm", semester: "Sem 2", students: 94, totalDemand: "INR 63,92,000", status: "Completed" },
  { id: "AFG-03", batchNo: "DEM-AC-2026-S6", course: "MBA Finance & Analytics", semester: "Sem 6", students: 58, totalDemand: "INR 52,78,000", status: "Pending" },
];

export default function AcademicFeeGenerationPage() {
  return (
    <ErpModuleView
      title="Academic Fee Generation"
      category="Transaction"
      subtitle="Generate semester-wise academic tuition & exam fee demands by course batch."
      icon={Calculator}
      actionLabel="Generate Fee Demand"
      csvFilename="academic-fee-generation.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchNo", label: "Demand Batch", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchNo}</span> },
        { key: "course", label: "Program", render: (r) => <span className="font-semibold text-slate-900">{r.course}</span> },
        { key: "semester", label: "Semester" },
        { key: "students", label: "Students", align: "right" },
        { key: "totalDemand", label: "Total Demand", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchNo", label: "Demand Batch Code", defaultValue: "DEM-AC-2026-NEW" },
        { key: "course", label: "Program", defaultValue: "B.Sc. (Hons) Biotechnology" },
        { key: "semester", label: "Semester", defaultValue: "Sem 4" },
        { key: "students", label: "Student Count", type: "number", defaultValue: "85" },
        { key: "totalDemand", label: "Total Demand Amount", defaultValue: "INR 54,40,000" },
      ]}
    />
  );
}
