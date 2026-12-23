import { Route } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "VRM-01", routeCode: "RT-01", routeName: "Solan Bus Stand - Shoolini Campus", vehicleNo: "HP-14-C-4102", allocatedSeats: "44 / 48", status: "Active" },
  { id: "VRM-02", routeCode: "RT-02", routeName: "Shimla ISBT - Bajhol Campus", vehicleNo: "HP-14-C-4119", allocatedSeats: "39 / 42", status: "Active" },
  { id: "VRM-03", routeCode: "RT-03", routeName: "Kalka / Parwanoo - Shoolini Campus", vehicleNo: "HP-14-C-4205", allocatedSeats: "36 / 40", status: "Active" },
  { id: "VRM-04", routeCode: "RT-04", routeName: "Kumarhatti / Barog - Campus Shuttle", vehicleNo: "HP-14-C-4090", allocatedSeats: "28 / 32", status: "Active" },
];

export default function VehicleRouteMappingPage() {
  return (
    <ErpModuleView
      title="Vehicle-Route Mapping"
      category="Transport"
      subtitle="Assign buses to active corridors & track live seat occupancy."
      icon={Route}
      actionLabel="Map Vehicle to Route"
      csvFilename="vehicle-route-mapping.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "routeCode", label: "Route", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.routeCode}</span> },
        { key: "routeName", label: "Corridor", render: (r) => <span className="font-semibold text-slate-900">{r.routeName}</span> },
        { key: "vehicleNo", label: "Mapped Vehicle", render: (r) => <span className="font-mono">{r.vehicleNo}</span> },
        { key: "allocatedSeats", label: "Occupancy", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "routeCode", label: "Route Code", defaultValue: "RT-05" },
        { key: "routeName", label: "Route Corridor", placeholder: "Panchkula - Campus" },
        { key: "vehicleNo", label: "Vehicle Reg No.", placeholder: "HP-14-C-4310" },
        { key: "allocatedSeats", label: "Occupancy", defaultValue: "0 / 42" },
      ]}
    />
  );
}
