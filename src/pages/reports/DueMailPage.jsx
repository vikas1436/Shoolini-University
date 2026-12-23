import { Mail } from "lucide-react";

import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "DM-01", batchId: "MAIL-DUE-26-12", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", email: "rohan.verma@shooliniuniversity.com", dueAmount: "INR 40,000", sentOn: "2026-12-22 11:15", status: "Completed" },
  { id: "DM-02", batchId: "MAIL-DUE-26-12", enrolmentNo: "GF/2025/0089", studentName: "Ananya Chauhan", email: "ananya.c@shooliniuniversity.com", dueAmount: "INR 25,000", sentOn: "2026-12-22 11:16", status: "Completed" },
  { id: "DM-03", batchId: "MAIL-DUE-26-12", enrolmentNo: "GF/2024/0512", studentName: "Mehak Kapoor", email: "mehak.k@shooliniuniversity.com", dueAmount: "INR 68,000", sentOn: "Scheduled", status: "Pending" },
];

export default function DueMailPage() {
  return (
    <ErpModuleView
      title="Due Mail"
      category="Reports"
      subtitle="Automated email dispatch queue & delivery log for student fee due statements."
      icon={Mail}
      actionLabel="Send Due Mail"
      csvFilename="due-mail-log.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "batchId", label: "Batch ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.batchId}</span> },
        { key: "enrolmentNo", label: "Enrolment", render: (r) => <span className="font-mono">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "email", label: "Recipient Email" },
        { key: "dueAmount", label: "Due Notice", align: "right" },
        { key: "sentOn", label: "Sent On" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "batchId", label: "Batch ID", defaultValue: "MAIL-DUE-26-13" },
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Aarav Sharma" },
        { key: "email", label: "Email Address", type: "email", placeholder: "student@shooliniuniversity.com" },
        { key: "dueAmount", label: "Due Amount", defaultValue: "INR 10,000" },
        { key: "sentOn", label: "Timestamp", defaultValue: "2026-12-23 16:30" },
      ]}
    />
  );
}
