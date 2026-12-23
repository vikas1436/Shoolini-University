import { useState } from "react";
import { CheckCircle2, Settings, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { usePortal } from "../context/usePortal";
import { CAMPUSES } from "../data/portalData";

export default function SettingsPage() {
  const { auth, campus, setCampus } = usePortal();
  const [academicYear, setAcademicYear] = useState("2026-2027");
  const [receiptPrefix, setReceiptPrefix] = useState("ELP-2026");
  const [autoEmailReceipt, setAutoEmailReceipt] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    toast.success("Portal preferences saved", {
      description: `${campus} • Session ${academicYear}`,
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-start gap-3.5 rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 text-white shadow-md">
          <Settings size={21} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Portal &amp; Receipt Settings
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px]">
            Configure active campus scope, receipt numbering prefix, and
            session security.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border border-white/90 bg-white/90 p-5 shadow-sm ring-1 ring-slate-900/[0.05]"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Active Campus
            </label>
            <select
              value={campus}
              onChange={(e) => setCampus(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600 focus:bg-white"
            >
              {CAMPUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Academic Session
            </label>
            <input
              type="text"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600 focus:bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Receipt Series Prefix
            </label>
            <input
              type="text"
              value={receiptPrefix}
              onChange={(e) => setReceiptPrefix(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 font-mono text-xs font-semibold text-slate-800 outline-none focus:border-blue-600 focus:bg-white"
            />
          </div>

          <div className="flex items-end">
            <label className="flex h-10 w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-semibold text-slate-700">
              <span>Auto-email payment receipts</span>
              <input
                type="checkbox"
                checked={autoEmailReceipt}
                onChange={(e) => setAutoEmailReceipt(e.target.checked)}
                className="h-4 w-4 accent-orange-600"
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-xs text-slate-600">
          <span className="flex items-center gap-2 font-semibold text-blue-800">
            <ShieldCheck size={16} />
            Signed in as {auth?.displayName || "Kundan Singh"} (@
            {auth?.username || "demo"})
          </span>
          <span className="text-[11px] text-slate-500">Session Active</span>
        </div>

        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 text-xs font-bold text-white shadow-md shadow-orange-500/20 hover:brightness-105"
        >
          <CheckCircle2 size={15} />
          Save Settings
        </button>
      </form>
    </div>
  );
}
