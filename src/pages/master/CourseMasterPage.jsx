import { BookOpen } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "CRS-01", code: "BTECH", name: "Bachelor of Technology (B.Tech)", group: "Engineering & Technology", duration: "4 Years", semesters: 8, status: "Active" },
  { id: "CRS-02", code: "BSCBT", name: "B.Sc. (Hons) Biotechnology", group: "Biotechnology & Life Sciences", duration: "4 Years", semesters: 8, status: "Active" },
  { id: "CRS-03", code: "MBA", name: "Master of Business Administration", group: "Business Management & Commerce", duration: "2 Years", semesters: 4, status: "Active" },
  { id: "CRS-04", code: "BPHRM", name: "Bachelor of Pharmacy (B.Pharm)", group: "Pharmaceutical Sciences", duration: "4 Years", semesters: 8, status: "Active" },
  { id: "CRS-05", code: "BALLB", name: "BA LLB (Hons)", group: "Legal Sciences & Liberal Arts", duration: "5 Years", semesters: 10, status: "Active" },
];

export default function CourseMasterPage() {
  return (
    <ErpModuleView
      title="Course Master"
      category="Master"
      subtitle="Degree programs, course codes, duration & semester count."
      icon={BookOpen}
      csvFilename="course-master.csv"
      actionLabel="Add Course"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Course Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Course Title", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "group", label: "Course Group" },
        { key: "duration", label: "Duration" },
        { key: "semesters", label: "Semesters", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Course Code", placeholder: "MCA" },
        { key: "name", label: "Course Title", placeholder: "Master of Computer Applications" },
        { key: "group", label: "Course Group", defaultValue: "Engineering & Technology" },
        { key: "duration", label: "Duration", defaultValue: "2 Years" },
        { key: "semesters", label: "Semesters", type: "number", defaultValue: "4" },
      ]}
    />
  );
}
