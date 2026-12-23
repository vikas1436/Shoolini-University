import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Plus,
  Search,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import StatusBadge from "./StatusBadge";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function ErpModuleView({
  title,
  category,
  subtitle,
  icon: Icon,
  columns = [],
  initialRows = [],
  filterKey = "status",
  filterOptions = [],
  formFields = [],
  actionLabel = "Add Record",
  isUploadModule = false,
  summaryBuilder,
  csvFilename = "module-export.csv",
}) {
  const [rows, setRows] = useState(initialRows);
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState(() =>
    Object.fromEntries(
      formFields.map((field) => [field.key, field.defaultValue ?? ""])
    )
  );
  const prefersReducedMotion = useReducedMotion();

  const derivedFilterOptions = useMemo(() => {
    if (filterOptions.length > 0) return filterOptions;
    const unique = new Set(
      rows.map((r) => r[filterKey]).filter((v) => v !== undefined && v !== "")
    );
    return Array.from(unique);
  }, [rows, filterKey, filterOptions]);

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return rows.filter((row) => {
      if (
        filterKey &&
        selectedFilter !== "ALL" &&
        row[filterKey] !== selectedFilter
      ) {
        return false;
      }
      if (!query) return true;
      return Object.values(row).some((val) =>
        String(val ?? "").toLowerCase().includes(query)
      );
    });
  }, [rows, search, selectedFilter, filterKey]);

  const summaryCards = useMemo(() => {
    if (summaryBuilder) return summaryBuilder(rows);
    const activeCount = rows.filter(
      (r) =>
        String(r.status || "").toLowerCase() === "active" ||
        String(r.status || "").toLowerCase() === "completed" ||
        String(r.status || "").toLowerCase() === "cleared" ||
        String(r.status || "").toLowerCase() === "approved"
    ).length;

    return [
      {
        label: "Total Records",
        value: rows.length,
        hint: `${category} module dataset`,
      },
      {
        label: "Active / Processed",
        value: activeCount,
        hint: "Verified entries",
      },
      {
        label: "Filtered View",
        value: filteredRows.length,
        hint: "Matching current filter",
      },
    ];
  }, [rows, filteredRows.length, category, summaryBuilder]);

  const handleOpenModal = () => {
    setDraft(
      Object.fromEntries(
        formFields.map((field) => [field.key, field.defaultValue ?? ""])
      )
    );
    setModalOpen(true);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    const missingRequired = formFields.find(
      (f) => f.required !== false && !String(draft[f.key] ?? "").trim()
    );
    if (missingRequired) {
      toast.error(`${missingRequired.label} is required`);
      return;
    }

    const nextRow = {
      id: `${category.slice(0, 3).toUpperCase()}-${rows.length + 101}`,
      ...draft,
      status: draft.status || (isUploadModule ? "Completed" : "Active"),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    setRows((prev) => [nextRow, ...prev]);
    setModalOpen(false);
    toast.success(
      isUploadModule
        ? `${title} batch processed & added`
        : `New entry added to ${title}`
    );
  };

  const handleExportCsv = () => {
    if (!filteredRows.length) {
      toast.error("No rows available to export");
      return;
    }

    const header = columns.map((c) => `"${c.label}"`).join(",");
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
      {/* MODULE HEADER */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          {Icon && (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 text-white shadow-md shadow-orange-500/25">
              <Icon size={21} />
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-100">
                {category}
              </span>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {title}
              </h1>
              <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10.5px] font-bold text-orange-700 ring-1 ring-orange-200/80">
                {rows.length} Records
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px]">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <motion.button
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-700"
          >
            <Download size={14} />
            Export CSV
          </motion.button>

          {formFields.length > 0 && (
            <motion.button
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              type="button"
              onClick={handleOpenModal}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/25 transition-all hover:brightness-105"
            >
              {isUploadModule ? <Upload size={14} /> : <Plus size={15} />}
              {actionLabel}
            </motion.button>
          )}
        </div>
      </div>

      {/* KPI SUMMARY STRIP */}
      {summaryCards.length > 0 && (
        <div
          className={`grid grid-cols-1 gap-3.5 sm:grid-cols-2 ${
            summaryCards.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {summaryCards.map((card, idx) => (
            <motion.div
              key={card.label}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.32,
                delay: idx * 0.04,
                ease: EASE_OUT_EXPO,
              }}
              className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-xs ring-1 ring-slate-900/[0.05] backdrop-blur-xl"
            >
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                {card.label}
              </p>
              <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-900">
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

      {/* DATA TABLE */}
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
              placeholder={`Search in ${title}...`}
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-xs font-medium text-slate-800 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
            />
          </div>

          {derivedFilterOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {["ALL", ...derivedFilterOptions].map((option) => (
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
                    className={`px-4 py-3 ${
                      col.align === "right" ? "text-right" : ""
                    }`}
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
                    key={row.id || row.code || row.enrolmentNo || idx}
                    className="transition-colors hover:bg-blue-50/40"
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-4 py-3 text-slate-700 ${
                          col.align === "right" ? "text-right font-semibold" : ""
                        }`}
                      >
                        {col.render ? (
                          col.render(row)
                        ) : col.key === "status" ? (
                          <StatusBadge status={row[col.key]} />
                        ) : (
                          row[col.key]
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / PROCESS MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="w-full max-w-md rounded-3xl border border-white bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    {isUploadModule ? (
                      <FileSpreadsheet size={18} />
                    ) : (
                      <Sparkles size={18} />
                    )}
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      {actionLabel}
                    </h2>
                    <p className="text-[11px] text-slate-400">{title}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreate} className="mt-4 space-y-3">
                {formFields.map((field) => (
                  <div key={field.key}>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {field.label}
                    </label>
                    {field.type === "select" ? (
                      <select
                        value={draft[field.key] ?? ""}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                        className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600 focus:bg-white"
                      >
                        {(field.options || []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type || "text"}
                        value={draft[field.key] ?? ""}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                        placeholder={field.placeholder || ""}
                        className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-medium text-slate-900 outline-none focus:border-blue-600 focus:bg-white"
                      />
                    )}
                  </div>
                ))}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 text-xs font-bold text-white shadow-sm hover:brightness-105"
                  >
                    <CheckCircle2 size={14} />
                    Save Entry
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
