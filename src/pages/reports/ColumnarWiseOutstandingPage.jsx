import { Columns3 } from "lucide-react";

import ReportView from "../../components/ReportView";
import { formatINR } from "../../data/portalData";

const ROWS = [
  { id: "COL-01", enrolmentNo: "GF/2024/0001", studentName: "Aarav Sharma", tuitionDue: 10000, hostelDue: 0, transportDue: 0, examDue: 0, totalDue: 10000 },
  { id: "COL-02", enrolmentNo: "GF/2023/0118", studentName: "Rohan Verma", tuitionDue: 32000, hostelDue: 8000, transportDue: 0, examDue: 0, totalDue: 40000 },
  { id: "COL-03", enrolmentNo: "GF/2025/0089", studentName: "Ananya Chauhan", tuitionDue: 15000, hostelDue: 0, transportDue: 6500, examDue: 3500, totalDue: 25000 },
  { id: "COL-04", enrolmentNo: "GF/2024/0310", studentName: "Sneha Rana", tuitionDue: 16000, hostelDue: 0, transportDue: 0, examDue: 0, totalDue: 16000 },
];

export default function ColumnarWiseOutstandingPage() {
  return (
    <ReportView
      title="Columnar Wise Outstanding"
      subtitle="Multi-column fee-head breakdown (Tuition, Hostel, Transport, Exam) per student."
      icon={Columns3}
      badge="Reports"
      csvFilename="columnar-wise-outstanding.csv"
      summaryCards={[
        { label: "Tuition Due", value: formatINR(ROWS.reduce((s, r) => s + r.tuitionDue, 0)), hint: "Across listed students" },
        { label: "Hostel Due", value: formatINR(ROWS.reduce((s, r) => s + r.hostelDue, 0)), hint: "Accommodation dues" },
        { label: "Transport & Exam", value: formatINR(ROWS.reduce((s, r) => s + r.transportDue + r.examDue, 0)), hint: "Ancillary fee heads" },
        { label: "Grand Total", value: formatINR(ROWS.reduce((s, r) => s + r.totalDue, 0)), hint: "Total columnar balance" },
      ]}
      columns={[
        { key: "enrolmentNo", label: "Enrolment No.", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.enrolmentNo}</span> },
        { key: "studentName", label: "Student Name", render: (r) => <span className="font-semibold text-slate-900">{r.studentName}</span> },
        { key: "tuitionDue", label: "Tuition Due", align: "right", render: (r) => formatINR(r.tuitionDue) },
        { key: "hostelDue", label: "Hostel Due", align: "right", render: (r) => formatINR(r.hostelDue) },
        { key: "transportDue", label: "Transport Due", align: "right", render: (r) => formatINR(r.transportDue) },
        { key: "examDue", label: "Exam Due", align: "right", render: (r) => formatINR(r.examDue) },
        { key: "totalDue", label: "Total Due", align: "right", render: (r) => <span className="font-bold text-orange-600">{formatINR(r.totalDue)}</span> },
      ]}
      rows={ROWS}
    />
  );
}
