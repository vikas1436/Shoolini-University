import { Droplets } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "BG-01", code: "O+", name: "O Positive", rhFactor: "Positive", donorsCount: 1240, status: "Active" },
  { id: "BG-02", code: "A+", name: "A Positive", rhFactor: "Positive", donorsCount: 980, status: "Active" },
  { id: "BG-03", code: "B+", name: "B Positive", rhFactor: "Positive", donorsCount: 1120, status: "Active" },
  { id: "BG-04", code: "AB+", name: "AB Positive", rhFactor: "Positive", donorsCount: 310, status: "Active" },
  { id: "BG-05", code: "O-", name: "O Negative", rhFactor: "Negative", donorsCount: 145, status: "Active" },
  { id: "BG-06", code: "B-", name: "B Negative", rhFactor: "Negative", donorsCount: 92, status: "Active" },
];

export default function BloodGroupMasterPage() {
  return (
    <ErpModuleView
      title="Blood Group Master"
      category="Master"
      subtitle="Standard blood group codes for student health cards & emergency records."
      icon={Droplets}
      csvFilename="blood-group-master.csv"
      actionLabel="Add Blood Group"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Group Code", render: (r) => <span className="font-mono font-bold text-rose-600">{r.code}</span> },
        { key: "name", label: "Blood Group", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "rhFactor", label: "Rh Factor" },
        { key: "donorsCount", label: "Mapped Students", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Code", placeholder: "A-" },
        { key: "name", label: "Blood Group Name", placeholder: "A Negative" },
        { key: "rhFactor", label: "Rh Factor", type: "select", defaultValue: "Negative", options: ["Positive", "Negative"] },
        { key: "donorsCount", label: "Mapped Students", type: "number", defaultValue: "0" },
      ]}
    />
  );
}
