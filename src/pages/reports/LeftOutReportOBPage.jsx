import { FileClock } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR, LEFT_OUT_OB_RECORDS } from "../../data/portalData";

export default function LeftOutReportOBPage() {
  const totalOB = LEFT_OUT_OB_RECORDS.reduce((sum, r) => sum + r.openingBalance, 0);
  const totalClosing = LEFT_OUT_OB_RECORDS.reduce((sum, r) => sum + r.closingBalance, 0);

  return (
    <ReportView
      title="Left Out Report OB"
      subtitle="Opening Balance (OB) reconciliation and write-off log for discontinued students."
      icon={FileClock}
      badge="Reports (OB)"
      csvFilename="left-out-report-ob.csv"
      summaryCards={[
        { label: "Left Out OB Accounts", value: LEFT_OUT_OB_RECORDS.length, hint: "Historical exit balances" },
        { label: "Opening Balance", value: formatINR(totalOB), hint: "Total carried-forward OB" },
        { label: "Adjusted / Write-Off", value: formatINR(totalOB - totalClosing), hint: "Approved settlements" },
        { label: "Open OB Balance", value: formatINR(totalClosing), hint: "Pending closure" },
      ]}
      filterKey="status"
      filterOptions={["Closed", "Open OB"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "exitYear", label: "Exit Year" },
        { key: "remarks", label: "Remarks" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "openingBalance", label: "Opening Bal.", align: "right", render: (r) => formatINR(r.openingBalance) },
        { key: "writeOffOrPaid", label: "Adjusted", align: "right", render: (r) => <span className="text-emerald-700">{formatINR(r.writeOffOrPaid)}</span> },
        { key: "closingBalance", label: "Closing Bal.", align: "right", render: (r) => formatINR(r.closingBalance) },
      ]}
      rows={LEFT_OUT_OB_RECORDS}
    />
  );
}
