import { ReceiptText } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "TFS-01", session: "2026-27", route: "RT-01 (Solan Zone)", frequency: "Annual", feeAmount: "INR 18,500", status: "Active" },
  { id: "TFS-02", session: "2026-27", route: "RT-02 (Shimla Zone)", frequency: "Annual", feeAmount: "INR 29,000", status: "Active" },
  { id: "TFS-03", session: "2026-27", route: "RT-03 (Kalka Highway)", frequency: "Annual", feeAmount: "INR 32,500", status: "Active" },
  { id: "TFS-04", session: "2026-27", route: "RT-04 (Barog Shuttle)", frequency: "Annual", feeAmount: "INR 14,000", status: "Active" },
];

export default function TransportFeeStructurePage() {
  return (
    <ErpModuleView
      title="Transport Fee Structure"
      category="Transport"
      subtitle="Route-wise bus pass charges & academic session transport fee schedule."
      icon={ReceiptText}
      actionLabel="Add Transport Slab"
      csvFilename="transport-fee-structure.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "session", label: "Session", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.session}</span> },
        { key: "route", label: "Route / Zone", render: (r) => <span className="font-semibold text-slate-900">{r.route}</span> },
        { key: "frequency", label: "Billing Cycle" },
        { key: "feeAmount", label: "Fee Amount", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "session", label: "Session", defaultValue: "2026-27" },
        { key: "route", label: "Route / Zone", placeholder: "RT-05 (Tricity)" },
        { key: "frequency", label: "Billing Cycle", type: "select", defaultValue: "Annual", options: ["Annual", "Semester"] },
        { key: "feeAmount", label: "Fee Amount", defaultValue: "INR 34,000" },
      ]}
    />
  );
}
