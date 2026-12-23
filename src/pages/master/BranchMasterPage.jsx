import { GitBranch } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "BR-01", code: "CSE-AI", name: "Computer Science (AI & ML)", course: "B.Tech", intake: 180, status: "Active" },
  { id: "BR-02", code: "CSE-DS", name: "Computer Science (Data Science)", course: "B.Tech", intake: 120, status: "Active" },
  { id: "BR-03", code: "BIOTECH", name: "Biotechnology Research", course: "B.Sc. (Hons)", intake: 90, status: "Active" },
  { id: "BR-04", code: "FIN-ANL", name: "Finance & Analytics", course: "MBA", intake: 60, status: "Active" },
  { id: "BR-05", code: "MECH", name: "Mechanical Engineering", course: "B.Tech", intake: 60, status: "Active" },
];

export default function BranchMasterPage() {
  return (
    <ErpModuleView
      title="Branch Master"
      category="Master"
      subtitle="Specializations, academic branches & approved seat intake."
      icon={GitBranch}
      csvFilename="branch-master.csv"
      actionLabel="Add Branch"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Branch Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Branch / Specialization", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "course", label: "Parent Course" },
        { key: "intake", label: "Seat Intake", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Branch Code", placeholder: "CSE-CYB" },
        { key: "name", label: "Branch Name", placeholder: "Cyber Security" },
        { key: "course", label: "Parent Course", defaultValue: "B.Tech" },
        { key: "intake", label: "Seat Intake", type: "number", defaultValue: "60" },
      ]}
    />
  );
}
