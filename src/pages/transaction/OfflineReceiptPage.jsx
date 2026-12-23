import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2, ReceiptText, Wallet } from "lucide-react";
import { toast } from "sonner";

import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { formatINR } from "../../data/portalData";

const FEE_HEADS = [
  "Tuition Fee",
  "Hostel Fee",
  "Exam & Lab Fee",
  "Transport Fee",
  "Registration Fee",
];

const PAYMENT_MODES = ["Demand Draft", "Cash", "Cheque", "NEFT / Challan"];

export default function OfflineReceiptPage() {
  const { students, receipts, recordOfflinePayment, auth } = usePortal();
  const [searchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();

  const initialEnrolment =
    searchParams.get("enrolment") || students[0]?.enrolmentNo || "";

  const [enrolmentNo, setEnrolmentNo] = useState(initialEnrolment);
  const [feeHead, setFeeHead] = useState(FEE_HEADS[0]);
  const [mode, setMode] = useState(PAYMENT_MODES[0]);
  const [amount, setAmount] = useState("15000");
  const [reference, setReference] = useState("DD-884120 (SBI)");
  const [receiptCounter, setReceiptCounter] = useState(
    () => 4813 + receipts.length
  );

  const selectedStudent = useMemo(
    () => students.find((s) => s.enrolmentNo === enrolmentNo) || students[0],
    [students, enrolmentNo]
  );

  const pendingDue = useMemo(() => {
    if (!selectedStudent) return 0;
    return Math.max(
      0,
      selectedStudent.totalFee -
        selectedStudent.paidFee -
        selectedStudent.scholarship -
        selectedStudent.concession
    );
  }, [selectedStudent]);

  const previewReceiptNo = `ELP-2026-${receiptCounter}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedStudent) return;

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      toast.error("Please enter a valid fee amount");
      return;
    }

    if (!reference.trim()) {
      toast.error("Please enter a DD, Cheque, or Challan reference");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const created = recordOfflinePayment({
      receiptNo: previewReceiptNo,
      date: today,
      enrolmentNo: selectedStudent.enrolmentNo,
      studentName: selectedStudent.name,
      program: selectedStudent.program,
      feeHead,
      mode,
      reference: reference.trim(),
      amount: numericAmount,
    });

    setReceiptCounter((prev) => prev + 1);
    toast.success(`Receipt ${created.receiptNo} recorded`, {
      description: `${formatINR(created.amount)} received from ${created.studentName}`,
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3.5 rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/25">
          <Wallet size={21} />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-100">
              Transaction
            </span>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Offline Receipt (Counter Collection)
            </h1>
            <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-orange-700 ring-1 ring-orange-200/80">
              Counter Desk
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px]">
            Post cash, demand draft, cheque, or bank challan entries directly to
            student ledger and Receipt Day Book.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.85fr)]">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-white/90 bg-white/90 p-5 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Select Student (Enrolment No.)
              </label>
              <select
                value={enrolmentNo}
                onChange={(e) => setEnrolmentNo(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
              >
                {students.map((stu) => (
                  <option key={stu.id} value={stu.enrolmentNo}>
                    {stu.enrolmentNo} — {stu.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Fee Head
              </label>
              <select
                value={feeHead}
                onChange={(e) => setFeeHead(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
              >
                {FEE_HEADS.map((head) => (
                  <option key={head} value={head}>
                    {head}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Payment Mode
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
              >
                {PAYMENT_MODES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Amount (INR)
              </label>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-bold text-slate-900 outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Instrument / Ref No.
              </label>
              <input
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="DD / Cheque / Counter Ref"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-medium text-slate-900 outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
              />
            </div>
          </div>

          {selectedStudent && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-2.5 text-xs">
              <div>
                <span className="font-bold text-slate-900">
                  {selectedStudent.name}
                </span>
                <span className="ml-2 text-slate-500">
                  ({selectedStudent.program})
                </span>
              </div>
              <div className="font-semibold text-orange-700">
                Current Balance Due: {formatINR(pendingDue)}
              </div>
            </div>
          )}

          <motion.button
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all hover:brightness-105"
          >
            <CheckCircle2 size={17} />
            Generate Offline Receipt
          </motion.button>
        </form>

        <div className="rounded-2xl border border-white/90 bg-gradient-to-br from-slate-900 via-[#10295A] to-[#173A7D] p-5 text-white shadow-xl">
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <div className="flex items-center gap-2">
              <ReceiptText size={18} className="text-amber-300" />
              <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
                Live Receipt Preview
              </span>
            </div>
            <span className="rounded-lg bg-white/10 px-2.5 py-0.5 font-mono text-xs font-bold">
              {previewReceiptNo}
            </span>
          </div>

          <div className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-blue-200/80">Student</span>
              <span className="font-semibold text-white">
                {selectedStudent?.name || "-"}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-blue-200/80">Enrolment</span>
              <span className="font-mono font-semibold">
                {selectedStudent?.enrolmentNo || "-"}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-blue-200/80">Fee Head</span>
              <span className="font-semibold">{feeHead}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-blue-200/80">Mode / Ref</span>
              <span className="text-right font-medium">
                {mode} • {reference || "-"}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-blue-200/80">Collected By</span>
              <span className="font-medium">
                {auth?.displayName || "Kundan Singh"}
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
            <span className="text-xs font-medium text-blue-100">
              Receipt Amount
            </span>
            <span className="text-lg font-extrabold text-amber-300">
              {formatINR(amount)}
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/90 bg-white/90 shadow-sm ring-1 ring-slate-900/[0.05]">
        <div className="border-b border-slate-100 px-4 py-3">
          <h2 className="text-sm font-bold text-slate-900">
            Recent Offline Receipts
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-2.5">Receipt No.</th>
                <th className="px-4 py-2.5">Date</th>
                <th className="px-4 py-2.5">Student</th>
                <th className="px-4 py-2.5">Fee Head</th>
                <th className="px-4 py-2.5">Mode</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {receipts.slice(0, 6).map((item) => (
                <tr key={item.receiptNo} className="hover:bg-blue-50/30">
                  <td className="px-4 py-2.5 font-mono font-semibold text-blue-700">
                    {item.receiptNo}
                  </td>
                  <td className="px-4 py-2.5 text-slate-500">{item.date}</td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">
                    {item.studentName}
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{item.feeHead}</td>
                  <td className="px-4 py-2.5 text-slate-600">{item.mode}</td>
                  <td className="px-4 py-2.5">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-2.5 text-right font-bold text-slate-900">
                    {formatINR(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
