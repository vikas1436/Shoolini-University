import { BookText } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "SUB-01", code: "CSU-401", name: "Deep Learning & Neural Nets", course: "B.Tech CSE", credits: 4, type: "Core", status: "Active" },
  { id: "SUB-02", code: "BIO-204", name: "Molecular Genetics Lab", course: "B.Sc. Biotech", credits: 3, type: "Practical", status: "Active" },
  { id: "SUB-03", code: "MGT-512", name: "Corporate Financial Modeling", course: "MBA", credits: 4, type: "Elective", status: "Active" },
  { id: "SUB-04", code: "PHM-108", name: "Pharmaceutical Chemistry II", course: "B.Pharm", credits: 4, type: "Core", status: "Active" },
  { id: "SUB-05", code: "LAW-305", name: "Constitutional Law I", course: "BA LLB", credits: 4, type: "Core", status: "Active" },
];

export default function SubjectMasterPage() {
  return (
    <ErpModuleView
      title="Subject Master"
      category="Master"
      subtitle="Curriculum subjects, paper codes, credit weights & course mapping."
      icon={BookText}
      csvFilename="subject-master.csv"
      actionLabel="Add Subject"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Subject Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Subject Title", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "course", label: "Course" },
        { key: "type", label: "Category" },
        { key: "credits", label: "Credits", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Subject Code", placeholder: "CSU-409" },
        { key: "name", label: "Subject Title", placeholder: "Cloud Architecture" },
        { key: "course", label: "Course", defaultValue: "B.Tech CSE" },
        { key: "type", label: "Category", type: "select", defaultValue: "Core", options: ["Core", "Elective", "Practical", "Audit"] },
        { key: "credits", label: "Credits", type: "number", defaultValue: "4" },
      ]}
    />
  );
}
