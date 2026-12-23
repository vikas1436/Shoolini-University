import { Suspense, useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowLeft,
  Building2,
  ChevronDown,
  ChevronRight,
  Gauge,
  Home,
  LayoutGrid,
  LogOut,
  MoreVertical,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { toast } from "sonner";

import Logo from "./Logo";
import { usePortal } from "../context/usePortal";
import {
  MENU_CATEGORIES,
  MENU_ROUTE_META,
  TOTAL_MENU_MODULES,
} from "../data/menuConfig";
import { CAMPUSES, ROUTE_TITLES } from "../data/portalData";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
const CURRENT_YEAR = new Date().getFullYear();

const RAIL_SHORT_LABELS = {
  master: "Master",
  transaction: "Txn",
  hostel: "Hostel",
  setup: "Setup",
  transport: "Bus",
  reports: "Reports",
};

const DASHBOARD_PARTICLES = [
  { id: "dp1", left: "8%", top: "18%", size: 7, color: "bg-orange-400/45 shadow-[0_0_12px_rgba(251,146,60,0.5)]", dy: -36, dx: 14, duration: 7.2, delay: 0 },
  { id: "dp2", left: "22%", top: "78%", size: 8, color: "bg-blue-500/40 shadow-[0_0_14px_rgba(59,130,246,0.45)]", dy: -42, dx: -12, duration: 8.1, delay: 0.7 },
  { id: "dp3", left: "42%", top: "14%", size: 6, color: "bg-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.45)]", dy: -32, dx: 16, duration: 6.9, delay: 0.4 },
  { id: "dp4", left: "58%", top: "82%", size: 8, color: "bg-cyan-500/45 shadow-[0_0_14px_rgba(6,182,212,0.45)]", dy: -38, dx: -14, duration: 7.6, delay: 1.3 },
  { id: "dp5", left: "74%", top: "24%", size: 7, color: "bg-rose-400/40 shadow-[0_0_12px_rgba(251,113,133,0.45)]", dy: -40, dx: 12, duration: 7.9, delay: 0.9 },
  { id: "dp6", left: "88%", top: "68%", size: 9, color: "bg-amber-400/40 shadow-[0_0_14px_rgba(251,191,36,0.45)]", dy: -44, dx: -16, duration: 8.5, delay: 1.6 },
  { id: "dp7", left: "92%", top: "30%", size: 6, color: "bg-blue-500/45 shadow-[0_0_12px_rgba(59,130,246,0.45)]", dy: -34, dx: 10, duration: 6.8, delay: 0.5 },
  { id: "dp8", left: "34%", top: "54%", size: 6, color: "bg-violet-400/40 shadow-[0_0_12px_rgba(167,139,250,0.45)]", dy: -28, dx: -10, duration: 7.4, delay: 1.9 },
];

function DashboardBackdrop({ spotX, spotY, prefersReducedMotion }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* ANIMATED LIQUID AURORA ORBS */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -75, 35, 0], y: [0, 55, -30, 0], scale: [1, 1.2, 0.92, 1] }
        }
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-orange-400/30 via-amber-300/25 to-rose-300/25 blur-[90px]"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 80, -35, 0], y: [0, -55, 30, 0], scale: [1, 0.9, 1.18, 1] }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-28 -left-24 h-[460px] w-[460px] rounded-full bg-gradient-to-tr from-blue-400/30 via-indigo-300/25 to-cyan-300/25 blur-[95px]"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 55, -45, 0], y: [0, -35, 30, 0], scale: [0.95, 1.18, 0.95] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[38%] top-[28%] h-[320px] w-[320px] rounded-full bg-gradient-to-r from-violet-300/20 via-fuchsia-200/18 to-sky-300/22 blur-[100px]"
      />

      {/* INTERACTIVE CURSOR SPOTLIGHT */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ x: spotX, y: spotY }}
          className="fixed left-0 top-0 hidden md:block"
        >
          <div
            className="h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(249,115,22,0.14) 0%, rgba(59,130,246,0.1) 42%, transparent 72%)",
            }}
          />
        </motion.div>
      )}

      {/* ARCHITECTURAL GRID */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(30, 58, 138, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 58, 138, 0.05) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse at center, black 45%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 45%, transparent 92%)",
        }}
      />

      {/* FLOWING ENERGY RIBBON WAVES */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="dashWaveBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="30%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="70%" stopColor="#6366f1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dashWaveOrange" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
            <stop offset="35%" stopColor="#f97316" stopOpacity="0.2" />
            <stop offset="75%" stopColor="#f59e0b" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dashBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <path
          d="M-80 230 C 260 110, 560 360, 900 220 C 1180 110, 1340 280, 1520 190"
          fill="none"
          stroke="url(#dashWaveBlue)"
          strokeWidth="2"
        />
        <path
          d="M-80 510 C 280 620, 620 390, 940 520 C 1190 610, 1360 440, 1520 530"
          fill="none"
          stroke="url(#dashWaveOrange)"
          strokeWidth="2"
        />

        {!prefersReducedMotion && (
          <>
            <motion.path
              d="M-80 230 C 260 110, 560 360, 900 220 C 1180 110, 1340 280, 1520 190"
              fill="none"
              stroke="url(#dashBeam)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="200 1600"
              animate={{ strokeDashoffset: [1800, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M-80 510 C 280 620, 620 390, 940 520 C 1190 610, 1360 440, 1520 530"
              fill="none"
              stroke="url(#dashWaveOrange)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="220 1580"
              animate={{ strokeDashoffset: [0, 1800] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}
      </svg>

      {/* ROTATING ORBITAL RINGS */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="relative h-[560px] w-[560px] rounded-full border border-blue-500/10 sm:h-[720px] sm:w-[720px]"
        >
          <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-orange-400/75 shadow-[0_0_14px_rgba(251,146,60,0.85)]" />
        </motion.div>
      </div>

      {/* DIAGONAL SHIMMER SWEEP */}
      {!prefersReducedMotion && (
        <div className="absolute -inset-y-1/2 inset-x-0 rotate-12">
          <motion.div
            animate={{ x: ["-30vw", "125vw"] }}
            transition={{
              duration: 9.5,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
            className="h-full w-64 bg-gradient-to-r from-transparent via-white/45 to-transparent blur-2xl"
          />
        </div>
      )}

      {/* FLOATING LUMINOUS PARTICLES */}
      {DASHBOARD_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, p.dy, 0],
                  x: [0, p.dx, 0],
                  opacity: [0.3, 0.9, 0.3],
                  scale: [0.85, 1.35, 0.85],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute rounded-full ${p.color}`}
        />
      ))}
    </div>
  );
}

function SidebarTree({
  search,
  setSearch,
  expandedCatId,
  setExpandedCatId,
  onNavigateModule,
  onCloseMobile,
}) {
  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return MENU_CATEGORIES;
    return MENU_CATEGORIES.map((cat) => ({
      ...cat,
      modules: cat.modules.filter(
        (m) =>
          m.label.toLowerCase().includes(q) ||
          (m.keywords || "").toLowerCase().includes(q) ||
          cat.label.toLowerCase().includes(q)
      ),
    })).filter((cat) => cat.modules.length > 0);
  }, [search]);

  const matchedCount = useMemo(
    () =>
      filteredCategories.reduce((sum, cat) => sum + cat.modules.length, 0),
    [filteredCategories]
  );

  return (
    <div className="flex h-full flex-col">
      {/* TOTAL MODULE COUNTER HEADER */}
      <div className="border-b border-slate-100 px-3 pb-3 pt-1">
        <div className="flex items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-[#0B2351] to-[#173B7E] px-3 py-2 text-white shadow-sm">
          <div className="flex items-center gap-2">
            <LayoutGrid size={14} className="text-amber-300" />
            <span className="text-[11px] font-bold tracking-wide">
              ERP Modules
            </span>
          </div>
          <span className="rounded-full bg-orange-500 px-2 py-0.5 text-[10.5px] font-extrabold text-white shadow-xs">
            Total: {TOTAL_MENU_MODULES}
          </span>
        </div>

        {/* LIVE MODULE FILTER */}
        <div className="relative mt-2.5">
          <Search
            size={13}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${TOTAL_MENU_MODULES} modules...`}
            className="h-8 w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-8 pr-7 text-[11.5px] font-medium text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:bg-white"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              aria-label="Clear module filter"
            >
              <X size={12} />
            </button>
          )}
        </div>

        {search.trim() && (
          <p className="mt-1.5 text-[10px] font-semibold text-slate-400">
            Showing {matchedCount} of {TOTAL_MENU_MODULES} modules
          </p>
        )}
      </div>

      {/* 6 CATEGORY ACCORDIONS WITH MODULE COUNTS */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-2.5 py-3">
        <NavLink
          to="/home"
          onClick={onCloseMobile}
          className={({ isActive }) =>
            `flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
              isActive
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm"
                : "text-slate-700 hover:bg-slate-100"
            }`
          }
        >
          <span className="flex items-center gap-2.5">
            <Home size={15} />
            Home Dashboard
          </span>
        </NavLink>

        {filteredCategories.map((cat) => {
          const Icon = cat.icon;
          const isExpanded = search.trim()
            ? true
            : expandedCatId === cat.id;

          return (
            <div
              key={cat.id}
              className="overflow-hidden rounded-xl border border-slate-200/70 bg-white/75"
            >
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCatId((prev) =>
                      prev === cat.id ? null : cat.id
                    )
                  }
                  className="flex min-w-0 flex-1 items-center gap-2.5 px-2.5 py-2 text-left text-xs font-bold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${cat.accent} text-white shadow-2xs`}
                  >
                    <Icon size={13} />
                  </span>
                  <span className="truncate">{cat.label}</span>
                  <span
                    className={`ml-auto shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ring-1 ${cat.badgeTone}`}
                  >
                    {cat.modules.length}
                  </span>
                  <ChevronDown
                    size={13}
                    className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden border-t border-slate-100 bg-slate-50/60"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 px-3 py-1.5">
                      <span className="text-[10px] font-semibold text-slate-400">
                        {cat.modules.length} Modules
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateModule(cat.basePath);
                          onCloseMobile?.();
                        }}
                        className="text-[10px] font-bold text-blue-600 hover:underline"
                      >
                        View All
                      </button>
                    </div>

                    <div className="max-h-64 space-y-0.5 overflow-y-auto p-1.5">
                      {cat.modules.map((mod) => (
                        <NavLink
                          key={mod.path}
                          to={mod.path}
                          onClick={onCloseMobile}
                          className={({ isActive }) =>
                            `flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                              isActive
                                ? "bg-orange-500 font-semibold text-white shadow-2xs"
                                : "text-slate-600 hover:bg-white hover:text-blue-700"
                            }`
                          }
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-50" />
                          <span className="truncate">{mod.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* UTILITY PAGES */}
        <div className="space-y-1 border-t border-slate-100 pt-2">
          <NavLink
            to="/analytics"
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            <Gauge size={15} />
            Analytics
          </NavLink>
          <NavLink
            to="/settings"
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            <Settings size={15} />
            Portal Settings
          </NavLink>
        </div>
      </nav>
    </div>
  );
}

export default function PortalLayout() {
  const { auth, campus, setCampus, signOut } = usePortal();
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const spotY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [menuSearch, setMenuSearch] = useState("");
  const [expandedCatId, setExpandedCatId] = useState(() => {
    const activeCat = MENU_CATEGORIES.find((cat) =>
      location.pathname.startsWith(cat.basePath)
    );
    return activeCat?.id || null;
  });

  const routeMeta = MENU_ROUTE_META[location.pathname];
  const pageTitle =
    routeMeta?.title || ROUTE_TITLES[location.pathname] || "Home";
  const isHome = location.pathname === "/home";

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileMenuOpen((prev) => !prev);
    } else {
      setSidebarExpanded((prev) => !prev);
    }
  };

  const handleRailCategoryClick = (cat) => {
    setExpandedCatId(cat.id);
    setSidebarExpanded(true);
  };

  const handleMyShoolini = () => {
    if (!isHome) {
      navigate("/home");
      toast.info("Returned to eLOGiPay Home");
    } else {
      toast.success("Connected to myShoolini ERP Session", {
        description: `Active campus: ${campus} • ${TOTAL_MENU_MODULES} Modules Loaded`,
      });
    }
  };

  const handleSignOut = () => {
    setUserMenuOpen(false);
    signOut();
    toast.success("Signed out safely");
    navigate("/login", { replace: true });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-gradient-to-br from-[#F0F4FC] via-[#F5F7FE] to-[#FFF7ED] text-slate-900"
    >
      <DashboardBackdrop
        spotX={spotX}
        spotY={spotY}
        prefersReducedMotion={prefersReducedMotion}
      />

      {(campusMenuOpen || userMenuOpen) && (
        <div
          aria-hidden="true"
          onClick={() => {
            setCampusMenuOpen(false);
            setUserMenuOpen(false);
          }}
          className="fixed inset-0 z-30"
        />
      )}

      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-gradient-to-r from-[#0B2351] via-[#12326E] to-[#173B7E] text-white shadow-[0_8px_30px_rgba(11,35,81,0.22)]">
        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-5">
          {/* LEFT: eLOGiPay Brand + 3-Dot Modules Trigger */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              onClick={() => navigate("/home")}
              className="flex shrink-0 items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-slate-900 shadow-sm ring-1 ring-white/80 transition-shadow hover:shadow-md sm:px-4 sm:py-2"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500" />
              <span className="text-xs font-extrabold tracking-tight sm:text-sm">
                eLOGiPay{" "}
                <span className="hidden font-semibold text-slate-500 sm:inline">
                  System
                </span>
              </span>
            </motion.button>

            <button
              type="button"
              onClick={handleToggleSidebar}
              aria-label="Toggle 6-Category ERP Modules Menu"
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:px-3"
            >
              <MoreVertical size={17} />
              <span className="hidden sm:inline">Modules</span>
              <span className="rounded-full bg-orange-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                {TOTAL_MENU_MODULES}
              </span>
            </button>
          </div>

          {/* CENTER: GO BACK TO myShoolini CTA */}
          <div className="hidden items-center md:flex">
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              onClick={handleMyShoolini}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 px-4 py-2 text-xs font-bold text-white shadow-[0_6px_20px_-4px_rgba(249,115,22,0.65)] ring-1 ring-white/25 transition-all hover:brightness-105 lg:text-[13px]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-700 group-hover:left-[150%]"
              />
              <ArrowLeft
                size={14}
                className="transition-transform group-hover:-translate-x-0.5"
              />
              Go back to myShoolini
            </motion.button>
          </div>

          {/* RIGHT: CAMPUS SELECTOR + USER PROFILE */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  setCampusMenuOpen((prev) => !prev);
                  setUserMenuOpen(false);
                }}
                className="flex h-9 items-center gap-2 rounded-xl bg-white/95 px-3 text-xs font-bold tracking-tight text-slate-800 shadow-xs transition-all hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 lg:min-w-[205px] lg:justify-between"
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <Building2 size={14} className="shrink-0 text-blue-700" />
                  <span className="truncate">{campus}</span>
                </span>
                <ChevronDown
                  size={14}
                  className={`shrink-0 text-slate-500 transition-transform duration-200 ${
                    campusMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {campusMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl"
                  >
                    <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Select Campus
                    </p>
                    {CAMPUSES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setCampus(item);
                          setCampusMenuOpen(false);
                          toast.success(`Switched to ${item}`);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                          campus === item
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className="truncate">{item}</span>
                        {campus === item && (
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen((prev) => !prev);
                  setCampusMenuOpen(false);
                }}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1 pl-1 pr-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:pr-3"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-orange-600 shadow-xs">
                  <User size={15} />
                </span>
                <span className="hidden max-w-[120px] truncate sm:inline">
                  {auth?.displayName || "Kundan Singh"}
                </span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${
                    userMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 text-slate-800 shadow-xl"
                  >
                    <div className="rounded-xl bg-slate-50 px-3 py-2.5">
                      <p className="text-xs font-bold text-slate-900">
                        {auth?.displayName || "Kundan Singh"}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {auth?.role || "Accounts Administrator"} • @
                        {auth?.username || "demo"}
                      </p>
                    </div>

                    <div className="mt-1.5 space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          navigate("/settings");
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
                      >
                        <ShieldCheck size={14} className="text-blue-600" />
                        Portal Settings
                      </button>

                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                      >
                        <LogOut size={14} />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* BODY: COLLAPSIBLE 6-CATEGORY SIDEBAR + WORKSPACE */}
      <div className="relative z-10 flex flex-1">
        {/* DESKTOP SIDEBAR */}
        <motion.aside
          initial={false}
          animate={{ width: sidebarExpanded ? 296 : 74 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] shrink-0 flex-col border-r border-slate-200/80 bg-white/85 pt-3 shadow-[4px_0_24px_-12px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:top-16 sm:h-[calc(100dvh-4rem)] lg:flex"
        >
          {sidebarExpanded ? (
            <SidebarTree
              search={menuSearch}
              setSearch={setMenuSearch}
              expandedCatId={expandedCatId}
              setExpandedCatId={setExpandedCatId}
              onNavigateModule={(path) => navigate(path)}
            />
          ) : (
            <div className="flex flex-1 flex-col items-center gap-1.5 px-1.5 pb-3">
              <button
                type="button"
                onClick={() => setSidebarExpanded(true)}
                title={`Open All ERP Modules (${TOTAL_MENU_MODULES})`}
                className="mb-1 flex h-12 w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-gradient-to-br from-[#0B2351] to-[#173B7E] text-white shadow-sm transition-transform hover:scale-[1.03]"
              >
                <LayoutGrid size={16} className="text-amber-300" />
                <span className="text-[9px] font-bold tracking-wide">
                  Menu
                </span>
              </button>

              {MENU_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = location.pathname.startsWith(cat.basePath);
                const shortLabel = RAIL_SHORT_LABELS[cat.id] || cat.label;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleRailCategoryClick(cat)}
                    title={`${cat.label} (${cat.modules.length} Modules)`}
                    className={`relative flex h-12 w-full flex-col items-center justify-center gap-0.5 rounded-xl transition-all ${
                      active
                        ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-blue-50/90 hover:text-blue-700"
                    }`}
                  >
                    <Icon size={17} />
                    <span className="text-[9.5px] font-semibold leading-none tracking-tight">
                      {shortLabel}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleSignOut}
                title="Sign Out"
                className="mt-auto flex h-11 w-full flex-col items-center justify-center gap-0.5 rounded-xl text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
              >
                <LogOut size={16} />
                <span className="text-[9px] font-semibold leading-none">
                  Logout
                </span>
              </button>
            </div>
          )}
        </motion.aside>

        {/* MOBILE / TABLET SLIDE-OVER DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-xs lg:hidden"
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[90vw] flex-col bg-white pt-3 shadow-2xl lg:hidden"
              >
                <div className="flex items-center justify-between px-4 pb-2">
                  <span className="text-sm font-extrabold text-slate-900">
                    eLOGiPay Modules
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Mobile quick campus switcher & back CTA */}
                <div className="space-y-2 border-b border-slate-100 px-3 pb-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleMyShoolini();
                    }}
                    className="flex h-9 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3 text-xs font-bold text-white shadow-sm"
                  >
                    <ArrowLeft size={14} />
                    Go back to myShoolini
                  </button>

                  <div className="sm:hidden">
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Active Campus
                    </label>
                    <select
                      value={campus}
                      onChange={(e) => {
                        setCampus(e.target.value);
                        toast.success(`Switched to ${e.target.value}`);
                      }}
                      className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600"
                    >
                      {CAMPUSES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="min-h-0 flex-1">
                  <SidebarTree
                    search={menuSearch}
                    setSearch={setMenuSearch}
                    expandedCatId={expandedCatId}
                    setExpandedCatId={setExpandedCatId}
                    onNavigateModule={(path) => navigate(path)}
                    onCloseMobile={() => setMobileMenuOpen(false)}
                  />
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* MAIN CONTENT AREA */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* BREADCRUMB STRIP */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white/75 px-4 py-2.5 backdrop-blur-md sm:px-6">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => navigate("/home")}
                className="flex items-center gap-1.5 rounded-lg px-1.5 py-0.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-700"
              >
                <Home size={13} />
                <span>Home</span>
              </button>

              {routeMeta?.categoryPath &&
                location.pathname !== routeMeta.categoryPath && (
                  <>
                    <ChevronRight size={13} className="text-slate-400" />
                    <button
                      type="button"
                      onClick={() => navigate(routeMeta.categoryPath)}
                      className="rounded-md px-1.5 py-0.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-700"
                    >
                      {routeMeta.category}
                    </button>
                  </>
                )}

              {!isHome && (
                <>
                  <ChevronRight size={13} className="text-slate-400" />
                  <span className="rounded-md bg-orange-50 px-2 py-0.5 text-orange-700 ring-1 ring-orange-200/80">
                    {pageTitle}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              {!isHome && (
                <button
                  type="button"
                  onClick={() => navigate("/home")}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700"
                >
                  <ArrowLeft size={12} />
                  Home
                </button>
              )}

              <span className="hidden items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[10.5px] font-bold text-blue-700 ring-1 ring-blue-200/80 sm:inline-flex">
                Total Modules: {TOTAL_MENU_MODULES}
              </span>

              <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80 md:inline-flex">
                <Sparkles size={11} />
                {campus}
              </span>
            </div>
          </div>

          <main className="relative flex-1 px-4 py-5 sm:px-6 lg:px-8">
            <Suspense
              fallback={
                <div className="flex min-h-[45dvh] items-center justify-center">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/90 bg-white/85 px-4 py-3 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur-md">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-orange-500/30 border-t-orange-500" />
                    Opening module...
                  </div>
                </div>
              }
            >
              <motion.div
                key={location.pathname}
                initial={
                  prefersReducedMotion ? undefined : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="mx-auto w-full max-w-7xl"
              >
                <Outlet />
              </motion.div>
            </Suspense>
          </main>

          <footer className="mt-auto border-t border-slate-200/75 bg-white/75 px-4 py-2.5 backdrop-blur-md sm:px-6">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
              <p className="text-[11px] text-slate-400">
                © {CURRENT_YEAR} eLOGiPay ERP • Shoolini University Portal
              </p>

              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3 py-1 shadow-2xs">
                <Logo
                  type="suyo"
                  alt="SUYOG"
                  className="h-6 w-auto max-w-[85px] mix-blend-multiply sm:h-7"
                />
                <span aria-hidden="true" className="h-4 w-px bg-slate-200" />
                <Logo
                  type="elogisol"
                  alt="ELOGISOL"
                  className="h-5 w-auto max-w-[85px] sm:h-6"
                />
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
