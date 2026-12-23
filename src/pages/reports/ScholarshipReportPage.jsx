import { Award } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR, SCHOLARSHIP_RECORDS } from "../../data/portalData";

export default function ScholarshipReportPage() {
  const totalGrant = SCHOLARSHIP_RECORDS.reduce((sum, item) => sum + item.amount, 0);
  const disbursedCount = SCHOLARSHIP_RECORDS.filter((item) => item.status === "Disbursed").length;

  return (
    <ReportView
      title="Scholarship Report"
      subtitle="Merit, Chancellor, domicile, and research fellowship fee disbursements."
      icon={Award}
      badge="Reports"
      csvFilename="scholarship-report.csv"
      summaryCards={[
        { label: "Beneficiaries", value: SCHOLARSHIP_RECORDS.length, hint: "Eligible awarded students" },
        { label: "Total Scholarship", value: formatINR(totalGrant), hint: "Credited against tuition fees" },
        { label: "Disbursed", value: disbursedCount, hint: "Settled in student ledgers" },
        { label: "Average Grant", value: formatINR(Math.round(totalGrant / SCHOLARSHIP_RECORDS.length)), hint: "Per beneficiary award" },
      ]}
      filterKey="status"
      filterOptions={["Disbursed", "Approved"]}
      columns={[
        { key: "id", label: "Award ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.id}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "program", label: "Program" },
        { key: "scheme", label: "Scholarship Scheme" },
        { key: "academicYear", label: "Session" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "amount", label: "Grant Amount", align: "right", render: (r) => formatINR(r.amount) },
      ]}
      rows={SCHOLARSHIP_RECORDS}
    />
  );
}
