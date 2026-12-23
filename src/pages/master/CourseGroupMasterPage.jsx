import { Layers } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "CG-01", code: "ENGG", name: "Engineering & Technology", level: "UG / PG", department: "Faculty of Engineering", status: "Active" },
  { id: "CG-02", code: "BIOT", name: "Biotechnology & Life Sciences", level: "UG / PG / PhD", department: "Faculty of Applied Sciences", status: "Active" },
  { id: "CG-03", code: "MGMT", name: "Business Management & Commerce", level: "UG / PG", department: "School of Business Management", status: "Active" },
  { id: "CG-04", code: "PHRM", name: "Pharmaceutical Sciences", level: "UG / PG", department: "Faculty of Pharmacy", status: "Active" },
  { id: "CG-05", code: "LAWS", name: "Legal Sciences & Liberal Arts", level: "Integrated / UG", department: "School of Law", status: "Active" },
];

export default function CourseGroupMasterPage() {
  return (
    <ErpModuleView
      title="Course Group Master"
      category="Master"
      subtitle="Faculty streams & academic course groupings."
      icon={Layers}
      csvFilename="course-group-master.csv"
      actionLabel="Add Course Group"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Group Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Course Group", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "level", label: "Degree Level" },
        { key: "department", label: "Faculty / School" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Group Code", placeholder: "AGRI" },
        { key: "name", label: "Group Name", placeholder: "Agricultural Sciences" },
        { key: "level", label: "Degree Level", defaultValue: "UG / PG" },
        { key: "department", label: "Faculty / School", placeholder: "School of Agriculture" },
      ]}
    />
  );
}
