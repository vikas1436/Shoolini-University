import {
  BarChart3,
  BedDouble,
  Bus,
  CreditCard,
  Database,
  Settings2,
} from "lucide-react";

export const MENU_CATEGORIES = [
  {
    id: "master",
    order: 1,
    label: "Master",
    basePath: "/master",
    icon: Database,
    accent: "from-blue-600 to-indigo-600",
    badgeTone: "bg-blue-50 text-blue-700 ring-blue-200/80",
    description:
      "Core university masters, academic taxonomies & bulk Excel upload utilities.",
    modules: [
      { label: "Institution Master", path: "/master/institution-master" },
      { label: "Course Group Master", path: "/master/course-group-master" },
      { label: "Course Master", path: "/master/course-master" },
      { label: "Branch Master", path: "/master/branch-master" },
      { label: "Profession Master", path: "/master/profession-master" },
      { label: "Qualification Master", path: "/master/qualification-master" },
      { label: "Quota Master", path: "/master/quota-master" },
      {
        label: "Scholarship Type Master",
        path: "/master/scholarship-type-master",
      },
      { label: "Subject Master", path: "/master/subject-master" },
      { label: "Document Type Master", path: "/master/document-type-master" },
      { label: "Session Master", path: "/master/session-master" },
      { label: "Semester Master", path: "/master/semester-master" },
      {
        label: "Fee Head Master",
        keywords: "Fee Head Mater",
        path: "/master/fee-head-master",
      },
      { label: "Student Master", path: "/master/student-master" },
      { label: "Blood Group Master", path: "/master/blood-group-master" },
      { label: "Religion Master", path: "/master/religion-master" },
      {
        label: "Scholarship Approval Master",
        path: "/master/scholarship-approval-master",
      },
      {
        label: "Student Master Upload",
        path: "/master/student-master-upload",
      },
      {
        label: "Course Group Master Upload",
        path: "/master/course-group-master-upload",
      },
      {
        label: "Course Master Upload",
        path: "/master/course-master-upload",
      },
      { label: "Branch Master Upload", path: "/master/branch-master-upload" },
    ],
  },
  {
    id: "transaction",
    order: 2,
    label: "Transaction",
    basePath: "/transaction",
    icon: CreditCard,
    accent: "from-orange-500 to-amber-500",
    badgeTone: "bg-orange-50 text-orange-700 ring-orange-200/80",
    description:
      "Fee demand generation, offline receipts, refunds, adjustments & bulk due operations.",
    modules: [
      {
        label: "Academic Fee Generation",
        path: "/transaction/academic-fee-generation",
      },
      {
        label: "Transport Fee Generation",
        path: "/transaction/transport-fee-generation",
      },
      {
        label: "Hostel Fee Generation",
        path: "/transaction/hostel-fee-generation",
      },
      { label: "Security Refund", path: "/transaction/security-refund" },
      { label: "Opening Balance", path: "/transaction/opening-balance" },
      { label: "Offline Receipt", path: "/transaction/offline-receipt" },
      { label: "Payment Refund", path: "/transaction/payment-refund" },
      { label: "Pay Test", path: "/transaction/pay-test" },
      {
        label: "Update Payment Status",
        path: "/transaction/update-payment-status",
      },
      { label: "Advance Adjustment", path: "/transaction/advance-adjustment" },
      {
        label: "Advance Adjustment Auto",
        path: "/transaction/advance-adjustment-auto",
      },
      { label: "Excess Scholarship", path: "/transaction/excess-scholarship" },
      { label: "Cheque Bounce Entry", path: "/transaction/cheque-bounce-entry" },
      { label: "Receipt Bulk Upload", path: "/transaction/receipt-bulk-upload" },
      {
        label: "Additional Fee Due/Scholarship",
        path: "/transaction/additional-fee-due-scholarship",
      },
      {
        label: "Bulk Due Upload",
        keywords: "BulkDue Upload",
        path: "/transaction/bulk-due-upload",
      },
      { label: "Bulk Due Transfer", path: "/transaction/bulk-due-transfer" },
      {
        label: "Additional Scholarship",
        path: "/transaction/additional-scholarship",
      },
      { label: "Due Update", path: "/transaction/due-update" },
      { label: "Payment Update", path: "/transaction/payment-update" },
      {
        label: "Student Master Upload",
        path: "/transaction/student-master-upload",
      },
      {
        label: "Student Master Data Transfer",
        keywords: "StudentMaster Data Transfer",
        path: "/transaction/student-master-data-transfer",
      },
    ],
  },
  {
    id: "hostel",
    order: 3,
    label: "Hostel",
    basePath: "/hostel",
    icon: BedDouble,
    accent: "from-emerald-600 to-teal-600",
    badgeTone: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
    description:
      "Campus hostel blocks, room occupancy categories & semester fee slabs.",
    modules: [
      { label: "Hostel Master", path: "/hostel/hostel-master" },
      { label: "Hostel Category", path: "/hostel/hostel-category" },
      { label: "Hostel Fee Structure", path: "/hostel/hostel-fee-structure" },
    ],
  },
  {
    id: "setup",
    order: 4,
    label: "Setup",
    basePath: "/setup",
    icon: Settings2,
    accent: "from-violet-600 to-indigo-600",
    badgeTone: "bg-violet-50 text-violet-700 ring-violet-200/80",
    description:
      "Role permissions, fee structures, ID/TC tools, promotions & WhatsApp reminders.",
    modules: [
      { label: "Role Management", path: "/setup/role-management" },
      {
        label: "Password/Status Change",
        path: "/setup/password-status-change",
      },
      { label: "Fee Structure", path: "/setup/fee-structure" },
      { label: "Fee Structure Type", path: "/setup/fee-structure-type" },
      {
        label: "Sibling Id Generation",
        path: "/setup/sibling-id-generation",
      },
      {
        label: "Identity Card Generation",
        path: "/setup/identity-card-generation",
      },
      { label: "Class Promotion", path: "/setup/class-promotion" },
      {
        label: "Student Additional Subject",
        path: "/setup/student-additional-subject",
      },
      { label: "Transfer Certificate", path: "/setup/transfer-certificate" },
      {
        label: "Pass Out Left Out Update",
        path: "/setup/pass-out-left-out-update",
      },
      { label: "WA Reminder", path: "/setup/wa-reminder" },
    ],
  },
  {
    id: "transport",
    order: 5,
    label: "Transport",
    basePath: "/transport",
    icon: Bus,
    accent: "from-cyan-600 to-blue-600",
    badgeTone: "bg-cyan-50 text-cyan-700 ring-cyan-200/80",
    description:
      "Bus corridors, stoppages, fleet registration, route mapping & transport fee rules.",
    modules: [
      { label: "Route/Area Master", path: "/transport/route-area-master" },
      { label: "Stoppage Master", path: "/transport/stoppage-master" },
      { label: "Vehicle Master", path: "/transport/vehicle-master" },
      {
        label: "Vehicle-Route Mapping",
        path: "/transport/vehicle-route-mapping",
      },
      {
        label: "Transport Fee Structure",
        path: "/transport/transport-fee-structure",
      },
    ],
  },
  {
    id: "reports",
    order: 6,
    label: "Reports",
    basePath: "/reports",
    icon: BarChart3,
    accent: "from-rose-600 to-orange-600",
    badgeTone: "bg-rose-50 text-rose-700 ring-rose-200/80",
    description:
      "Day books, student ledgers, OB audits, correction registers & department/course summaries.",
    modules: [
      { label: "Receipt Day Book", path: "/reports/receipt-day-book" },
      { label: "Concession Report", path: "/reports/concession-report" },
      { label: "New Student Report", path: "/reports/new-student-report" },
      { label: "Cheque Bounce Report", path: "/reports/cheque-bounce-report" },
      {
        label: "Payment Refund Day Book",
        path: "/reports/payment-refund-day-book",
      },
      { label: "Due Report", path: "/reports/due-report" },
      { label: "Student Master Report", path: "/reports/student-master-report" },
      { label: "Student Ledger", path: "/reports/student-ledger" },
      { label: "Outstanding Report", path: "/reports/outstanding-report" },
      { label: "Pass Out Report", path: "/reports/pass-out-report" },
      { label: "Left Out Report", path: "/reports/left-out-report" },
      {
        label: "Fee Due Correction Report",
        path: "/reports/fee-due-correction-report",
      },
      {
        label: "Payment Correction Report",
        path: "/reports/payment-correction-report",
      },
      {
        label: "Total Outstanding Report",
        path: "/reports/total-outstanding-report",
      },
      { label: "Fee Structure Report", path: "/reports/fee-structure-report" },
      { label: "Due Mail", path: "/reports/due-mail" },
      {
        label: "All Student Outstanding Report",
        path: "/reports/all-student-outstanding-report",
      },
      {
        label: "Summary Department Wise Report",
        path: "/reports/summary-department-wise-report",
      },
      {
        label: "Columnar Wise Outstanding",
        path: "/reports/columnar-wise-outstanding",
      },
      {
        label: "Total Outstanding Report With OB",
        keywords: "TotalOutstanding ReportWithOB",
        path: "/reports/total-outstanding-report-with-ob",
      },
      {
        label: "Summary Department Wise Report (OB)",
        keywords: "Summary Department Wise Report",
        path: "/reports/summary-department-wise-report-ob",
      },
      { label: "Pass Out Report OB", path: "/reports/pass-out-report-ob" },
      { label: "Left Out Report OB", path: "/reports/left-out-report-ob" },
      {
        label: "New Student Report OB",
        keywords: "NewStudentReportOB",
        path: "/reports/new-student-report-ob",
      },
      { label: "Student Master Upload", path: "/reports/student-master-upload" },
      {
        label: "Summary Course Wise Report",
        path: "/reports/summary-course-wise-report",
      },
    ],
  },
];

export const TOTAL_MENU_MODULES = MENU_CATEGORIES.reduce(
  (sum, cat) => sum + cat.modules.length,
  0
);

export const MENU_ROUTE_META = MENU_CATEGORIES.reduce((acc, cat) => {
  acc[cat.basePath] = {
    category: cat.label,
    categoryPath: cat.basePath,
    title: `${cat.label} Modules (${cat.modules.length})`,
  };
  cat.modules.forEach((mod) => {
    acc[mod.path] = {
      category: cat.label,
      categoryPath: cat.basePath,
      title: mod.label,
    };
  });
  return acc;
}, {});
