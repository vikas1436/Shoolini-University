import { DatabaseBackup } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "SDT-01", jobNo: "SYNC-ERP-902", sourceSystem: "myShoolini Admissions", targetModule: "eLOGiPay Billing", recordsSynced: 318, lastRun: "2026-12-23 09:30", status: "Completed" },
  { id: "SDT-02", jobNo: "SYNC-ERP-901", sourceSystem: "Academic Registrar DB", targetModule: "Student Ledger Master", recordsSynced: 1420, lastRun: "2026-12-22 18:15", status: "Completed" },
];

export default function StudentMasterDataTransferPage() {
  return (
    <ErpModuleView
      title="Student Master Data Transfer"
      category="Transaction"
      subtitle="Synchronize student admission master records from myShoolini into eLOGiPay."
      icon={DatabaseBackup}
      actionLabel="Run Data Transfer"
      csvFilename="student-master-data-transfer.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "jobNo", label: "Sync Job", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.jobNo}</span> },
        { key: "sourceSystem", label: "Source System", render: (r) => <span className="font-semibold text-slate-900">{r.sourceSystem}</span> },
        { key: "targetModule", label: "Target Module" },
        { key: "recordsSynced", label: "Synced", align: "right" },
        { key: "lastRun", label: "Timestamp" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "jobNo", label: "Sync Job ID", defaultValue: "SYNC-ERP-903" },
        { key: "sourceSystem", label: "Source System", defaultValue: "myShoolini Admissions" },
        { key: "targetModule", label: "Target Module", defaultValue: "eLOGiPay Billing" },
        { key: "recordsSynced", label: "Records Synced", type: "number", defaultValue: "120" },
        { key: "lastRun", label: "Timestamp", defaultValue: "2026-12-23 16:30" },
      ]}
    />
  );
}
