import { BedDouble } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "HM-01", code: "HST-B1", name: "Vivekananda Boys Hostel", wingType: "Boys", capacity: 320, occupied: 298, warden: "Mr. R.K. Thakur", status: "Active" },
  { id: "HM-02", code: "HST-G1", name: "Sarojini Girls Residency", wingType: "Girls", capacity: 280, occupied: 266, warden: "Dr. Meenakshi Sharma", status: "Active" },
  { id: "HM-03", code: "HST-G2", name: "Kalpana Chawla Hostel", wingType: "Girls", capacity: 240, occupied: 221, warden: "Ms. Anita Verma", status: "Active" },
  { id: "HM-04", code: "HST-B2", name: "Tagore International Wing", wingType: "Boys", capacity: 160, occupied: 144, warden: "Mr. Suresh Chauhan", status: "Active" },
];

export default function HostelMasterPage() {
  return (
    <ErpModuleView
      title="Hostel Master"
      category="Hostel"
      subtitle="Campus residential hostels, wing capacities & assigned chief wardens."
      icon={BedDouble}
      actionLabel="Add Hostel"
      csvFilename="hostel-master.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Hostel Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Hostel Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "wingType", label: "Wing" },
        { key: "warden", label: "Warden" },
        { key: "capacity", label: "Capacity", align: "right" },
        { key: "occupied", label: "Occupied", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Hostel Code", placeholder: "HST-B3" },
        { key: "name", label: "Hostel Name", placeholder: "Aryabhatta Boys Hostel" },
        { key: "wingType", label: "Wing Type", type: "select", defaultValue: "Boys", options: ["Boys", "Girls"] },
        { key: "warden", label: "Warden Name", placeholder: "Warden Name" },
        { key: "capacity", label: "Bed Capacity", type: "number", defaultValue: "180" },
        { key: "occupied", label: "Occupied Beds", type: "number", defaultValue: "0" },
      ]}
    />
  );
}
