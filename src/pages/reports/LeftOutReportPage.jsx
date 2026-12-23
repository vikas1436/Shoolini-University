import { UserMinus } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { formatINR, LEFT_OUT_RECORDS } from "../../data/portalData";

export default function LeftOutReportPage() {
  const totalBalance = LEFT_OUT_RECORDS.reduce((sum, r) => sum + r.balance, 0);

  return (
    <ReportView
      title="Left Out Report"
      subtitle="Discontinued, cancelled, and transferred student accounts with settlement status."
      icon={UserMinus}
      badge="Reports"
      csvFilename="left-out-report.csv"
      summaryCards={[
        { label: "Left Out Cases", value: LEFT_OUT_RECORDS.length, hint: "Logged withdrawals" },
        { label: "Settled Accounts", value: LEFT_OUT_RECORDS.filter((r) => r.status === "Settled").length, hint: "Zero pending balance" },
        { label: "Pending Resolution", value: LEFT_OUT_RECORDS.filter((r) => r.status !== "Settled").length, hint: "Under review / exit fee" },
        { label: "Unsettled Balance", value: formatINR(totalBalance), hint: "Requires adjustment or recovery" },
      ]}
      filterKey="status"
      filterOptions={["Settled", "Under Review", "Exit Fee Pending"]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "program", label: "Program" },
        { key: "exitDate", label: "Exit Date" },
        { key: "reason", label: "Exit Reason" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "settled", label: "Settled", align: "right", render: (r) => formatINR(r.settled) },
        { key: "balance", label: "Balance", align: "right", render: (r) => formatINR(r.balance) },
      ]}
      rows={LEFT_OUT_RECORDS}
    />
  );
}
