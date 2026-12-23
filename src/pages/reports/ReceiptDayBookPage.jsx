import { useMemo } from "react";
import { ReceiptText } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { formatINR } from "../../data/portalData";

export default function ReceiptDayBookPage() {
  const { receipts } = usePortal();

  const summary = useMemo(() => {
    const total = receipts.reduce((acc, r) => acc + r.amount, 0);
    const cleared = receipts
      .filter((r) => r.status === "Cleared")
      .reduce((acc, r) => acc + r.amount, 0);
    const ddTotal = receipts
      .filter((r) => r.mode === "Demand Draft")
      .reduce((acc, r) => acc + r.amount, 0);

    return { total, cleared, ddTotal };
  }, [receipts]);

  return (
    <ReportView
      title="Receipt Day Book"
      subtitle="Chronological register of daily fee receipts across all payment modes."
      icon={ReceiptText}
      badge="Reports"
      csvFilename="receipt-day-book.csv"
      summaryCards={[
        { label: "Total Receipts", value: receipts.length, hint: "Active day book entries" },
        { label: "Gross Collection", value: formatINR(summary.total), hint: "All payment instruments" },
        { label: "Cleared Funds", value: formatINR(summary.cleared), hint: "Realized in university bank" },
        { label: "Demand Draft Total", value: formatINR(summary.ddTotal), hint: "DD instruments logged" },
      ]}
      filterKey="mode"
      filterOptions={["Demand Draft", "Cash", "Cheque", "NEFT / Challan"]}
      columns={[
        { key: "receiptNo", label: "Receipt No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.receiptNo}</span> },
        { key: "date", label: "Date" },
        { key: "enrolmentNo", label: "Enrolment", render: (r) => <span className="font-mono text-slate-600">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "feeHead", label: "Fee Head" },
        { key: "mode", label: "Mode" },
        { key: "reference", label: "Reference" },
        { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        { key: "amount", label: "Amount", align: "right", render: (r) => formatINR(r.amount) },
      ]}
      rows={receipts}
    />
  );
}
