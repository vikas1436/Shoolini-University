import { ArrowUpCircle } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "PRM-01", batchNo: "PROM-2026-S3S4", course: "B.Tech CSE (AI & ML)", fromSem: "Sem 3", toSem: "Sem 4", promotedCount: 168, status: "Completed" },
  { id: "PRM-02", batchNo: "PROM-2026-S1S2", course: "B.Pharm", fromSem: "Sem 1", toSem: "Sem 2", promotedCount: 94, status: "Completed" },
  { id: "PRM-03", batchNo: "PROM-2026-S5S6", course: "MBA Finance & Analytics", fromSem: "Sem 5", toSem: "Sem 6", promotedCount: 58, status: "Pending" },
];

export default function ClassPromotionPage() {
  return (
    <ErpModuleView
      title="Class Promotion"
      category="Setup"
      subtitle="Promote eligible student cohorts to the next semester or academic year."
      icon={ArrowUpCircle}
      actionLabel="Run Class Promotion"
      csvFilename="class-promotion.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchNo", label: "Promotion Batch", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchNo}</span> },
        { key: "course", label: "Course", render: (r) => <span className="font-semibold text-slate-900">{r.course}</span> },
        { key: "fromSem", label: "From" },
        { key: "toSem", label: "To" },
        { key: "promotedCount", label: "Students", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchNo", label: "Promotion Batch", defaultValue: "PROM-2026-NEW" },
        { key: "course", label: "Course", defaultValue: "B.Sc. (Hons) Biotechnology" },
        { key: "fromSem", label: "From Semester", defaultValue: "Sem 3" },
        { key: "toSem", label: "To Semester", defaultValue: "Sem 4" },
        { key: "promotedCount", label: "Students Count", type: "number", defaultValue: "88" },
      ]}
    />
  );
}
