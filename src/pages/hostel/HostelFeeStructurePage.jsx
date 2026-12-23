import { Receipt } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "HFS-01", session: "2026-27", category: "Single Seater (AC Attached)", lodgingFee: "INR 92,000", messFee: "INR 44,000", totalAnnual: "INR 1,36,000", status: "Active" },
  { id: "HFS-02", session: "2026-27", category: "Two Seater (Attached Bath)", lodgingFee: "INR 68,000", messFee: "INR 44,000", totalAnnual: "INR 1,12,000", status: "Active" },
  { id: "HFS-03", session: "2026-27", category: "Three Seater (Standard)", lodgingFee: "INR 52,000", messFee: "INR 44,000", totalAnnual: "INR 96,000", status: "Active" },
  { id: "HFS-04", session: "2026-27", category: "Four Seater Dormitory", lodgingFee: "INR 42,000", messFee: "INR 44,000", totalAnnual: "INR 86,000", status: "Active" },
];

export default function HostelFeeStructurePage() {
  return (
    <ErpModuleView
      title="Hostel Fee Structure"
      category="Hostel"
      subtitle="Annual hostel room rent, mess charges & session-wise billing slabs."
      icon={Receipt}
      actionLabel="Add Fee Slab"
      csvFilename="hostel-fee-structure.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "session", label: "Session", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.session}</span> },
        { key: "category", label: "Hostel Category", render: (r) => <span className="font-semibold text-slate-900">{r.category}</span> },
        { key: "lodgingFee", label: "Room Rent", align: "right" },
        { key: "messFee", label: "Mess Fee", align: "right" },
        { key: "totalAnnual", label: "Total Annual", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "session", label: "Session", defaultValue: "2026-27" },
        { key: "category", label: "Hostel Category", defaultValue: "Two Seater AC" },
        { key: "lodgingFee", label: "Room Rent", defaultValue: "INR 78,000" },
        { key: "messFee", label: "Mess Fee", defaultValue: "INR 44,000" },
        { key: "totalAnnual", label: "Total Annual", defaultValue: "INR 1,22,000" },
      ]}
    />
  );
}
