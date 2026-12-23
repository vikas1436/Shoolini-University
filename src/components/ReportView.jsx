import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Download, Search } from "lucide-react";
import { toast } from "sonner";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function ReportView({
  title,
  subtitle,
  icon: Icon,
  badge = "Report",
  summaryCards = [],
  columns = [],
  rows = [],
  filterOptions = [],
  filterKey,
  searchPlaceholder = "Search by enrolment, name or reference...",
  csvFilename = "report.csv",
}) {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const prefersReducedMotion = useReducedMotion();

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return rows.filter((row) => {
      if (filterKey && selectedFilter !== "ALL" && row[filterKey] !== selectedFilter) {
        return false;
      }

      if (!query) return true;
      return Object.values(row).some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      );
    });
  }, [rows, search, selectedFilter, filterKey]);

  const handleExportCsv = () => {
    if (!filteredRows.length) {
      toast.error("No rows to export");
      return;
    }

    const header = columns.map((col) => `"${col.label}"`).join(",");
    const body = filteredRows.map((row) =>
      columns
        .map((col) => {
          const val = col.exportValue ? col.exportValue(row) : row[col.key];
          return `"${String(val ?? "").replaceAll('"', '""')}"`;
        })
        .join(",")
    );

    const blob = new Blob([[header, ...body].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", csvFilename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filteredRows.length} rows to ${csvFilename}`);
  };

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          {Icon && (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25">
              <Icon size={21} />
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {title}
              </h1>
              <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-orange-700 ring-1 ring-orange-200/80">
                {badge}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px]">
              {subtitle}
            </p>
          </div>
        </div>

        <motion.button
          whileHover={prefersReducedMotion ? undefined : { y: -1 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          type="button"
          onClick={handleExportCsv}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-2xs transition-colors hover:border-orange-300 hover:bg-orange-50/50 hover:text-orange-700"
        >
          <Download size={15} />
          Export CSV
        </motion.button>
      </div>

      {/* SUMMARY KPI CARDS */}
      {summaryCards.length > 0 && (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: index * 0.05,
                ease: EASE_OUT_EXPO,
              }}
              className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-xs ring-1 ring-slate-900/[0.05] backdrop-blur-xl"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {card.label}
              </p>
              <p className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900">
                {card.value}
              </p>
              {card.hint && (
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  {card.hint}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* FILTER BAR + TABLE */}
      <div className="overflow-hidden rounded-2xl border border-white/90 bg-white/90 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-xs font-medium text-slate-800 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
            />
          </div>

          {filterOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {["ALL", ...filterOptions].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedFilter(option)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all ${
                    selectedFilter === option
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/80"
                  }`}
                >
                  {option === "ALL" ? "All" : option}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={`px-4 py-3 ${col.align === "right" ? "text-right" : ""}`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-10 text-center text-xs font-medium text-slate-400"
                  >
                    No matching records found.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row, idx) => (
                  <tr
                    key={row.id || row.receiptNo || row.enrolmentNo || idx}
                    className="transition-colors hover:bg-blue-50/40"
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-4 py-3 text-slate-700 ${
                          col.align === "right" ? "text-right font-semibold" : ""
                        }`}
                      >
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
