import { Layers } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "FSR-01", planCode: "BTECH-2026", program: "B.Tech CSE (AI & ML)", tuition: 135000, labExam: 10000, totalAnnual: 145000, enrolled: 168, status: "Active" },
  { id: "FSR-02", planCode: "MBA-2026", program: "MBA Finance & Analytics", tuition: 170000, labExam: 12000, totalAnnual: 182000, enrolled: 58, status: "Active" },
  { id: "FSR-03", planCode: "BSCBT-2026", program: "B.Sc. (Hons) Biotechnology", tuition: 118000, labExam: 10000, totalAnnual: 128000, enrolled: 90, status: "Active" },
  { id: "FSR-04", planCode: "BPHRM-2026", program: "B.Pharm", tuition: 124000, labExam: 12000, totalAnnual: 136000, enrolled: 94, status: "Active" },
];

export default function FeeStructureReportPage() {
  return (
    <ReportView
      title="Fee Structure Report"
      subtitle="Master report of approved course fee structures & enrolled student strength."
      icon={Layers}
      badge="Reports"
      csvFilename="fee-structure-report.csv"
      summaryCards={[
        { label: "Active Plans", value: ROWS.length, hint: "Session 2026-27 structures" },
        { label: "Mapped Students", value: ROWS.reduce((s, r) => s + r.enrolled, 0), hint: "Students across plans" },
        { label: "Avg. Annual Fee", value: formatINR(Math.round(ROWS.reduce((s, r) => s + r.totalAnnual, 0) / ROWS.length)), hint: "Per student average" },
      ]}
      columns={[
        { key: "planCode", label: "Plan Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.planCode}</span> },
        { key: "program", label: "Program", render: (r) => <span className="font-semibold text-slate-900">{r.program}</span> },
        { key: "enrolled", label: "Students", align: "right" },
        { key: "tuition", label: "Tuition", align: "right", render: (r) => formatINR(r.tuition) },
        { key: "labExam", label: "Lab & Exam", align: "right", render: (r) => formatINR(r.labExam) },
        { key: "totalAnnual", label: "Total Annual", align: "right", render: (r) => formatINR(r.totalAnnual) },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={ROWS}
    />
  );
}
