import { BedDouble } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "HFG-01", batchNo: "HST-DEM-26-B1", hostelName: "Vivekananda Boys Hostel", roomType: "2-Seater Attached", occupants: 142, totalBilled: "INR 1,27,80,000", status: "Completed" },
  { id: "HFG-02", batchNo: "HST-DEM-26-G1", hostelName: "Sarojini Girls Hostel", roomType: "2-Seater AC", occupants: 118, totalBilled: "INR 1,29,80,000", status: "Completed" },
  { id: "HFG-03", batchNo: "HST-DEM-26-G2", hostelName: "Kalpana Chawla Residency", roomType: "3-Seater Non-AC", occupants: 160, totalBilled: "INR 1,18,40,000", status: "Pending" },
];

export default function HostelFeeGenerationPage() {
  return (
    <ErpModuleView
      title="Hostel Fee Generation"
      category="Transaction"
      subtitle="Generate hostel accommodation & mess fee demands per hostel wing."
      icon={BedDouble}
      actionLabel="Generate Hostel Demand"
      csvFilename="hostel-fee-generation.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchNo", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchNo}</span> },
        { key: "hostelName", label: "Hostel Name", render: (r) => <span className="font-semibold text-slate-900">{r.hostelName}</span> },
        { key: "roomType", label: "Category" },
        { key: "occupants", label: "Occupants", align: "right" },
        { key: "totalBilled", label: "Total Demand", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchNo", label: "Batch ID", defaultValue: "HST-DEM-26-B2" },
        { key: "hostelName", label: "Hostel Name", defaultValue: "Tagore Boys Residency" },
        { key: "roomType", label: "Category", defaultValue: "3-Seater Standard" },
        { key: "occupants", label: "Occupants", type: "number", defaultValue: "96" },
        { key: "totalBilled", label: "Total Demand", defaultValue: "INR 71,04,000" },
      ]}
    />
  );
}
