const TONE_MAP = {
  cleared: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  active: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  disbursed: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  reconciled: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  settled: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  closed: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  applied: "bg-blue-50 text-blue-700 ring-blue-200/80",
  approved: "bg-blue-50 text-blue-700 ring-blue-200/80",
  "pass out": "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
  "pro-rata adjusted": "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
  pending: "bg-amber-50 text-amber-700 ring-amber-200/80",
  "pending clearing": "bg-amber-50 text-amber-700 ring-amber-200/80",
  "pending hostel clearance": "bg-amber-50 text-amber-700 ring-amber-200/80",
  "ob pending": "bg-amber-50 text-amber-700 ring-amber-200/80",
  "under review": "bg-amber-50 text-amber-700 ring-amber-200/80",
  "open ob": "bg-rose-50 text-rose-700 ring-rose-200/80",
  "left out": "bg-rose-50 text-rose-700 ring-rose-200/80",
  "exit fee pending": "bg-rose-50 text-rose-700 ring-rose-200/80",
  overdue: "bg-rose-50 text-rose-700 ring-rose-200/80",
};

export default function StatusBadge({ status }) {
  const normalized = String(status || "").trim().toLowerCase();
  const tone =
    TONE_MAP[normalized] || "bg-slate-100 text-slate-700 ring-slate-200";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ring-1 ${tone}`}
    >
      {status}
    </span>
  );
}
