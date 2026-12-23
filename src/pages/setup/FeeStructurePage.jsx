import { Layers } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "FS-01", code: "BTECH-2026", program: "B.Tech CSE (AI & ML)", structureType: "Annual Package", tuition: "INR 1,35,000", examLab: "INR 10,000", totalFee: "INR 1,45,000", status: "Active" },
  { id: "FS-02", code: "MBA-2026", program: "MBA Finance & Analytics", structureType: "Semester Wise", tuition: "INR 1,70,000", examLab: "INR 12,000", totalFee: "INR 1,82,000", status: "Active" },
  { id: "FS-03", code: "BSCBT-2026", program: "B.Sc. (Hons) Biotechnology", structureType: "Annual Package", tuition: "INR 1,18,000", examLab: "INR 10,000", totalFee: "INR 1,28,000", status: "Active" },
  { id: "FS-04", code: "BPHRM-2026", program: "B.Pharm", structureType: "Annual Package", tuition: "INR 1,24,000", examLab: "INR 12,000", totalFee: "INR 1,36,000", status: "Active" },
];

export default function FeeStructurePage() {
  return (
    <ErpModuleView
      title="Fee Structure"
      category="Setup"
      subtitle="Program-wise tuition, lab, and annual fee structure blueprints."
      icon={Layers}
      actionLabel="Add Fee Structure"
      csvFilename="fee-structure.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Plan Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "program", label: "Program", render: (r) => <span className="font-semibold text-slate-900">{r.program}</span> },
        { key: "structureType", label: "Type" },
        { key: "tuition", label: "Tuition", align: "right" },
        { key: "examLab", label: "Exam & Lab", align: "right" },
        { key: "totalFee", label: "Total Annual", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Plan Code", placeholder: "BALLB-2026" },
        { key: "program", label: "Program", placeholder: "BA LLB (Hons)" },
        { key: "structureType", label: "Structure Type", type: "select", defaultValue: "Annual Package", options: ["Annual Package", "Semester Wise", "NRI Slab"] },
        { key: "tuition", label: "Tuition Fee", defaultValue: "INR 1,40,000" },
        { key: "examLab", label: "Exam & Lab", defaultValue: "INR 14,000" },
        { key: "totalFee", label: "Total Annual", defaultValue: "INR 1,54,000" },
      ]}
    />
  );
}
