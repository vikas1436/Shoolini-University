import { ShieldCheck } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "QT-01", code: "GEN", name: "General / All India Merit", seatShare: "60%", feeConcession: "Standard", status: "Active" },
  { id: "QT-02", code: "HP-DOM", name: "Himachal Pradesh Domicile", seatShare: "25%", feeConcession: "HP Quota Applicable", status: "Active" },
  { id: "QT-03", code: "DEF-WAR", name: "Defence / Martyrs Ward", seatShare: "5%", feeConcession: "25% Waiver", status: "Active" },
  { id: "QT-04", code: "SPRT", name: "Sports Quota", seatShare: "5%", feeConcession: "Up to 50%", status: "Active" },
  { id: "QT-05", code: "NRI", name: "NRI / International Quota", seatShare: "5%", feeConcession: "USD Slab", status: "Active" },
];

export default function QuotaMasterPage() {
  return (
    <ErpModuleView
      title="Quota Master"
      category="Master"
      subtitle="Admission reservation categories, seat percentages & fee slab rules."
      icon={ShieldCheck}
      csvFilename="quota-master.csv"
      actionLabel="Add Quota"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Quota Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Quota Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "seatShare", label: "Seat Share" },
        { key: "feeConcession", label: "Fee Policy" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Quota Code", placeholder: "EWS" },
        { key: "name", label: "Quota Name", placeholder: "Economically Weaker Section" },
        { key: "seatShare", label: "Seat Share", defaultValue: "10%" },
        { key: "feeConcession", label: "Fee Policy", defaultValue: "Scholarship Eligible" },
      ]}
    />
  );
}
