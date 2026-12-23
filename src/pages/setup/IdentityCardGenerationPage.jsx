import { IdCard } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "IDC-01", cardNo: "ID-2024-0001", enrolmentNo: "GF/2024/0001", studentName: "Aarav Sharma", program: "B.Tech CSE", validTill: "2028-06-30", printStatus: "Issued", status: "Completed" },
  { id: "IDC-02", cardNo: "ID-2025-0089", enrolmentNo: "GF/2025/0089", studentName: "Ananya Chauhan", program: "B.Pharm", validTill: "2029-06-30", printStatus: "Ready to Print", status: "Pending" },
];

export default function IdentityCardGenerationPage() {
  return (
    <ErpModuleView
      title="Identity Card Generation"
      category="Setup"
      subtitle="Generate RFID/barcode student identity cards with validity & print status."
      icon={IdCard}
      actionLabel="Generate ID Card"
      csvFilename="identity-card-generation.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "cardNo", label: "Card Serial", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.cardNo}</span> },
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "program", label: "Program" },
        { key: "validTill", label: "Valid Till" },
        { key: "printStatus", label: "Print State" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "cardNo", label: "Card Serial", defaultValue: "ID-2026-0101" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2026/0101" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "program", label: "Program", defaultValue: "B.Tech CSE" },
        { key: "validTill", label: "Valid Till", type: "date", defaultValue: "2030-06-30" },
        { key: "printStatus", label: "Print State", type: "select", defaultValue: "Issued", options: ["Issued", "Ready to Print"] },
      ]}
    />
  );
}
