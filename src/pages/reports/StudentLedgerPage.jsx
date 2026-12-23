import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BookOpenCheck } from "lucide-react";

import ReportView from "../../components/ReportView";
import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { formatINR } from "../../data/portalData";

export default function StudentLedgerPage() {
  const { students, receipts } = usePortal();
  const [searchParams] = useSearchParams();

  const [selectedEnrolment, setSelectedEnrolment] = useState(
    () => searchParams.get("enrolment") || students[0]?.enrolmentNo || ""
  );

  const activeStudent = useMemo(
    () =>
      students.find((s) => s.enrolmentNo === selectedEnrolment) || students[0],
    [students, selectedEnrolment]
  );

  const ledgerRows = useMemo(() => {
    if (!activeStudent) return [];

    const studentReceipts = receipts.filter(
      (r) => r.enrolmentNo === activeStudent.enrolmentNo
    );

    const entries = [
      {
        id: "DR-1",
        date: "2026-07-15",
        voucherNo: `INV-${activeStudent.id}`,
        particulars: `${activeStudent.program} (${activeStudent.semester}) Tuition & Campus Demand`,
        type: "Demand",
        debit: activeStudent.totalFee,
        credit: 0,
      },
    ];

    if (activeStudent.scholarship > 0) {
      entries.push({
        id: "CR-SCH",
        date: "2026-08-10",
        voucherNo: `SCH-${activeStudent.id}`,
        particulars: "University Scholarship Adjustment",
        type: "Scholarship",
        debit: 0,
        credit: activeStudent.scholarship,
      });
    }

    if (activeStudent.concession > 0) {
      entries.push({
        id: "CR-CON",
        date: "2026-08-12",
        voucherNo: `CON-${activeStudent.id}`,
        particulars: "Approved Fee Concession",
        type: "Concession",
        debit: 0,
        credit: activeStudent.concession,
      });
    }

    studentReceipts.forEach((rec) => {
      entries.push({
        id: rec.receiptNo,
        date: rec.date,
        voucherNo: rec.receiptNo,
        particulars: `${rec.feeHead} (${rec.mode} • ${rec.reference})`,
        type: "Receipt",
        debit: 0,
        credit: rec.amount,
      });
    });

    const receiptTotal = studentReceipts.reduce((acc, r) => acc + r.amount, 0);
    const priorPaid = Math.max(0, activeStudent.paidFee - receiptTotal);
    if (priorPaid > 0) {
      entries.push({
        id: "CR-PRIOR",
        date: "2026-07-22",
        voucherNo: `ONL-${activeStudent.id}`,
        particulars: "Online Portal Installment Payment",
        type: "Online",
        debit: 0,
        credit: priorPaid,
      });
    }

    let running = 0;
    return entries.map((entry) => {
      running = running + entry.debit - entry.credit;
      return {
        ...entry,
        balance: running,
      };
    });
  }, [activeStudent, receipts]);

  const netBalance = activeStudent
    ? Math.max(
        0,
        activeStudent.totalFee -
          activeStudent.paidFee -
          activeStudent.scholarship -
          activeStudent.concession
      )
    : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/90 bg-white/85 p-4 shadow-xs ring-1 ring-slate-900/[0.05] sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Selected Student Account
          </p>
          <p className="text-sm font-bold text-slate-900">
            {activeStudent?.name}{" "}
            <span className="font-mono text-xs text-blue-700">
              ({activeStudent?.enrolmentNo})
            </span>
          </p>
        </div>

        <select
          value={selectedEnrolment}
          onChange={(e) => setSelectedEnrolment(e.target.value)}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 sm:w-80"
        >
          {students.map((stu) => (
            <option key={stu.id} value={stu.enrolmentNo}>
              {stu.enrolmentNo} — {stu.name}
            </option>
          ))}
        </select>
      </div>

      <ReportView
        title="Student Ledger"
        subtitle={`Detailed debit/credit ledger statement for ${
          activeStudent?.name || "student"
        }.`}
        icon={BookOpenCheck}
        badge={activeStudent?.status || "Ledger"}
        csvFilename={`student-ledger-${activeStudent?.enrolmentNo || "all"}.csv`}
        summaryCards={[
          { label: "Total Fee Billed", value: formatINR(activeStudent?.totalFee), hint: activeStudent?.program },
          { label: "Total Fee Paid", value: formatINR(activeStudent?.paidFee), hint: "Verified online & counter receipts" },
          {
            label: "Scholarship & Waiver",
            value: formatINR((activeStudent?.scholarship || 0) + (activeStudent?.concession || 0)),
            hint: "Approved institutional credits",
          },
          { label: "Net Balance Due", value: formatINR(netBalance), hint: netBalance === 0 ? "No dues pending" : "Payable balance" },
        ]}
        filterKey="type"
        filterOptions={["Demand", "Receipt", "Online", "Scholarship", "Concession"]}
        columns={[
          { key: "date", label: "Date" },
          { key: "voucherNo", label: "Voucher / Receipt", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.voucherNo}</span> },
          { key: "particulars", label: "Particulars" },
          { key: "type", label: "Entry Type", render: (r) => <StatusBadge status={r.type} /> },
          { key: "debit", label: "Debit (Dr)", align: "right", render: (r) => (r.debit ? formatINR(r.debit) : "—") },
          { key: "credit", label: "Credit (Cr)", align: "right", render: (r) => (r.credit ? <span className="text-emerald-700">{formatINR(r.credit)}</span> : "—") },
          { key: "balance", label: "Running Balance", align: "right", render: (r) => <span className="font-bold text-slate-900">{formatINR(r.balance)}</span> },
        ]}
        rows={ledgerRows}
      />
    </div>
  );
}
