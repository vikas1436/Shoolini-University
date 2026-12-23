import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Gauge, TrendingUp } from "lucide-react";

import { usePortal } from "../context/usePortal";
import { formatINR, MONTHLY_COLLECTION_TREND } from "../data/portalData";

const MODE_COLORS = ["#f97316", "#2563eb", "#6366f1", "#10b981"];

export default function AnalyticsPage() {
  const { students, receipts } = usePortal();

  const metrics = useMemo(() => {
    const totalBilled = students.reduce((sum, s) => sum + s.totalFee, 0);
    const totalPaid = students.reduce((sum, s) => sum + s.paidFee, 0);
    const collectionRate = totalBilled
      ? Math.round((totalPaid / totalBilled) * 100)
      : 0;

    const modeMap = {};
    receipts.forEach((r) => {
      modeMap[r.mode] = (modeMap[r.mode] || 0) + r.amount;
    });

    const modeData = Object.entries(modeMap).map(([name, value]) => ({
      name,
      value,
    }));

    return { totalBilled, totalPaid, collectionRate, modeData };
  }, [students, receipts]);

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div className="flex items-start gap-3.5 rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/25">
          <Gauge size={21} />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Analytics &amp; Collection Insights
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-700 ring-1 ring-emerald-200/80">
              <TrendingUp size={11} />
              {metrics.collectionRate}% Recovery
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px]">
            Monthly fee trend (in INR Lakhs) and payment instrument breakdown.
          </p>
        </div>
      </div>

      {/* KPI STRIP */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-xs ring-1 ring-slate-900/[0.05]">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Total Portfolio Billed
          </p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            {formatINR(metrics.totalBilled)}
          </p>
        </div>
        <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-xs ring-1 ring-slate-900/[0.05]">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Realized Collection
          </p>
          <p className="mt-1 text-xl font-extrabold text-emerald-700">
            {formatINR(metrics.totalPaid)}
          </p>
        </div>
        <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-xs ring-1 ring-slate-900/[0.05]">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Counter Receipts Logged
          </p>
          <p className="mt-1 text-xl font-extrabold text-orange-600">
            {receipts.length} Receipts
          </p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/90 bg-white/90 p-5 shadow-sm ring-1 ring-slate-900/[0.05]">
          <h2 className="text-sm font-bold text-slate-900">
            Monthly Collection Trend (INR Lakhs)
          </h2>
          <p className="mb-4 text-[11.5px] text-slate-400">
            Online portal vs offline counter receipts
          </p>
          <div className="h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_COLLECTION_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} />
                <YAxis tick={{ fontSize: 11, fill: "#64748b" }} />
                <Tooltip />
                <Bar
                  dataKey="online"
                  name="Online (L)"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="offline"
                  name="Offline (L)"
                  fill="#f97316"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-white/90 bg-white/90 p-5 shadow-sm ring-1 ring-slate-900/[0.05]">
          <h2 className="text-sm font-bold text-slate-900">
            Counter Receipts by Mode
          </h2>
          <p className="mb-4 text-[11.5px] text-slate-400">
            Live share from Receipt Day Book
          </p>
          <div className="h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={metrics.modeData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {metrics.modeData.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={MODE_COLORS[idx % MODE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => formatINR(val)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
