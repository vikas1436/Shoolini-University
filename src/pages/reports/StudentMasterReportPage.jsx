import { Users } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { formatINR } from "../../data/portalData";

export default function StudentMasterReportPage() {
  const { students } = usePortal();

  return (
    <ReportView
      title="Student Master Report"
      subtitle="Exportable master roster of enrolled, pass-out, and left-out students."
      icon={Users}
      badge="Reports"
      csvFilename="student-master-report.csv"
      summaryCards={[
        { label: "Total Roster", value: students.length, hint: "All campuses" },
        { label: "Active", value: students.filter((s) => s.status === "Active").length, hint: "Currently enrolled" },
        { label: "Pass Out / Left Out", value: students.filter((s) => s.status !== "Active").length, hint: "Alumni & exited" },
      ]}
      filterKey="status"
      filterOptions={["Active", "Pass Out", "Left Out"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "name", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "program", label: "Program" },
        { key: "batch", label: "Batch" },
        { key: "campus", label: "Campus" },
        { key: "phone", label: "Phone" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "totalFee", label: "Annual Fee", align: "right", render: (r) => formatINR(r.totalFee) },
      ]}
      rows={students}
    />
  );
}
