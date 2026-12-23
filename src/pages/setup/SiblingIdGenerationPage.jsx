import { Users } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "SIB-01", siblingGroupId: "SIB-GRP-2026-01", primaryStudent: "Priya Thakur (GF/2024/0042)", siblingStudent: "Aryan Thakur (GF/2026/0078)", discountTier: "15% Sibling Concession", status: "Active" },
  { id: "SIB-02", siblingGroupId: "SIB-GRP-2025-14", primaryStudent: "Kabir Malhotra (GF/2022/0214)", siblingStudent: "Riya Malhotra (GF/2024/0391)", discountTier: "10% Sibling Concession", status: "Active" },
];

export default function SiblingIdGenerationPage() {
  return (
    <ErpModuleView
      title="Sibling Id Generation"
      category="Setup"
      subtitle="Link enrolled siblings under a shared family ID for automated fee concessions."
      icon={Users}
      actionLabel="Generate Sibling ID"
      csvFilename="sibling-id-generation.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "siblingGroupId", label: "Sibling Group ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.siblingGroupId}</span> },
        { key: "primaryStudent", label: "Primary Student", render: (r) => <span className="font-semibold text-slate-900">{r.primaryStudent}</span> },
        { key: "siblingStudent", label: "Linked Sibling" },
        { key: "discountTier", label: "Concession Eligibility" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "siblingGroupId", label: "Sibling Group ID", defaultValue: "SIB-GRP-2026-02" },
        { key: "primaryStudent", label: "Primary Student", placeholder: "Name (Enrolment No.)" },
        { key: "siblingStudent", label: "Linked Sibling", placeholder: "Name (Enrolment No.)" },
        { key: "discountTier", label: "Concession Tier", defaultValue: "15% Sibling Concession" },
      ]}
    />
  );
}
