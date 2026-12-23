import { Bus } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "TFG-01", batchNo: "TRN-DEM-SOLAN", route: "Solan Bus Stand - Shoolini Campus", riders: 44, perStudent: "INR 18,500", totalBilled: "INR 8,14,000", status: "Completed" },
  { id: "TFG-02", batchNo: "TRN-DEM-SHIMLA", route: "Shimla ISBT - Bajhol Campus", riders: 39, perStudent: "INR 29,000", totalBilled: "INR 11,31,000", status: "Completed" },
  { id: "TFG-03", batchNo: "TRN-DEM-KALKA", route: "Kalka / Parwanoo - Shoolini Campus", riders: 36, perStudent: "INR 32,500", totalBilled: "INR 11,70,000", status: "Pending" },
];

export default function TransportFeeGenerationPage() {
  return (
    <ErpModuleView
      title="Transport Fee Generation"
      category="Transaction"
      subtitle="Bill route-wise annual/semester transport fees for bus pass holders."
      icon={Bus}
      actionLabel="Generate Transport Demand"
      csvFilename="transport-fee-generation.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchNo", label: "Demand ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchNo}</span> },
        { key: "route", label: "Route Corridor", render: (r) => <span className="font-semibold text-slate-900">{r.route}</span> },
        { key: "riders", label: "Pass Holders", align: "right" },
        { key: "perStudent", label: "Slab Rate", align: "right" },
        { key: "totalBilled", label: "Total Billed", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchNo", label: "Demand ID", defaultValue: "TRN-DEM-BAROG" },
        { key: "route", label: "Route Corridor", defaultValue: "Kumarhatti / Barog - Campus Shuttle" },
        { key: "riders", label: "Pass Holders", type: "number", defaultValue: "28" },
        { key: "perStudent", label: "Slab Rate", defaultValue: "INR 14,000" },
        { key: "totalBilled", label: "Total Billed", defaultValue: "INR 3,92,000" },
      ]}
    />
  );
}
