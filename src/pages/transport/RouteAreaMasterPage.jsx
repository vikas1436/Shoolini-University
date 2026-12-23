import { MapPinned } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "RA-01", code: "RT-01", name: "Solan Bus Stand - Shoolini Campus", distanceKm: "14 km", zone: "Solan Zone", status: "Active" },
  { id: "RA-02", code: "RT-02", name: "Shimla ISBT - Bajhol Campus", distanceKm: "52 km", zone: "Shimla Zone", status: "Active" },
  { id: "RA-03", code: "RT-03", name: "Kalka / Parwanoo - Shoolini Campus", distanceKm: "58 km", zone: "Kalka Highway", status: "Active" },
  { id: "RA-04", code: "RT-04", name: "Kumarhatti / Barog - Campus Shuttle", distanceKm: "18 km", zone: "Barog Zone", status: "Active" },
];

export default function RouteAreaMasterPage() {
  return (
    <ErpModuleView
      title="Route/Area Master"
      category="Transport"
      subtitle="Define campus bus corridors, distance slabs & pickup zones."
      icon={MapPinned}
      actionLabel="Add Route / Area"
      csvFilename="route-area-master.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Route Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Route / Area Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "zone", label: "Zone" },
        { key: "distanceKm", label: "One-way Distance", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Route Code", placeholder: "RT-05" },
        { key: "name", label: "Route Corridor", placeholder: "Panchkula - Pinjore - Campus" },
        { key: "zone", label: "Zone", defaultValue: "Tricity Zone" },
        { key: "distanceKm", label: "Distance", defaultValue: "68 km" },
      ]}
    />
  );
}
