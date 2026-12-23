import { Tags } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "FST-01", code: "ANN-GEN", name: "Annual Standard Fee Plan", installments: 2, lateFeeRule: "INR 100 / week after due date", status: "Active" },
  { id: "FST-02", code: "SEM-GEN", name: "Semester-Wise Billing Plan", installments: 2, lateFeeRule: "INR 150 / week after due date", status: "Active" },
  { id: "FST-03", code: "NRI-USD", name: "International / NRI Slab", installments: 1, lateFeeRule: "Grace 15 days", status: "Active" },
  { id: "FST-04", code: "PHD-RES", name: "Doctoral Research Billing", installments: 2, lateFeeRule: "Exempted for JRF", status: "Active" },
];

export default function FeeStructureTypePage() {
  return (
    <ErpModuleView
      title="Fee Structure Type"
      category="Setup"
      subtitle="Billing frequency templates, installment schedules & late-fee policies."
      icon={Tags}
      actionLabel="Add Structure Type"
      csvFilename="fee-structure-type.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Type Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Structure Type", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "installments", label: "Installments/Yr", align: "right" },
        { key: "lateFeeRule", label: "Late Fee Rule" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Type Code", placeholder: "ODL-QTR" },
        { key: "name", label: "Structure Type Name", placeholder: "Online Quarterly Plan" },
        { key: "installments", label: "Installments/Yr", type: "number", defaultValue: "4" },
        { key: "lateFeeRule", label: "Late Fee Rule", defaultValue: "INR 50 / week" },
      ]}
    />
  );
}
