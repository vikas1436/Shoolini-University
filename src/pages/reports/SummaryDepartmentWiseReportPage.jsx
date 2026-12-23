import { Building2 } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "DEP-01", department: "School of Engineering & Technology", students: 420, demand: 60900000, collected: 54200000, outstanding: 6700000, recovery: "89%", status: "Active" },
  { id: "DEP-02", department: "Faculty of Biotechnology", students: 265, demand: 33920000, collected: 31800000, outstanding: 2120000, recovery: "94%", status: "Active" },
  { id: "DEP-03", department: "School of Business Management", students: 190, demand: 34580000, collected: 29800000, outstanding: 4780000, recovery: "86%", status: "Active" },
  { id: "DEP-04", department: "Faculty of Pharmaceutical Sciences", students: 210, demand: 28560000, collected: 26400000, outstanding: 2160000, recovery: "92%", status: "Active" },
];

export default function SummaryDepartmentWiseReportPage() {
  return (
    <ReportView
      title="Summary Department Wise Report"
      subtitle="Faculty/department-level demand, realization & recovery rate summary."
      icon={Building2}
      badge="Reports"
      csvFilename="summary-department-wise-report.csv"
      summaryCards={[
        { label: "Departments", value: ROWS.length, hint: "Academic faculties" },
        { label: "Total Students", value: ROWS.reduce((s, r) => s + r.students, 0), hint: "Across departments" },
        { label: "Total Collected", value: formatINR(ROWS.reduce((s, r) => s + r.collected, 0)), hint: "Current session receipts" },
        { label: "Net Pending", value: formatINR(ROWS.reduce((s, r) => s + r.outstanding, 0)), hint: "Department-wise balance" },
      ]}
      columns={[
        { key: "department", label: "Department / School", render: (r) => <span className="font-semibold text-slate-900">{r.department}</span> },
        { key: "students", label: "Students", align: "right" },
        { key: "demand", label: "Total Demand", align: "right", render: (r) => formatINR(r.demand) },
        { key: "collected", label: "Collected", align: "right", render: (r) => formatINR(r.collected) },
        { key: "outstanding", label: "Outstanding", align: "right", render: (r) => formatINR(r.outstanding) },
        { key: "recovery", label: "Recovery %", align: "right" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={ROWS}
    />
  );
}
