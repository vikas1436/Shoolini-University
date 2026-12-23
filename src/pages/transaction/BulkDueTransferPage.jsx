import { ArrowRightLeft } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "BDT-01", transferId: "TRF-DUE-201", sourceSession: "2025-26", targetSession: "2026-27", studentsMoved: 34, amountTransferred: "INR 6,12,000", status: "Completed" },
  { id: "BDT-02", transferId: "TRF-DUE-202", sourceSession: "2025-26 (Hostel)", targetSession: "2026-27 (Main OB)", studentsMoved: 19, amountTransferred: "INR 2,28,000", status: "Completed" },
];

export default function BulkDueTransferPage() {
  return (
    <ErpModuleView
      title="Bulk Due Transfer"
      category="Transaction"
      subtitle="Carry forward unpaid fee heads across sessions or inter-department ledgers."
      icon={ArrowRightLeft}
      actionLabel="Transfer Dues Batch"
      csvFilename="bulk-due-transfer.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "transferId", label: "Transfer ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.transferId}</span> },
        { key: "sourceSession", label: "Source Scope" },
        { key: "targetSession", label: "Target Scope" },
        { key: "studentsMoved", label: "Students", align: "right" },
        { key: "amountTransferred", label: "Amount Moved", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "transferId", label: "Transfer ID", defaultValue: "TRF-DUE-203" },
        { key: "sourceSession", label: "Source Scope", defaultValue: "2025-26" },
        { key: "targetSession", label: "Target Scope", defaultValue: "2026-27" },
        { key: "studentsMoved", label: "Students Count", type: "number", defaultValue: "12" },
        { key: "amountTransferred", label: "Amount Moved", defaultValue: "INR 1,80,000" },
      ]}
    />
  );
}
