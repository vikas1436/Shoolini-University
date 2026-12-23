import { Briefcase } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "PR-01", code: "GOVT", name: "Government Service", category: "Public Sector", status: "Active" },
  { id: "PR-02", code: "PVT", name: "Private Sector / Corporate", category: "Corporate", status: "Active" },
  { id: "PR-03", code: "BIZ", name: "Self Employed / Business", category: "Entrepreneur", status: "Active" },
  { id: "PR-04", code: "DEF", name: "Defence / Armed Forces", category: "Defence Quota Eligible", status: "Active" },
  { id: "PR-05", code: "ACA", name: "Academic / University Staff", category: "Education", status: "Active" },
];

export default function ProfessionMasterPage() {
  return (
    <ErpModuleView
      title="Profession Master"
      category="Master"
      subtitle="Guardian occupation classifications for student admission records."
      icon={Briefcase}
      csvFilename="profession-master.csv"
      actionLabel="Add Profession"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Profession Title", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "category", label: "Sector Category" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Code", placeholder: "MED" },
        { key: "name", label: "Profession Title", placeholder: "Medical Practitioner" },
        { key: "category", label: "Sector Category", defaultValue: "Healthcare" },
      ]}
    />
  );
}
