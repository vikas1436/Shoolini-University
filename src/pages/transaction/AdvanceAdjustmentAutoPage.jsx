import { Wand2 } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "AAU-01", jobId: "AUTO-ADJ-2026-12", priorityRule: "Tuition -> Hostel -> Exam", accountsMatched: 64, totalAdjusted: "INR 9,42,000", runDate: "2026-12-22", status: "Completed" },
  { id: "AAU-02", jobId: "AUTO-ADJ-2026-11", priorityRule: "Hostel -> Transport", accountsMatched: 29, totalAdjusted: "INR 3,18,500", runDate: "2026-11-30", status: "Completed" },
];

export default function AdvanceAdjustmentAutoPage() {
  return (
    <ErpModuleView
      title="Advance Adjustment Auto"
      category="Transaction"
      subtitle="Automated FIFO batch engine that settles student advances by fee-head priority."
      icon={Wand2}
      actionLabel="Run Auto Adjustment"
      csvFilename="advance-adjustment-auto.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "jobId", label: "Batch Job ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.jobId}</span> },
        { key: "priorityRule", label: "Priority Sequence", render: (r) => <span className="font-semibold text-slate-900">{r.priorityRule}</span> },
        { key: "accountsMatched", label: "Accounts Matched", align: "right" },
        { key: "totalAdjusted", label: "Total Adjusted", align: "right" },
        { key: "runDate", label: "Executed On" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "jobId", label: "Batch Job ID", defaultValue: "AUTO-ADJ-2026-13" },
        { key: "priorityRule", label: "Priority Sequence", defaultValue: "Tuition -> Hostel -> Exam" },
        { key: "accountsMatched", label: "Accounts Matched", type: "number", defaultValue: "18" },
        { key: "totalAdjusted", label: "Total Adjusted", defaultValue: "INR 2,15,000" },
        { key: "runDate", label: "Run Date", type: "date", defaultValue: "2026-12-23" },
      ]}
    />
  );
}
