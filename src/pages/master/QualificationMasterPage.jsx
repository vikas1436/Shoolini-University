import { GraduationCap } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "QL-01", code: "10TH", name: "Matriculation / Class 10", boardType: "CBSE / ICSE / State", minPercent: "50%", status: "Active" },
  { id: "QL-02", code: "12TH", name: "Senior Secondary (10+2)", boardType: "CBSE / State Board", minPercent: "55%", status: "Active" },
  { id: "QL-03", code: "DIPL", name: "Polytechnic Diploma (3 Yr)", boardType: "Technical Board", minPercent: "50%", status: "Active" },
  { id: "QL-04", code: "GRAD", name: "Bachelor Degree (UG)", boardType: "UGC Recognized Univ.", minPercent: "50%", status: "Active" },
  { id: "QL-05", code: "PG", name: "Master Degree (PG)", boardType: "UGC Recognized Univ.", minPercent: "55%", status: "Active" },
];

export default function QualificationMasterPage() {
  return (
    <ErpModuleView
      title="Qualification Master"
      category="Master"
      subtitle="Prior academic eligibility levels & qualifying board requirements."
      icon={GraduationCap}
      csvFilename="qualification-master.csv"
      actionLabel="Add Qualification"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Qualification Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "boardType", label: "Recognized Board / Univ." },
        { key: "minPercent", label: "Min. Eligibility", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Code", placeholder: "MPHIL" },
        { key: "name", label: "Qualification Name", placeholder: "M.Phil / Pre-Doctoral" },
        { key: "boardType", label: "Board / Univ.", defaultValue: "UGC Recognized Univ." },
        { key: "minPercent", label: "Min. Eligibility", defaultValue: "55%" },
      ]}
    />
  );
}
