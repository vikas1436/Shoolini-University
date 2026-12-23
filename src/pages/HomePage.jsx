import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, LayoutGrid, Search, Sparkles } from "lucide-react";

import Logo from "../components/Logo";
import { usePortal } from "../context/usePortal";
import {
  MENU_CATEGORIES,
  TOTAL_MENU_MODULES,
} from "../data/menuConfig";
import { formatINR, LAUNCHER_MODULES } from "../data/portalData";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function HomePage() {
  const { students, receipts, campus } = usePortal();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LAUNCHER_MODULES;
    return LAUNCHER_MODULES.filter(
      (mod) =>
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.badge.toLowerCase().includes(q)
    );
  }, [query]);

  const totalCollected = useMemo(
    () => receipts.reduce((sum, item) => sum + item.amount, 0),
    [receipts]
  );

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center py-2 sm:py-4">
      {/* CENTERED SHOOLINI UNIVERSITY LOGO LOCKUP */}
      <div className="relative flex flex-col items-center text-center">
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.8, 0.45], scale: [0.6, 1.12, 1] }}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            className="pointer-events-none absolute -top-2 h-24 w-72 rounded-full bg-gradient-to-r from-orange-300/35 via-blue-300/25 to-rose-300/35 blur-2xl sm:w-96"
          />
        )}

        <motion.div
          initial={
            prefersReducedMotion
              ? undefined
              : { opacity: 0, y: -18, scale: 0.86, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ type: "spring", stiffness: 210, damping: 20 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
          className="relative"
        >
          <Logo
            type="shoolini"
            alt="Shoolini University"
            className="h-16 w-auto max-w-[260px] drop-shadow-[0_6px_18px_rgba(15,23,42,0.08)] sm:h-20 sm:max-w-[320px]"
          />

          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{
                maskImage:
                  "radial-gradient(ellipse at center, black 45%, transparent 80%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at center, black 45%, transparent 80%)",
              }}
            >
              <motion.span
                initial={{ x: "-130%" }}
                animate={{ x: "230%" }}
                transition={{ duration: 1, delay: 0.35, ease: "easeInOut" }}
                className="block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              />
            </div>
          )}
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14 }}
          className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-slate-500"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-white/90 px-3 py-1 text-orange-700 shadow-2xs">
            <Sparkles size={12} />
            {campus}
          </span>
          <span className="rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-slate-600 shadow-2xs">
            {students.length} Students • {formatINR(totalCollected)} Collected
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-blue-200/80 bg-blue-50/90 px-3 py-1 text-blue-700 shadow-2xs">
            <LayoutGrid size={12} />
            {TOTAL_MENU_MODULES} Total ERP Modules
          </span>
        </motion.div>
      </div>

      {/* QUICK MODULE SEARCH */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.18 }}
        className="mt-5 w-full max-w-md"
      >
        <div className="relative">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Quick search pinned modules..."
            className="h-10 w-full rounded-2xl border border-white/90 bg-white/85 pl-10 pr-4 text-xs font-medium text-slate-800 shadow-sm ring-1 ring-slate-900/[0.05] backdrop-blur-xl outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
          />
        </div>
      </motion.div>

      {/* 11 PINNED ORANGE LAUNCHER MODULES */}
      <div className="mt-5 flex w-full flex-wrap justify-center gap-3.5 sm:gap-4">
        {filteredModules.length === 0 ? (
          <div className="w-full rounded-2xl border border-slate-200/80 bg-white/80 py-8 text-center text-xs font-medium text-slate-500">
            No pinned module matches &ldquo;{query}&rdquo;. Try the sidebar search for all {TOTAL_MENU_MODULES} modules.
          </div>
        ) : (
          filteredModules.map((mod, idx) => {
            const Icon = mod.icon;

            return (
              <motion.button
                key={mod.id}
                type="button"
                onClick={() => navigate(mod.path)}
                initial={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: 18, scale: 0.95 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 22,
                  delay: 0.06 + idx * 0.03,
                }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className={`group relative flex w-full items-center gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-r ${mod.gradient} p-3.5 text-left text-white shadow-[0_12px_28px_-10px_rgba(234,88,12,0.55)] ring-1 ring-white/25 transition-shadow duration-300 hover:shadow-[0_18px_36px_-10px_rgba(234,88,12,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-700 group-hover:left-[155%]"
                />

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon size={21} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="truncate text-[14.5px] font-bold tracking-tight">
                      {mod.title}
                    </h2>
                    <ArrowRight
                      size={15}
                      className="shrink-0 opacity-75 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </div>
                  <p className="mt-0.5 truncate text-[11px] font-medium text-orange-50/90">
                    {mod.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })
        )}
      </div>

      {/* 6 MAIN CATEGORIES DIRECTORY SUMMARY */}
      <div className="mt-8 w-full">
        <div className="mb-3 flex items-center justify-between px-1">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Browse All 6 Categories
          </h2>
          <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[10.5px] font-bold text-white">
            Total Modules: {TOTAL_MENU_MODULES}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {MENU_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.id}
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => navigate(cat.basePath)}
                className="group flex flex-col items-start justify-between rounded-2xl border border-white/90 bg-white/85 p-3.5 text-left shadow-xs ring-1 ring-slate-900/[0.05] backdrop-blur-xl transition-all hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent} text-white shadow-xs`}
                  >
                    <Icon size={16} />
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10.5px] font-extrabold ring-1 ${cat.badgeTone}`}
                  >
                    {cat.modules.length}
                  </span>
                </div>
                <p className="mt-2.5 text-xs font-bold text-slate-900 group-hover:text-blue-700">
                  {cat.order}. {cat.label}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
