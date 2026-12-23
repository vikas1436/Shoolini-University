import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";

import PortalLayout from "./components/PortalLayout";
import { PortalProvider } from "./context/PortalContext";
import { usePortal } from "./context/usePortal";

const LoginPage = lazy(() => import("./pages/LoginPage"));
const HomePage = lazy(() => import("./pages/HomePage"));
const CategoryHubPage = lazy(() => import("./pages/CategoryHubPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));

// 1. MASTER FOLDER (21 MODULES)
const InstitutionMasterPage = lazy(() => import("./pages/master/InstitutionMasterPage"));
const CourseGroupMasterPage = lazy(() => import("./pages/master/CourseGroupMasterPage"));
const CourseMasterPage = lazy(() => import("./pages/master/CourseMasterPage"));
const BranchMasterPage = lazy(() => import("./pages/master/BranchMasterPage"));
const ProfessionMasterPage = lazy(() => import("./pages/master/ProfessionMasterPage"));
const QualificationMasterPage = lazy(() => import("./pages/master/QualificationMasterPage"));
const QuotaMasterPage = lazy(() => import("./pages/master/QuotaMasterPage"));
const ScholarshipTypeMasterPage = lazy(() => import("./pages/master/ScholarshipTypeMasterPage"));
const SubjectMasterPage = lazy(() => import("./pages/master/SubjectMasterPage"));
const DocumentTypeMasterPage = lazy(() => import("./pages/master/DocumentTypeMasterPage"));
const SessionMasterPage = lazy(() => import("./pages/master/SessionMasterPage"));
const SemesterMasterPage = lazy(() => import("./pages/master/SemesterMasterPage"));
const FeeHeadMasterPage = lazy(() => import("./pages/master/FeeHeadMasterPage"));
const StudentMasterPage = lazy(() => import("./pages/master/StudentMasterPage"));
const BloodGroupMasterPage = lazy(() => import("./pages/master/BloodGroupMasterPage"));
const ReligionMasterPage = lazy(() => import("./pages/master/ReligionMasterPage"));
const ScholarshipApprovalMasterPage = lazy(() => import("./pages/master/ScholarshipApprovalMasterPage"));
const StudentMasterUploadPage = lazy(() => import("./pages/master/StudentMasterUploadPage"));
const CourseGroupMasterUploadPage = lazy(() => import("./pages/master/CourseGroupMasterUploadPage"));
const CourseMasterUploadPage = lazy(() => import("./pages/master/CourseMasterUploadPage"));
const BranchMasterUploadPage = lazy(() => import("./pages/master/BranchMasterUploadPage"));

// 2. TRANSACTION FOLDER (22 MODULES)
const AcademicFeeGenerationPage = lazy(() => import("./pages/transaction/AcademicFeeGenerationPage"));
const TransportFeeGenerationPage = lazy(() => import("./pages/transaction/TransportFeeGenerationPage"));
const HostelFeeGenerationPage = lazy(() => import("./pages/transaction/HostelFeeGenerationPage"));
const SecurityRefundPage = lazy(() => import("./pages/transaction/SecurityRefundPage"));
const OpeningBalancePage = lazy(() => import("./pages/transaction/OpeningBalancePage"));
const OfflineReceiptPage = lazy(() => import("./pages/transaction/OfflineReceiptPage"));
const PaymentRefundPage = lazy(() => import("./pages/transaction/PaymentRefundPage"));
const PayTestPage = lazy(() => import("./pages/transaction/PayTestPage"));
const UpdatePaymentStatusPage = lazy(() => import("./pages/transaction/UpdatePaymentStatusPage"));
const AdvanceAdjustmentPage = lazy(() => import("./pages/transaction/AdvanceAdjustmentPage"));
const AdvanceAdjustmentAutoPage = lazy(() => import("./pages/transaction/AdvanceAdjustmentAutoPage"));
const ExcessScholarshipPage = lazy(() => import("./pages/transaction/ExcessScholarshipPage"));
const ChequeBounceEntryPage = lazy(() => import("./pages/transaction/ChequeBounceEntryPage"));
const ReceiptBulkUploadPage = lazy(() => import("./pages/transaction/ReceiptBulkUploadPage"));
const AdditionalFeeDueScholarshipPage = lazy(() => import("./pages/transaction/AdditionalFeeDueScholarshipPage"));
const BulkDueUploadPage = lazy(() => import("./pages/transaction/BulkDueUploadPage"));
const BulkDueTransferPage = lazy(() => import("./pages/transaction/BulkDueTransferPage"));
const AdditionalScholarshipPage = lazy(() => import("./pages/transaction/AdditionalScholarshipPage"));
const DueUpdatePage = lazy(() => import("./pages/transaction/DueUpdatePage"));
const PaymentUpdatePage = lazy(() => import("./pages/transaction/PaymentUpdatePage"));
const TransactionStudentMasterUploadPage = lazy(() => import("./pages/transaction/TransactionStudentMasterUploadPage"));
const StudentMasterDataTransferPage = lazy(() => import("./pages/transaction/StudentMasterDataTransferPage"));

// 3. HOSTEL FOLDER (3 MODULES)
const HostelMasterPage = lazy(() => import("./pages/hostel/HostelMasterPage"));
const HostelCategoryPage = lazy(() => import("./pages/hostel/HostelCategoryPage"));
const HostelFeeStructurePage = lazy(() => import("./pages/hostel/HostelFeeStructurePage"));

// 4. SETUP FOLDER (11 MODULES)
const RoleManagementPage = lazy(() => import("./pages/setup/RoleManagementPage"));
const PasswordStatusChangePage = lazy(() => import("./pages/setup/PasswordStatusChangePage"));
const FeeStructurePage = lazy(() => import("./pages/setup/FeeStructurePage"));
const FeeStructureTypePage = lazy(() => import("./pages/setup/FeeStructureTypePage"));
const SiblingIdGenerationPage = lazy(() => import("./pages/setup/SiblingIdGenerationPage"));
const IdentityCardGenerationPage = lazy(() => import("./pages/setup/IdentityCardGenerationPage"));
const ClassPromotionPage = lazy(() => import("./pages/setup/ClassPromotionPage"));
const StudentAdditionalSubjectPage = lazy(() => import("./pages/setup/StudentAdditionalSubjectPage"));
const TransferCertificatePage = lazy(() => import("./pages/setup/TransferCertificatePage"));
const PassOutLeftOutUpdatePage = lazy(() => import("./pages/setup/PassOutLeftOutUpdatePage"));
const WaReminderPage = lazy(() => import("./pages/setup/WaReminderPage"));

// 5. TRANSPORT FOLDER (5 MODULES)
const RouteAreaMasterPage = lazy(() => import("./pages/transport/RouteAreaMasterPage"));
const StoppageMasterPage = lazy(() => import("./pages/transport/StoppageMasterPage"));
const VehicleMasterPage = lazy(() => import("./pages/transport/VehicleMasterPage"));
const VehicleRouteMappingPage = lazy(() => import("./pages/transport/VehicleRouteMappingPage"));
const TransportFeeStructurePage = lazy(() => import("./pages/transport/TransportFeeStructurePage"));

// 6. REPORTS FOLDER (26 MODULES + SCHOLARSHIP REPORT)
const ReceiptDayBookPage = lazy(() => import("./pages/reports/ReceiptDayBookPage"));
const ConcessionReportPage = lazy(() => import("./pages/reports/ConcessionReportPage"));
const NewStudentReportPage = lazy(() => import("./pages/reports/NewStudentReportPage"));
const ChequeBounceReportPage = lazy(() => import("./pages/reports/ChequeBounceReportPage"));
const PaymentRefundDayBookPage = lazy(() => import("./pages/reports/PaymentRefundDayBookPage"));
const DueReportPage = lazy(() => import("./pages/reports/DueReportPage"));
const StudentMasterReportPage = lazy(() => import("./pages/reports/StudentMasterReportPage"));
const StudentLedgerPage = lazy(() => import("./pages/reports/StudentLedgerPage"));
const OutstandingReportPage = lazy(() => import("./pages/reports/OutstandingReportPage"));
const PassOutReportPage = lazy(() => import("./pages/reports/PassOutReportPage"));
const LeftOutReportPage = lazy(() => import("./pages/reports/LeftOutReportPage"));
const FeeDueCorrectionReportPage = lazy(() => import("./pages/reports/FeeDueCorrectionReportPage"));
const PaymentCorrectionReportPage = lazy(() => import("./pages/reports/PaymentCorrectionReportPage"));
const TotalOutstandingReportPage = lazy(() => import("./pages/reports/TotalOutstandingReportPage"));
const FeeStructureReportPage = lazy(() => import("./pages/reports/FeeStructureReportPage"));
const DueMailPage = lazy(() => import("./pages/reports/DueMailPage"));
const AllStudentOutstandingReportPage = lazy(() => import("./pages/reports/AllStudentOutstandingReportPage"));
const SummaryDepartmentWiseReportPage = lazy(() => import("./pages/reports/SummaryDepartmentWiseReportPage"));
const ColumnarWiseOutstandingPage = lazy(() => import("./pages/reports/ColumnarWiseOutstandingPage"));
const TotalOutstandingReportWithOBPage = lazy(() => import("./pages/reports/TotalOutstandingReportWithOBPage"));
const SummaryDepartmentWiseReportOBPage = lazy(() => import("./pages/reports/SummaryDepartmentWiseReportOBPage"));
const PassOutReportOBPage = lazy(() => import("./pages/reports/PassOutReportOBPage"));
const LeftOutReportOBPage = lazy(() => import("./pages/reports/LeftOutReportOBPage"));
const NewStudentReportOBPage = lazy(() => import("./pages/reports/NewStudentReportOBPage"));
const ReportsStudentMasterUploadPage = lazy(() => import("./pages/reports/ReportsStudentMasterUploadPage"));
const SummaryCourseWiseReportPage = lazy(() => import("./pages/reports/SummaryCourseWiseReportPage"));
const ScholarshipReportPage = lazy(() => import("./pages/reports/ScholarshipReportPage"));

function PageLoader() {
  return (
    <div className="flex min-h-[45dvh] items-center justify-center">
      <div className="flex items-center gap-3 rounded-2xl border border-white/90 bg-white/85 px-4 py-3 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur-md">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-600/30 border-t-blue-600" />
        Loading module...
      </div>
    </div>
  );
}

function ProtectedPortal() {
  const { auth } = usePortal();
  if (!auth?.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <PortalLayout />;
}

function LoginGuard() {
  const { auth } = usePortal();
  if (auth?.isAuthenticated) {
    return <Navigate to="/home" replace />;
  }
  return <LoginPage />;
}

function RootRedirect() {
  const { auth } = usePortal();
  return <Navigate to={auth?.isAuthenticated ? "/home" : "/login"} replace />;
}

export default function App() {
  return (
    <PortalProvider>
      <BrowserRouter>
        <Toaster position="top-right" richColors closeButton />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/login" element={<LoginGuard />} />

            <Route element={<ProtectedPortal />}>
              <Route path="/home" element={<HomePage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/settings" element={<SettingsPage />} />

              {/* CATEGORY HUB PAGES */}
              <Route path="/master" element={<CategoryHubPage categoryId="master" />} />
              <Route path="/transaction" element={<CategoryHubPage categoryId="transaction" />} />
              <Route path="/hostel" element={<CategoryHubPage categoryId="hostel" />} />
              <Route path="/setup" element={<CategoryHubPage categoryId="setup" />} />
              <Route path="/transport" element={<CategoryHubPage categoryId="transport" />} />
              <Route path="/reports" element={<CategoryHubPage categoryId="reports" />} />

              {/* 1. MASTER ROUTES (21) */}
              <Route path="/master/institution-master" element={<InstitutionMasterPage />} />
              <Route path="/master/course-group-master" element={<CourseGroupMasterPage />} />
              <Route path="/master/course-master" element={<CourseMasterPage />} />
              <Route path="/master/branch-master" element={<BranchMasterPage />} />
              <Route path="/master/profession-master" element={<ProfessionMasterPage />} />
              <Route path="/master/qualification-master" element={<QualificationMasterPage />} />
              <Route path="/master/quota-master" element={<QuotaMasterPage />} />
              <Route path="/master/scholarship-type-master" element={<ScholarshipTypeMasterPage />} />
              <Route path="/master/subject-master" element={<SubjectMasterPage />} />
              <Route path="/master/document-type-master" element={<DocumentTypeMasterPage />} />
              <Route path="/master/session-master" element={<SessionMasterPage />} />
              <Route path="/master/semester-master" element={<SemesterMasterPage />} />
              <Route path="/master/fee-head-master" element={<FeeHeadMasterPage />} />
              <Route path="/master/student-master" element={<StudentMasterPage />} />
              <Route path="/master/blood-group-master" element={<BloodGroupMasterPage />} />
              <Route path="/master/religion-master" element={<ReligionMasterPage />} />
              <Route path="/master/scholarship-approval-master" element={<ScholarshipApprovalMasterPage />} />
              <Route path="/master/student-master-upload" element={<StudentMasterUploadPage />} />
              <Route path="/master/course-group-master-upload" element={<CourseGroupMasterUploadPage />} />
              <Route path="/master/course-master-upload" element={<CourseMasterUploadPage />} />
              <Route path="/master/branch-master-upload" element={<BranchMasterUploadPage />} />

              {/* 2. TRANSACTION ROUTES (22) */}
              <Route path="/transaction/academic-fee-generation" element={<AcademicFeeGenerationPage />} />
              <Route path="/transaction/transport-fee-generation" element={<TransportFeeGenerationPage />} />
              <Route path="/transaction/hostel-fee-generation" element={<HostelFeeGenerationPage />} />
              <Route path="/transaction/security-refund" element={<SecurityRefundPage />} />
              <Route path="/transaction/opening-balance" element={<OpeningBalancePage />} />
              <Route path="/transaction/offline-receipt" element={<OfflineReceiptPage />} />
              <Route path="/transaction/payment-refund" element={<PaymentRefundPage />} />
              <Route path="/transaction/pay-test" element={<PayTestPage />} />
              <Route path="/transaction/update-payment-status" element={<UpdatePaymentStatusPage />} />
              <Route path="/transaction/advance-adjustment" element={<AdvanceAdjustmentPage />} />
              <Route path="/transaction/advance-adjustment-auto" element={<AdvanceAdjustmentAutoPage />} />
              <Route path="/transaction/excess-scholarship" element={<ExcessScholarshipPage />} />
              <Route path="/transaction/cheque-bounce-entry" element={<ChequeBounceEntryPage />} />
              <Route path="/transaction/receipt-bulk-upload" element={<ReceiptBulkUploadPage />} />
              <Route path="/transaction/additional-fee-due-scholarship" element={<AdditionalFeeDueScholarshipPage />} />
              <Route path="/transaction/bulk-due-upload" element={<BulkDueUploadPage />} />
              <Route path="/transaction/bulk-due-transfer" element={<BulkDueTransferPage />} />
              <Route path="/transaction/additional-scholarship" element={<AdditionalScholarshipPage />} />
              <Route path="/transaction/due-update" element={<DueUpdatePage />} />
              <Route path="/transaction/payment-update" element={<PaymentUpdatePage />} />
              <Route path="/transaction/student-master-upload" element={<TransactionStudentMasterUploadPage />} />
              <Route path="/transaction/student-master-data-transfer" element={<StudentMasterDataTransferPage />} />

              {/* 3. HOSTEL ROUTES (3) */}
              <Route path="/hostel/hostel-master" element={<HostelMasterPage />} />
              <Route path="/hostel/hostel-category" element={<HostelCategoryPage />} />
              <Route path="/hostel/hostel-fee-structure" element={<HostelFeeStructurePage />} />

              {/* 4. SETUP ROUTES (11) */}
              <Route path="/setup/role-management" element={<RoleManagementPage />} />
              <Route path="/setup/password-status-change" element={<PasswordStatusChangePage />} />
              <Route path="/setup/fee-structure" element={<FeeStructurePage />} />
              <Route path="/setup/fee-structure-type" element={<FeeStructureTypePage />} />
              <Route path="/setup/sibling-id-generation" element={<SiblingIdGenerationPage />} />
              <Route path="/setup/identity-card-generation" element={<IdentityCardGenerationPage />} />
              <Route path="/setup/class-promotion" element={<ClassPromotionPage />} />
              <Route path="/setup/student-additional-subject" element={<StudentAdditionalSubjectPage />} />
              <Route path="/setup/transfer-certificate" element={<TransferCertificatePage />} />
              <Route path="/setup/pass-out-left-out-update" element={<PassOutLeftOutUpdatePage />} />
              <Route path="/setup/wa-reminder" element={<WaReminderPage />} />

              {/* 5. TRANSPORT ROUTES (5) */}
              <Route path="/transport/route-area-master" element={<RouteAreaMasterPage />} />
              <Route path="/transport/stoppage-master" element={<StoppageMasterPage />} />
              <Route path="/transport/vehicle-master" element={<VehicleMasterPage />} />
              <Route path="/transport/vehicle-route-mapping" element={<VehicleRouteMappingPage />} />
              <Route path="/transport/transport-fee-structure" element={<TransportFeeStructurePage />} />

              {/* 6. REPORTS ROUTES (26 + SCHOLARSHIP) */}
              <Route path="/reports/receipt-day-book" element={<ReceiptDayBookPage />} />
              <Route path="/reports/concession-report" element={<ConcessionReportPage />} />
              <Route path="/reports/new-student-report" element={<NewStudentReportPage />} />
              <Route path="/reports/cheque-bounce-report" element={<ChequeBounceReportPage />} />
              <Route path="/reports/payment-refund-day-book" element={<PaymentRefundDayBookPage />} />
              <Route path="/reports/due-report" element={<DueReportPage />} />
              <Route path="/reports/student-master-report" element={<StudentMasterReportPage />} />
              <Route path="/reports/student-ledger" element={<StudentLedgerPage />} />
              <Route path="/reports/outstanding-report" element={<OutstandingReportPage />} />
              <Route path="/reports/pass-out-report" element={<PassOutReportPage />} />
              <Route path="/reports/left-out-report" element={<LeftOutReportPage />} />
              <Route path="/reports/fee-due-correction-report" element={<FeeDueCorrectionReportPage />} />
              <Route path="/reports/payment-correction-report" element={<PaymentCorrectionReportPage />} />
              <Route path="/reports/total-outstanding-report" element={<TotalOutstandingReportPage />} />
              <Route path="/reports/fee-structure-report" element={<FeeStructureReportPage />} />
              <Route path="/reports/due-mail" element={<DueMailPage />} />
              <Route path="/reports/all-student-outstanding-report" element={<AllStudentOutstandingReportPage />} />
              <Route path="/reports/summary-department-wise-report" element={<SummaryDepartmentWiseReportPage />} />
              <Route path="/reports/columnar-wise-outstanding" element={<ColumnarWiseOutstandingPage />} />
              <Route path="/reports/total-outstanding-report-with-ob" element={<TotalOutstandingReportWithOBPage />} />
              <Route path="/reports/summary-department-wise-report-ob" element={<SummaryDepartmentWiseReportOBPage />} />
              <Route path="/reports/pass-out-report-ob" element={<PassOutReportOBPage />} />
              <Route path="/reports/left-out-report-ob" element={<LeftOutReportOBPage />} />
              <Route path="/reports/new-student-report-ob" element={<NewStudentReportOBPage />} />
              <Route path="/reports/student-master-upload" element={<ReportsStudentMasterUploadPage />} />
              <Route path="/reports/summary-course-wise-report" element={<SummaryCourseWiseReportPage />} />
              <Route path="/reports/scholarship-report" element={<ScholarshipReportPage />} />

              {/* LEGACY SHORT ALIASES */}
              <Route path="/student-master" element={<Navigate to="/master/student-master" replace />} />
              <Route path="/offline-payment" element={<Navigate to="/transaction/offline-receipt" replace />} />
              <Route path="/student-ledger" element={<Navigate to="/reports/student-ledger" replace />} />
              <Route path="/receipt-day-book" element={<Navigate to="/reports/receipt-day-book" replace />} />
              <Route path="/scholarship-report" element={<Navigate to="/reports/scholarship-report" replace />} />
              <Route path="/outstanding-report" element={<Navigate to="/reports/outstanding-report" replace />} />
              <Route path="/pass-out-report" element={<Navigate to="/reports/pass-out-report" replace />} />
              <Route path="/left-out-report" element={<Navigate to="/reports/left-out-report" replace />} />
              <Route path="/concession-report" element={<Navigate to="/reports/concession-report" replace />} />
              <Route path="/pass-out-report-ob" element={<Navigate to="/reports/pass-out-report-ob" replace />} />
              <Route path="/left-out-report-ob" element={<Navigate to="/reports/left-out-report-ob" replace />} />
            </Route>

            <Route path="*" element={<RootRedirect />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </PortalProvider>
  );
}
