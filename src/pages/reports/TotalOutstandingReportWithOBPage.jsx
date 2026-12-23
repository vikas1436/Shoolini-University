import { Archive } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "TOW-01", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", program: "MBA Finance", openingOB: 18000, currentDemand: 182000, paidTotal: 160000, netWithOB: 40000, status: "Pending" },
  { id: "TOW-02", enrolmentNo: "GF/2022/0176", studentName: "Siddharth Katoch", program: "B.Tech Civil", openingOB: 12000, currentDemand: 0, paidTotal: 0, netWithOB: 12000, status: "OB Pending" },
  { id: "TOW-03", enrolmentNo: "GF/2024/0001", studentName: "Aarav Sharma", program: "B.Tech CSE", openingOB: 0, currentDemand: 145000, paidTotal: 135000, netWithOB: 10000, status: "Pending" },
];

export default function TotalOutstandingReportWithOBPage() {
  return (
    <ReportView
      title="Total Outstanding Report With OB"
      subtitle="Combined receivables statement merging Opening Balances (OB) and current session demands."
      icon={Archive}
      badge="Reports (OB)"
      csvFilename="total-outstanding-with-ob.csv"
      summaryCards={[
        { label: "Total Opening OB", value: formatINR(ROWS.reduce((s, r) => s + r.openingOB, 0)), hint: "Brought forward arrears" },
        { label: "Current Demand", value: formatINR(ROWS.reduce((s, r) => s + r.currentDemand, 0)), hint: "Session 2026-27" },
        { label: "Net Payable (Incl. OB)", value: formatINR(ROWS.reduce((s, r) => s + r.netWithOB, 0)), hint: "Total closing due" },
      ]}
      filterKey="status"
      filterOptions={["Pending", "OB Pending"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "program", label: "Program" },
        { key: "openingOB", label: "Opening OB", align: "right", render: (r) => formatINR(r.openingOB) },
        { key: "currentDemand", label: "Current Demand", align: "right", render: (r) => formatINR(r.currentDemand) },
        { key: "paidTotal", label: "Paid", align: "right", render: (r) => formatINR(r.paidTotal) },
        { key: "netWithOB", label: "Total Due (With OB)", align: "right", render: (r) => <span className="font-bold text-orange-600">{formatINR(r.netWithOB)}</span> },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={ROWS}
    />
  );
}
