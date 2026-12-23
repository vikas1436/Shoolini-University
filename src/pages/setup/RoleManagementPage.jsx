import { Shield } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "ROL-01", code: "ACC-ADMIN", name: "Accounts Administrator", permissions: "All Masters, Receipts, Refunds, Reports", usersCount: 3, status: "Active" },
  { id: "ROL-02", code: "CASHIER", name: "Counter Cashier", permissions: "Offline Receipt, Day Book, Student Lookup", usersCount: 6, status: "Active" },
  { id: "ROL-03", code: "AUDITOR", name: "Finance Auditor", permissions: "Read-Only Reports & OB Audits", usersCount: 2, status: "Active" },
  { id: "ROL-04", code: "REGISTRAR", name: "Academic Registrar", permissions: "Student Master, TC, Class Promotion", usersCount: 4, status: "Active" },
];

export default function RoleManagementPage() {
  return (
    <ErpModuleView
      title="Role Management"
      category="Setup"
      subtitle="Define ERP access roles, module permissions & user assignments."
      icon={Shield}
      actionLabel="Create Role"
      csvFilename="role-management.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "code", label: "Role Code", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.code}</span> },
        { key: "name", label: "Role Title", render: (r) => <span className="font-semibold text-slate-900">{r.name}</span> },
        { key: "permissions", label: "Granted Permissions" },
        { key: "usersCount", label: "Users", align: "right" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "code", label: "Role Code", placeholder: "HOSTEL-MGR" },
        { key: "name", label: "Role Title", placeholder: "Hostel Manager" },
        { key: "permissions", label: "Permissions", defaultValue: "Hostel Master, Hostel Fee Generation" },
        { key: "usersCount", label: "Users Count", type: "number", defaultValue: "2" },
      ]}
    />
  );
}
