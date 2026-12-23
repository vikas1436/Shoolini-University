import { Bus } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "VH-01", regNo: "HP-14-C-4102", model: "Tata Starbus 48S", capacity: 48, driver: "Baldev Singh", fitnessValid: "2027-08-15", status: "Active" },
  { id: "VH-02", regNo: "HP-14-C-4119", model: "SML Isuzu Executive", capacity: 42, driver: "Ramesh Kumar", fitnessValid: "2027-05-20", status: "Active" },
  { id: "VH-03", regNo: "HP-14-C-4205", model: "Ashok Leyland Lynx", capacity: 40, driver: "Surinder Pal", fitnessValid: "2027-11-01", status: "Active" },
  { id: "VH-04", regNo: "HP-14-C-4090", model: "Force Traveller 32", capacity: 32, driver: "Harish Sharma", fitnessValid: "2027-03-10", status: "Active" },
];

export default function VehicleMasterPage() {
  return (
    <ErpModuleView
      title="Vehicle Master"
      category="Transport"
      subtitle="University bus fleet registration numbers, seating capacity & driver details."
      icon={Bus}
      actionLabel="Add Vehicle"
      csvFilename="vehicle-master.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "regNo", label: "Registration No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.regNo}</span> },
        { key: "model", label: "Vehicle Model", render: (r) => <span className="font-semibold text-slate-900">{r.model}</span> },
        { key: "driver", label: "Assigned Driver" },
        { key: "capacity", label: "Seats", align: "right" },
        { key: "fitnessValid", label: "Fitness Valid Till" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "regNo", label: "Registration No.", placeholder: "HP-14-C-4310" },
        { key: "model", label: "Vehicle Model", defaultValue: "Tata Starbus Ultra" },
        { key: "driver", label: "Driver Name", placeholder: "Driver Name" },
        { key: "capacity", label: "Seating Capacity", type: "number", defaultValue: "42" },
        { key: "fitnessValid", label: "Fitness Valid Till", type: "date", defaultValue: "2028-01-01" },
      ]}
    />
  );
}
