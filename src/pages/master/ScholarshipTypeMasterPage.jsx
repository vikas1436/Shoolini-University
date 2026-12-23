import { Award } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "ST-01", code: "MERIT-25", name: "Merit Academic (25%)", basis: "90%+ in Qualifying Exam", maxCap: "INR 35,000", status: "Active" },
  { id: "ST-02", code: "CHANC-50", name: "Chancellor Scholarship", basis: "Top 2% Entrance Rank", maxCap: "INR 65,000", status: "Active" },
  { id: "ST-03", code: "HP-DOM", name: "Himachal Domicile Grant", basis: "Bonafide HP Resident", maxCap: "INR 20,000", status: "Active" },
  { id: "ST-04", code: "JRF-RES", name: "JRF Research Fellowship", basis: "NET / GATE / PhD Grant", maxCap: "INR 50,000", status: "Active" },
  { id: "ST-05", code: "SPT-EXL", name: "Sports Excellence Award", basis: "National / State Medal", maxCap: "INR 40,000", status: "Active" },
];

export default function ScholarshipTypeMasterPage() {
  return (
    <ErpModuleView
      title="Scholarship Type Master"
      category="Master"
      subtitle="Defined scholarship categories, eligibility criteria & ceiling caps."
      icon={Award}
      csvFilename="scholarship-type-master.csv"
      actionLabel="Add Scholarship Type"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Scholarship Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "basis", label: "Eligibility Criteria" },
        { key: "maxCap", label: "Max Cap", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Type Code", placeholder: "SIB-15" },
        { key: "name", label: "Scholarship Name", placeholder: "Sibling Support (15%)" },
        { key: "basis", label: "Eligibility Criteria", placeholder: "Sibling enrolled at Shoolini" },
        { key: "maxCap", label: "Max Cap", defaultValue: "INR 25,000" },
      ]}
    />
  );
}
