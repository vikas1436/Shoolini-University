import { CalendarRange } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "SES-01", code: "2026-27", name: "Academic Session 2026-2027", startDate: "2026-07-15", endDate: "2027-06-30", status: "Active" },
  { id: "SES-02", code: "2025-26", name: "Academic Session 2025-2026", startDate: "2025-07-15", endDate: "2026-06-30", status: "Completed" },
  { id: "SES-03", code: "2024-25", name: "Academic Session 2024-2025", startDate: "2024-07-15", endDate: "2025-06-30", status: "Completed" },
  { id: "SES-04", code: "2027-28", name: "Upcoming Session 2027-2028", startDate: "2027-07-15", endDate: "2028-06-30", status: "Pending" },
];

export default function SessionMasterPage() {
  return (
    <ErpModuleView
      title="Session Master"
      category="Master"
      subtitle="Academic year calendars, start/end dates & active ERP billing session."
      icon={CalendarRange}
      csvFilename="session-master.csv"
      actionLabel="Add Session"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Session Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Session Title", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "startDate", label: "Start Date" },
        { key: "endDate", label: "End Date" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Session Code", placeholder: "2028-29" },
        { key: "name", label: "Session Title", placeholder: "Academic Session 2028-2029" },
        { key: "startDate", label: "Start Date", type: "date", defaultValue: "2028-07-15" },
        { key: "endDate", label: "End Date", type: "date", defaultValue: "2029-06-30" },
      ]}
    />
  );
}
