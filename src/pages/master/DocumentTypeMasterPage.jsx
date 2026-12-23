import { FileCheck2 } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "DOC-01", code: "MARK-10", name: "10th Marksheet & Certificate", mandatory: "Yes", verifyStage: "Admission", status: "Active" },
  { id: "DOC-02", code: "MARK-12", name: "12th Marksheet & Passing Cert.", mandatory: "Yes", verifyStage: "Admission", status: "Active" },
  { id: "DOC-03", code: "MIGR", name: "Migration / Transfer Certificate", mandatory: "Yes", verifyStage: "Enrolment Lock", status: "Active" },
  { id: "DOC-04", code: "BON-HP", name: "Himachal Bonafide Certificate", mandatory: "Conditional", verifyStage: "Quota Check", status: "Active" },
  { id: "DOC-05", code: "AADHR", name: "Aadhaar / National ID Proof", mandatory: "Yes", verifyStage: "KYC", status: "Active" },
];

export default function DocumentTypeMasterPage() {
  return (
    <ErpModuleView
      title="Document Type Master"
      category="Master"
      subtitle="Required student verification documents for admission & clearance."
      icon={FileCheck2}
      csvFilename="document-type-master.csv"
      actionLabel="Add Document Type"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Doc Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Document Name", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "mandatory", label: "Mandatory" },
        { key: "verifyStage", label: "Verification Stage" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Doc Code", placeholder: "ANTI-RAG" },
        { key: "name", label: "Document Name", placeholder: "Anti-Ragging Affidavit" },
        { key: "mandatory", label: "Mandatory", type: "select", defaultValue: "Yes", options: ["Yes", "Conditional", "Optional"] },
        { key: "verifyStage", label: "Verification Stage", defaultValue: "Admission" },
      ]}
    />
  );
}
