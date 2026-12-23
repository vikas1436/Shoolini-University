import { MapPin } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "STP-01", code: "ST-SLN-01", name: "Solan Mall Road", route: "RT-01", pickupTime: "08:05 AM", status: "Active" },
  { id: "STP-02", code: "ST-SLN-02", name: "Oachghat Chowk", route: "RT-01", pickupTime: "08:25 AM", status: "Active" },
  { id: "STP-03", code: "ST-SHM-01", name: "Shimla Victory Tunnel", route: "RT-02", pickupTime: "07:15 AM", status: "Active" },
  { id: "STP-04", code: "ST-KLK-01", name: "Parwanoo Barrier", route: "RT-03", pickupTime: "07:20 AM", status: "Active" },
  { id: "STP-05", code: "ST-BRG-01", name: "Kumarhatti Bypass", route: "RT-04", pickupTime: "08:10 AM", status: "Active" },
];

export default function StoppageMasterPage() {
  return (
    <ErpModuleView
      title="Stoppage Master"
      category="Transport"
      subtitle="Bus pickup/drop stops, scheduled arrival timings & route assignments."
      icon={MapPin}
      actionLabel="Add Stoppage"
      csvFilename="stoppage-master.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Stop Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Stoppage Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "route", label: "Route" },
        { key: "pickupTime", label: "Pickup Time" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Stop Code", placeholder: "ST-SLN-03" },
        { key: "name", label: "Stoppage Name", placeholder: "Saproon Chowk" },
        { key: "route", label: "Route Code", defaultValue: "RT-01" },
        { key: "pickupTime", label: "Pickup Time", defaultValue: "08:15 AM" },
      ]}
    />
  );
}
