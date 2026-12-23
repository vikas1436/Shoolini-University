import { Globe2 } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "REL-01", code: "HIN", name: "Hinduism", minorityFlag: "No", status: "Active" },
  { id: "REL-02", code: "SIK", name: "Sikhism", minorityFlag: "Yes", status: "Active" },
  { id: "REL-03", code: "ISL", name: "Islam", minorityFlag: "Yes", status: "Active" },
  { id: "REL-04", code: "CHR", name: "Christianity", minorityFlag: "Yes", status: "Active" },
  { id: "REL-05", code: "BUD", name: "Buddhism", minorityFlag: "Yes", status: "Active" },
  { id: "REL-06", code: "JAI", name: "Jainism", minorityFlag: "Yes", status: "Active" },
];

export default function ReligionMasterPage() {
  return (
    <ErpModuleView
      title="Religion Master"
      category="Master"
      subtitle="Demographic religion master codes for UGC & statutory reporting."
      icon={Globe2}
      csvFilename="religion-master.csv"
      actionLabel="Add Religion"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Religion Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "minorityFlag", label: "Minority Scholarship Eligible" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Code", placeholder: "OTH" },
        { key: "name", label: "Religion Name", placeholder: "Other / Prefer Not to Say" },
        { key: "minorityFlag", label: "Minority Eligible", type: "select", defaultValue: "No", options: ["No", "Yes"] },
      ]}
    />
  );
}
