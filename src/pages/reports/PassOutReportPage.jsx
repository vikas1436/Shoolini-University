import { GraduationCap } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR, PASS_OUT_RECORDS } from "../../data/portalData";

export default function PassOutReportPage() {
  const totalDues = PASS_OUT_RECORDS.reduce((sum, r) => sum + r.dues, 0);
  const clearedCount = PASS_OUT_RECORDS.filter((r) => r.noDuesStatus === "Cleared").length;

  return (
    <ReportView
      title="Pass Out Report"
      subtitle="Graduated cohort fee closure and final no-dues clearance register."
      icon={GraduationCap}
      badge="Reports"
      csvFilename="pass-out-report.csv"
      summaryCards={[
        { label: "Pass Out Students", value: PASS_OUT_RECORDS.length, hint: "Graduated records tracked" },
        { label: "No-Dues Cleared", value: clearedCount, hint: "Ready for degree release" },
        { label: "Pending Clearance", value: PASS_OUT_RECORDS.length - clearedCount, hint: "Awaiting final settlement" },
        { label: "Residual Dues", value: formatINR(totalDues), hint: "Total pass-out receivable" },
      ]}
      filterKey="noDuesStatus"
      filterOptions={["Cleared", "Pending Hostel Clearance"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "program", label: "Program" },
        { key: "batch", label: "Batch" },
        { key: "noDuesStatus", label: "No-Dues Status", render: (r) => <StatusBadge status={r.noDuesStatus} /> },
        { key: "totalBilled", label: "Total Billed", align: "right", render: (r) => formatINR(r.totalBilled) },
        { key: "totalPaid", label: "Total Paid", align: "right", render: (r) => formatINR(r.totalPaid) },
        { key: "dues", label: "Final Dues", align: "right", render: (r) => formatINR(r.dues) },
      ]}
      rows={PASS_OUT_RECORDS}
    />
  );
}
