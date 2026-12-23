import { Coins } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "FH-01", code: "TUI-01", name: "Tuition Fee", ledgerCode: "4001-AC", refundable: "No", priority: 1, status: "Active" },
  { id: "FH-02", code: "HST-02", name: "Hostel & Mess Fee", ledgerCode: "4005-HS", refundable: "No", priority: 2, status: "Active" },
  { id: "FH-03", code: "TRN-03", name: "Transport Fee", ledgerCode: "4008-TR", refundable: "No", priority: 3, status: "Active" },
  { id: "FH-04", code: "EXM-04", name: "Examination & Lab Fee", ledgerCode: "4012-EX", refundable: "No", priority: 4, status: "Active" },
  { id: "FH-05", code: "SEC-05", name: "Caution / Security Deposit", ledgerCode: "2004-SD", refundable: "Yes", priority: 5, status: "Active" },
];

export default function FeeHeadMasterPage() {
  return (
    <ErpModuleView
      title="Fee Head Master"
      category="Master"
      subtitle="Chart-of-accounts fee heads, refundability & auto-adjustment priority."
      icon={Coins}
      csvFilename="fee-head-master.csv"
      actionLabel="Add Fee Head"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Head Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Fee Head Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "ledgerCode", label: "GL Ledger Code" },
        { key: "refundable", label: "Refundable" },
        { key: "priority", label: "Priority", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Head Code", placeholder: "LIB-06" },
        { key: "name", label: "Fee Head Name", placeholder: "Library & Digital Access" },
        { key: "ledgerCode", label: "GL Ledger Code", defaultValue: "4015-LB" },
        { key: "refundable", label: "Refundable", type: "select", defaultValue: "No", options: ["No", "Yes"] },
        { key: "priority", label: "Priority", type: "number", defaultValue: "6" },
      ]}
    />
  );
}
