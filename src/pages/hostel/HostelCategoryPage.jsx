import { Layers } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "HC-01", code: "CAT-1S-AC", name: "Single Seater (AC Attached)", occupancy: 1, amenities: "AC, Study Desk, Wi-Fi, Laundry", status: "Active" },
  { id: "HC-02", code: "CAT-2S-ATT", name: "Two Seater (Attached Bath)", occupancy: 2, amenities: "Heater, Study Desk, Wi-Fi", status: "Active" },
  { id: "HC-03", code: "CAT-3S-STD", name: "Three Seater (Standard)", occupancy: 3, amenities: "Common Bath, Wi-Fi, Mess", status: "Active" },
  { id: "HC-04", code: "CAT-4S-DOR", name: "Four Seater Dormitory", occupancy: 4, amenities: "Bunk Bed, Locker, Wi-Fi", status: "Active" },
];

export default function HostelCategoryPage() {
  return (
    <ErpModuleView
      title="Hostel Category"
      category="Hostel"
      subtitle="Room occupancy categories, AC/non-AC configurations & included amenities."
      icon={Layers}
      actionLabel="Add Room Category"
      csvFilename="hostel-category.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Category Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Room Category", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "occupancy", label: "Beds / Room", align: "right" },
        { key: "amenities", label: "Amenities" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Category Code", placeholder: "CAT-2S-AC" },
        { key: "name", label: "Room Category", placeholder: "Two Seater AC" },
        { key: "occupancy", label: "Beds / Room", type: "number", defaultValue: "2" },
        { key: "amenities", label: "Amenities", defaultValue: "AC, Attached Bath, Wi-Fi" },
      ]}
    />
  );
}
