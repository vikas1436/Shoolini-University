import { BookOpen } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "SCW-01", course: "B.Tech CSE (AI & ML)", students: 168, billed: 24360000, collected: 21900000, outstanding: 2460000, status: "Active" },
  { id: "SCW-02", course: "B.Sc. (Hons) Biotechnology", students: 90, billed: 11520000, collected: 10940000, outstanding: 580000, status: "Active" },
  { id: "SCW-03", course: "MBA Finance & Analytics", students: 58, billed: 10556000, collected: 8960000, outstanding: 1596000, status: "Active" },
  { id: "SCW-04", course: "B.Pharm", students: 94, billed: 12784000, collected: 11850000, outstanding: 934000, status: "Active" },
  { id: "SCW-05", course: "BA LLB (Hons)", students: 72, billed: 11088000, collected: 9810000, outstanding: 1278000, status: "Active" },
];

export default function SummaryCourseWiseReportPage() {
  return (
    <ReportView
      title="Summary Course Wise Report"
      subtitle="Program-wise fee billing, collection & outstanding receivables breakdown."
      icon={BookOpen}
      badge="Reports"
      csvFilename="summary-course-wise-report.csv"
      summaryCards={[
        { label: "Courses Covered", value: ROWS.length, hint: "UG & PG programs" },
        { label: "Total Enrolled", value: ROWS.reduce((s, r) => s + r.students, 0), hint: "Students evaluated" },
        { label: "Total Collected", value: formatINR(ROWS.reduce((s, r) => s + r.collected, 0)), hint: "Verified receipts" },
        { label: "Course Outstanding", value: formatINR(ROWS.reduce((s, r) => s + r.outstanding, 0)), hint: "Total pending balance" },
      ]}
      columns={[
        { key: "course", label: "Course / Program", render: (r) => <span className="font-semibold text-slate-900">{r.course}</span> },
        { key: "students", label: "Students", align: "right" },
        { key: "billed", label: "Total Billed", align: "right", render: (r) => formatINR(r.billed) },
        { key: "collected", label: "Collected", align: "right", render: (r) => formatINR(r.collected) },
        { key: "outstanding", label: "Outstanding", align: "right", render: (r) => formatINR(r.outstanding) },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={ROWS}
    />
  );
}
