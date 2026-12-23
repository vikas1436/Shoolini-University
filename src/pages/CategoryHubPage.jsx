import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";

import { MENU_CATEGORIES } from "../data/menuConfig";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function CategoryHubPage({ categoryId }) {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");

  const category = useMemo(
    () =>
      MENU_CATEGORIES.find((cat) => cat.id === categoryId) || MENU_CATEGORIES[0],
    [categoryId]
  );

  const Icon = category.icon;

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return category.modules;
    return category.modules.filter(
      (mod) =>
        mod.label.toLowerCase().includes(q) ||
        (mod.keywords || "").toLowerCase().includes(q)
    );
  }, [category, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} text-white shadow-md`}
          >
            <Icon size={23} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {category.label} Directory
              </h1>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ${category.badgeTone}`}
              >
                {category.modules.length} Modules
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px]">
              {category.description}
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${category.label} modules...`}
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/75 pl-9 pr-3 text-xs font-medium text-slate-800 outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredModules.map((mod, idx) => (
          <motion.button
            key={mod.path}
            type="button"
            onClick={() => navigate(mod.path)}
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 12, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.28,
              delay: Math.min(idx * 0.02, 0.3),
              ease: EASE_OUT_EXPO,
            }}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/90 bg-white/85 p-4 text-left shadow-xs ring-1 ring-slate-900/[0.05] backdrop-blur-xl transition-all hover:border-orange-300/80 hover:bg-white hover:shadow-md"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-xs font-bold text-white shadow-xs`}
              >
                {idx + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900 group-hover:text-blue-700">
                  {mod.label}
                </p>
                <p className="mt-0.5 text-[10.5px] font-medium text-slate-400">
                  {category.label} Module
                </p>
              </div>
            </div>

            <ArrowRight
              size={15}
              className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-orange-600"
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
