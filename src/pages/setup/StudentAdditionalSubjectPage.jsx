import { BookPlus } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "SAS-01", enrolmentNo: "GF/2024/0001", studentName: "Aarav Sharma", subjectCode: "CSU-499", subjectName: "Generative AI Capstone", extraFee: "INR 4,000", status: "Approved" },
  { id: "SAS-02", enrolmentNo: "GF/2024/0042", studentName: "Priya Thakur", subjectCode: "BIO-310", subjectName: "Bioinformatics Minor", extraFee: "INR 3,500", status: "Approved" },
];

export default function StudentAdditionalSubjectPage() {
  return (
    <ErpModuleView
      title="Student Additional Subject"
      category="Setup"
      subtitle="Enroll students in minor electives, backlog papers, or add-on credit courses."
      icon={BookPlus}
      actionLabel="Map Additional Subject"
      csvFilename="student-additional-subject.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "subjectCode", label: "Subject Code", render: (r) => <span className="font-mono">{r.subjectCode}</span> },
        { key: "subjectName", label: "Subject Title" },
        { key: "extraFee", label: "Add-on Fee", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "enrolmentNo", label: "Enrolment No.", placeholder: "GF/2024/0001" },
        { key: "studentName", label: "Student Name", placeholder: "Student Name" },
        { key: "subjectCode", label: "Subject Code", placeholder: "CSU-415" },
        { key: "subjectName", label: "Subject Name", placeholder: "Prompt Engineering Lab" },
        { key: "extraFee", label: "Add-on Fee", defaultValue: "INR 3,000" },
        { key: "status", label: "Status", type: "select", defaultValue: "Approved", options: ["Approved", "Pending"] },
      ]}
    />
  );
}
