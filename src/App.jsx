import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  LogOut,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

import Logo from "./components/Logo";

const PAYMENT_GUIDE_URL =
  "https://www.youtube.com/watch?v=0fkSCemHBSo";

const FORGOT_PASSWORD_URL =
  "http://103.205.64.183/ResetCollege/";

const DEMO_USERNAME = "demo";
const DEMO_PASSWORD = "Demo@123";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
const CURRENT_YEAR = new Date().getFullYear();

const LOGIN_GUIDELINES = [
  {
    id: 1,
    content: (
      <>
        Your username and password will initially be your{" "}
        <strong className="font-semibold text-slate-900">
          Enrolment Number
        </strong>
        .
      </>
    ),
  },
  {
    id: 2,
    content:
      "It is recommended to change your password upon first login.",
  },
  {
    id: 3,
    content: (
      <>
        If your standard credentials do not work, try inserting slashes such as{" "}
        <code className="rounded-md border border-slate-200/90 bg-slate-100/90 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-800">
          GF/2024/0001
        </code>{" "}
        when your enrolment number is{" "}
        <code className="rounded-md border border-slate-200/90 bg-slate-100/90 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-800">
          GF20240001
        </code>
        .
      </>
    ),
  },
];

const BACKGROUND_PARTICLES = [
  { id: "p1", left: "7%", top: "20%", size: 8, color: "bg-blue-500/45 shadow-[0_0_12px_rgba(59,130,246,0.45)]", dy: -46, dx: 18, duration: 6.5, delay: 0 },
  { id: "p2", left: "15%", top: "74%", size: 10, color: "bg-indigo-500/40 shadow-[0_0_14px_rgba(99,102,241,0.4)]", dy: -54, dx: -16, duration: 7.5, delay: 0.8 },
  { id: "p3", left: "26%", top: "14%", size: 7, color: "bg-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.4)]", dy: -38, dx: 20, duration: 6.8, delay: 0.4 },
  { id: "p4", left: "40%", top: "82%", size: 9, color: "bg-cyan-500/45 shadow-[0_0_14px_rgba(6,182,212,0.45)]", dy: -48, dx: 14, duration: 7.2, delay: 1.5 },
  { id: "p5", left: "53%", top: "16%", size: 8, color: "bg-blue-600/40 shadow-[0_0_12px_rgba(37,99,235,0.4)]", dy: -40, dx: -16, duration: 6.2, delay: 1.1 },
  { id: "p6", left: "64%", top: "80%", size: 11, color: "bg-violet-500/35 shadow-[0_0_14px_rgba(139,92,246,0.4)]", dy: -56, dx: 18, duration: 8.2, delay: 0.3 },
  { id: "p7", left: "77%", top: "20%", size: 7, color: "bg-sky-500/45 shadow-[0_0_12px_rgba(14,165,233,0.45)]", dy: -42, dx: -20, duration: 6.9, delay: 1.9 },
  { id: "p8", left: "89%", top: "66%", size: 9, color: "bg-rose-500/40 shadow-[0_0_14px_rgba(244,63,94,0.4)]", dy: -50, dx: -14, duration: 7.6, delay: 0.9 },
  { id: "p9", left: "93%", top: "34%", size: 8, color: "bg-blue-500/45 shadow-[0_0_12px_rgba(59,130,246,0.45)]", dy: -44, dx: 16, duration: 6.7, delay: 0.6 },
  { id: "p10", left: "5%", top: "49%", size: 7, color: "bg-indigo-500/45 shadow-[0_0_12px_rgba(99,102,241,0.45)]", dy: -36, dx: 16, duration: 6.4, delay: 1.7 },
  { id: "p11", left: "48%", top: "52%", size: 6, color: "bg-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.4)]", dy: -34, dx: -14, duration: 5.8, delay: 1.3 },
  { id: "p12", left: "84%", top: "14%", size: 8, color: "bg-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.4)]", dy: -40, dx: -16, duration: 7.1, delay: 2.2 },
];

const SUCCESS_BURST_PARTICLES = [
  { id: "s1", x: 0, y: -38, color: "bg-emerald-500" },
  { id: "s2", x: 27, y: -27, color: "bg-blue-500" },
  { id: "s3", x: 38, y: 0, color: "bg-teal-400" },
  { id: "s4", x: 27, y: 27, color: "bg-indigo-500" },
  { id: "s5", x: 0, y: 38, color: "bg-emerald-400" },
  { id: "s6", x: -27, y: 27, color: "bg-sky-500" },
  { id: "s7", x: -38, y: 0, color: "bg-emerald-500" },
  { id: "s8", x: -27, y: -27, color: "bg-rose-400" },
];

function BackgroundBackdrop({ smoothX, smoothY, prefersReducedMotion }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* DYNAMIC LIQUID AURORA ORBS */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -90, 40, 0],
                y: [0, 70, -35, 0],
                scale: [1, 1.22, 0.9, 1],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-24 -top-28 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-blue-500/35 via-cyan-400/25 to-indigo-500/30 blur-[85px]"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 95, -40, 0],
                y: [0, -70, 35, 0],
                scale: [1, 0.88, 1.18, 1],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 -left-24 h-[480px] w-[480px] rounded-full bg-gradient-to-tr from-indigo-500/35 via-blue-400/25 to-violet-400/30 blur-[90px]"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 75, -60, 0],
                y: [0, 50, -45, 0],
                scale: [1, 1.2, 0.92, 1],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[22%] top-[14%] h-[360px] w-[360px] rounded-full bg-gradient-to-r from-rose-400/25 via-fuchsia-300/20 to-amber-300/20 blur-[95px]"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -65, 55, 0],
                y: [0, -50, 40, 0],
                scale: [0.95, 1.15, 0.95],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] right-[16%] h-[320px] w-[320px] rounded-full bg-gradient-to-tl from-cyan-400/30 via-sky-300/25 to-blue-400/25 blur-[90px]"
      />

      {/* INTERACTIVE CURSOR SPOTLIGHT */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          className="fixed left-0 top-0"
        >
          <div
            className="h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(99,102,241,0.11) 42%, transparent 72%)",
            }}
          />
        </motion.div>
      )}

      {/* ARCHITECTURAL GRID */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(37, 99, 235, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.055) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 45%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 45%, transparent 92%)",
        }}
      />

      {/* ANIMATED FLOWING DNA / ENERGY RIBBON WAVES */}
      <motion.svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        animate={prefersReducedMotion ? undefined : { y: [0, -14, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="waveBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="25%" stopColor="#3b82f6" stopOpacity="0.22" />
            <stop offset="75%" stopColor="#6366f1" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="waveRose" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0" />
            <stop offset="30%" stopColor="#f43f5e" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#6366f1" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="pulseBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Base gentle waves */}
        <path
          d="M-80 260 C 240 130, 520 390, 840 250 C 1140 120, 1320 310, 1520 210"
          fill="none"
          stroke="url(#waveBlue)"
          strokeWidth="2"
        />
        <path
          d="M-80 490 C 260 610, 560 350, 880 490 C 1160 610, 1340 420, 1520 510"
          fill="none"
          stroke="url(#waveRose)"
          strokeWidth="2"
        />
        <path
          d="M-80 375 C 300 280, 620 470, 960 365 C 1220 285, 1380 395, 1520 345"
          fill="none"
          stroke="url(#waveBlue)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        {/* Traveling light streaks along waves */}
        {!prefersReducedMotion && (
          <>
            <motion.path
              d="M-80 260 C 240 130, 520 390, 840 250 C 1140 120, 1320 310, 1520 210"
              fill="none"
              stroke="url(#pulseBeam)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="220 1580"
              animate={{ strokeDashoffset: [1800, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M-80 490 C 260 610, 560 350, 880 490 C 1160 610, 1340 420, 1520 510"
              fill="none"
              stroke="url(#waveRose)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="240 1560"
              animate={{ strokeDashoffset: [0, 1800] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}
      </motion.svg>

      {/* ROTATING ORBITAL RINGS */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          className="relative h-[640px] w-[640px] rounded-full border border-blue-500/15"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-500/75 shadow-[0_0_16px_rgba(59,130,246,0.85)]" />
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400/70 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
        </motion.div>
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
          className="relative h-[920px] w-[920px] rounded-full border border-dashed border-indigo-500/15"
        >
          <span className="absolute bottom-8 right-[20%] h-2.5 w-2.5 rounded-full bg-indigo-500/70 shadow-[0_0_14px_rgba(99,102,241,0.8)]" />
          <span className="absolute left-[18%] top-12 h-2 w-2 rounded-full bg-rose-400/70 shadow-[0_0_12px_rgba(251,113,133,0.8)]" />
        </motion.div>
      </div>

      {/* DIAGONAL AMBIENT LIGHT SWEEP */}
      {!prefersReducedMotion && (
        <div className="absolute -inset-y-1/2 inset-x-0 rotate-12">
          <motion.div
            animate={{ x: ["-30vw", "125vw"] }}
            transition={{
              duration: 8.5,
              repeat: Infinity,
              repeatDelay: 2.5,
              ease: "easeInOut",
            }}
            className="h-full w-72 bg-gradient-to-r from-transparent via-white/55 to-transparent blur-2xl"
          />
        </div>
      )}

      {/* FLOATING LUMINOUS PARTICLES */}
      {BACKGROUND_PARTICLES.map((particle) => (
        <motion.span
          key={particle.id}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, particle.dy, 0],
                  x: [0, particle.dx, 0],
                  opacity: [0.3, 0.9, 0.3],
                  scale: [0.85, 1.35, 0.85],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute rounded-full ${particle.color}`}
        />
      ))}
    </div>
  );
}

function PortalHeader({ prefersReducedMotion }) {
  return (
    <motion.header
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="relative z-10 shrink-0 border-b border-white/80 bg-white/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:h-[58px] sm:px-6 lg:px-10">
        <div className="flex min-w-0 items-center gap-2.5">
          <motion.span
            whileHover={prefersReducedMotion ? undefined : { rotate: 8, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm shadow-blue-600/25"
          >
            <GraduationCap size={17} />
          </motion.span>

          <div className="min-w-0">
            <p className="truncate text-xs font-bold tracking-tight text-slate-900 sm:text-sm">
              <span className="sm:hidden">University ERP</span>
              <span className="hidden sm:inline">Shoolini University ERP</span>
            </p>
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 sm:text-[11px]">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">
                <span className="sm:hidden">Student Portal</span>
                <span className="hidden sm:inline">
                  Student &amp; Faculty Portal
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3.5">
          <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-slate-400 md:inline">
            Powered by
          </span>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-2 py-1 shadow-xs sm:gap-3.5 sm:px-3.5 sm:py-1">
            <Logo
              type="elogisol"
              alt="ELOGISOL"
              className="h-5 w-auto max-w-[74px] sm:h-6 sm:max-w-[108px]"
            />

            <span
              aria-hidden="true"
              className="h-4 w-px bg-slate-200 sm:h-5"
            />

            <Logo
              type="suyo"
              alt="SUYOG"
              className="h-6 w-auto max-w-[72px] mix-blend-multiply sm:h-7 sm:max-w-[108px]"
            />
          </div>
        </div>
      </div>
    </motion.header>
  );
}

function GuidelinesCard({ prefersReducedMotion }) {
  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
      className="overflow-hidden rounded-2xl border border-white/90 bg-white/75 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_14px_34px_-10px_rgba(15,23,42,0.09)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl"
    >
      <div className="flex items-center gap-3 border-b border-slate-100/90 bg-gradient-to-r from-amber-50/85 via-amber-50/40 to-white/80 px-4 py-2.5 sm:px-5">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [0, -6, 6, -4, 0] }
          }
          transition={{
            duration: 2.4,
            repeat: Infinity,
            repeatDelay: 4,
            ease: "easeInOut",
          }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100/90 text-amber-700 ring-1 ring-amber-200/80"
        >
          <AlertTriangle size={16} />
        </motion.div>

        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-bold tracking-tight text-slate-900">
            Attention!
          </h2>
          <p className="text-[11px] font-medium text-amber-800/90">
            Important login instructions for portal users
          </p>
        </div>

        <span className="hidden rounded-full border border-amber-200/90 bg-white px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-amber-700 shadow-2xs sm:inline-flex">
          Important
        </span>
      </div>

      <ol className="divide-y divide-slate-100/80 px-4 py-0.5 sm:px-5">
        {LOGIN_GUIDELINES.map((item, index) => (
          <motion.li
            key={item.id}
            initial={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.22 + index * 0.08,
              ease: EASE_OUT_EXPO,
            }}
            className="flex items-start gap-3 py-2 transition-transform duration-200 hover:translate-x-1 xl:py-2.5"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[11px] font-bold text-blue-700 ring-1 ring-blue-100">
              {item.id}
            </span>
            <p className="min-w-0 text-[12px] leading-snug text-slate-600 xl:text-[12.5px] xl:leading-relaxed">
              {item.content}
            </p>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  );
}

function PaymentGuideCard({ prefersReducedMotion }) {
  return (
    <motion.a
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT_EXPO }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
      href={PAYMENT_GUIDE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-white/90 bg-white/75 p-3 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_30px_-10px_rgba(37,99,235,0.16)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl transition-colors duration-300 hover:border-blue-300/80 hover:bg-white/95 hover:shadow-[0_16px_36px_-10px_rgba(37,99,235,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 xl:p-3.5"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/25 transition-transform duration-300 group-hover:scale-105">
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute inset-0 rounded-xl bg-blue-500/40"
          />
        )}
        <PlayCircle size={20} className="relative z-10" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[13.5px] font-bold tracking-tight text-slate-900">
            Online Payment Guide
          </h3>
          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 ring-1 ring-blue-100">
            Video Tutorial
          </span>
        </div>

        <p className="mt-0.5 text-[11.5px] leading-snug text-slate-500">
          Click here to watch the step-by-step online payment tutorial.
        </p>
      </div>

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-blue-600 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </motion.a>
  );
}

function SuccessView({ username, loginTime, onSignOut, prefersReducedMotion }) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
      className="py-4 text-center sm:py-6"
    >
      <div className="relative mx-auto mb-3.5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70">
        {!prefersReducedMotion &&
          SUCCESS_BURST_PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              aria-hidden="true"
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{
                x: particle.x,
                y: particle.y,
                scale: [0, 1.3, 0],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 0.75, delay: 0.15, ease: EASE_OUT_EXPO }}
              className={`absolute h-1.5 w-1.5 rounded-full ${particle.color}`}
            />
          ))}

        <svg
          viewBox="0 0 36 36"
          className="h-9 w-9 text-emerald-600"
          fill="none"
          aria-hidden="true"
        >
          <motion.circle
            cx="18"
            cy="18"
            r="14.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={prefersReducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          />
          <motion.path
            d="M11.5 18.5L16 23L25 13.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.22, ease: EASE_OUT_EXPO }}
          />
        </svg>
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
        <Sparkles size={12} />
        Authenticated
      </span>

      <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
        Login Successful
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Welcome back,{" "}
        <span className="font-semibold text-slate-800">{username}</span>.
      </p>

      <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-left text-xs text-slate-600">
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400">Session status</span>
          <span className="font-semibold text-emerald-700">
            Demo session saved
          </span>
        </div>
        {loginTime && (
          <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-1.5">
            <span className="text-slate-400">Signed in at</span>
            <span className="font-medium text-slate-700">{loginTime}</span>
          </div>
        )}
      </div>

      <motion.button
        whileHover={prefersReducedMotion ? undefined : { y: -1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        type="button"
        onClick={onSignOut}
        className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
      >
        <LogOut size={16} />
        Sign out &amp; return
      </motion.button>
    </motion.div>
  );
}

export default function App() {
  const [username, setUsername] = useState(DEMO_USERNAME);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loginTime, setLoginTime] = useState("");
  const [capsLockOn, setCapsLockOn] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const loginTimerRef = useRef(null);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    return () => {
      if (loginTimerRef.current) {
        clearTimeout(loginTimerRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const handleUsernameChange = (e) => {
    if (error) setError("");
    setUsername(e.target.value);
  };

  const handlePasswordChange = (e) => {
    if (error) setError("");
    setPassword(e.target.value);
  };

  const handlePasswordKeyEvent = (e) => {
    if (typeof e.getModifierState === "function") {
      setCapsLockOn(e.getModifierState("CapsLock"));
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");

    const trimmedUsername = username.trim();

    if (!trimmedUsername || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }

    if (trimmedUsername !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
      setError("Invalid username or password.");
      return;
    }

    setLoading(true);

    loginTimerRef.current = setTimeout(() => {
      const now = new Date();

      localStorage.setItem(
        "elogisol_auth",
        JSON.stringify({
          isAuthenticated: true,
          username: DEMO_USERNAME,
          loginAt: now.toISOString(),
        })
      );

      if (remember) {
        localStorage.setItem("elogisol_remembered_username", DEMO_USERNAME);
      } else {
        localStorage.removeItem("elogisol_remembered_username");
      }

      setLoginTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
      setLoading(false);
      setSuccess(true);
    }, 800);
  };

  const handleSignOut = () => {
    localStorage.removeItem("elogisol_auth");
    setSuccess(false);
    setError("");
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative flex min-h-dvh w-full flex-col bg-[#F1F5FC] text-slate-900 lg:h-dvh lg:overflow-hidden"
    >
      <BackgroundBackdrop
        smoothX={smoothX}
        smoothY={smoothY}
        prefersReducedMotion={prefersReducedMotion}
      />

      <PortalHeader prefersReducedMotion={prefersReducedMotion} />

      {/* MAIN WORKSPACE */}
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-4 sm:px-6 lg:min-h-0 lg:px-10 lg:py-3">
        <div className="grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(360px,425px)] lg:gap-8 xl:gap-12">
          {/* LEFT SECTION: UNIVERSITY IDENTITY & GUIDANCE */}
          <section className="flex min-w-0 flex-col gap-3 sm:gap-3.5 xl:gap-4">
            {/* UNIVERSITY LOCKUP */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
              >
                <Logo
                  type="shoolini"
                  alt="Shoolini University"
                  className="h-[58px] w-auto max-w-[230px] sm:h-[68px] lg:h-[66px] lg:max-w-[260px] xl:h-[78px] xl:max-w-[295px]"
                />
              </motion.div>
              <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-slate-500 xl:text-[13px]">
                Unified campus portal for academic records, student services,
                and online fee management.
              </p>
            </motion.div>

            <GuidelinesCard prefersReducedMotion={prefersReducedMotion} />
            <PaymentGuideCard prefersReducedMotion={prefersReducedMotion} />
          </section>

          {/* RIGHT SECTION: AUTHENTICATION CARD */}
          <motion.section
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="relative mx-auto w-full max-w-[425px]"
          >
            {/* SOFT BREATHING CARD AURA */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: [0.4, 0.72, 0.4],
                  scale: [0.97, 1.03, 0.97],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[32px] bg-gradient-to-br from-blue-400/25 via-indigo-400/20 to-rose-400/20 blur-2xl"
              />
            )}

            <div className="relative overflow-hidden rounded-3xl border border-white/95 bg-white/80 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.85)_inset,0_24px_60px_-15px_rgba(30,58,138,0.18)] ring-1 ring-slate-900/[0.06] backdrop-blur-xl sm:p-6 xl:p-7">
              {/* FLOWING GRADIENT TOP RIBBON */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{ backgroundSize: "200% 100%" }}
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-500 via-50% to-rose-500"
              />

              <AnimatePresence mode="wait">
                {success ? (
                  <SuccessView
                    username={username.trim() || DEMO_USERNAME}
                    loginTime={loginTime}
                    onSignOut={handleSignOut}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ) : (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* HEADING */}
                    <div className="mb-4 xl:mb-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50/85 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                          <ShieldCheck size={13} />
                          Portal Sign In
                        </span>
                        <span className="text-[11px] font-medium text-slate-400">
                          ERP Access
                        </span>
                      </div>

                      <h1 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900 xl:text-2xl">
                        Sign In
                      </h1>
                      <p className="mt-0.5 text-[12.5px] text-slate-500 xl:text-[13px]">
                        Enter your login credentials to continue.
                      </p>
                    </div>

                    {/* FORM */}
                    <form
                      onSubmit={handleLogin}
                      className="space-y-3 xl:space-y-3.5"
                      noValidate
                    >
                      {/* USERNAME */}
                      <div>
                        <div className="mb-1 flex items-center justify-between">
                          <label
                            htmlFor="username"
                            className="text-[12.5px] font-semibold text-slate-700 xl:text-[13px]"
                          >
                            Username
                          </label>
                          <span className="text-[11px] text-slate-400">
                          </span>
                        </div>

                        <div className="group relative">
                          <User
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                          />
                          <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={handleUsernameChange}
                            placeholder="Enter your username"
                            autoComplete="username"
                            className="h-10 w-full rounded-xl border border-slate-200/90 bg-slate-50/75 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 xl:h-[42px]"
                          />
                        </div>
                      </div>

                      {/* PASSWORD */}
                      <div>
                        <div className="mb-1 flex items-center justify-between">
                          <label
                            htmlFor="password"
                            className="text-[12.5px] font-semibold text-slate-700 xl:text-[13px]"
                          >
                            Password
                          </label>
                          {capsLockOn && (
                            <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
                              Caps Lock on
                            </span>
                          )}
                        </div>

                        <div className="group relative">
                          <LockKeyhole
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                          />
                          <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={handlePasswordChange}
                            onKeyDown={handlePasswordKeyEvent}
                            onKeyUp={handlePasswordKeyEvent}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            className="h-10 w-full rounded-xl border border-slate-200/90 bg-slate-50/75 pl-10 pr-11 text-sm font-medium text-slate-900 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 xl:h-[42px]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            {showPassword ? (
                              <EyeOff size={16} />
                            ) : (
                              <Eye size={16} />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* REMEMBER ME + FORGOT PASSWORD */}
                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <label className="group flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600 select-none">
                          <span className="relative flex h-4 w-4 items-center justify-center">
                            <input
                              type="checkbox"
                              checked={remember}
                              onChange={(e) => setRemember(e.target.checked)}
                              className="peer sr-only"
                            />
                            <span className="flex h-4 w-4 items-center justify-center rounded border border-slate-300 bg-white transition-all peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600/30 group-hover:border-blue-400">
                              {remember && (
                                <Check
                                  size={11}
                                  strokeWidth={3}
                                  className="text-white"
                                />
                              )}
                            </span>
                          </span>
                          Remember me
                        </label>

                        <a
                          href={FORGOT_PASSWORD_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-blue-600 transition-colors hover:text-indigo-700 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
                        >
                          Forgot Password?
                        </a>
                      </div>

                      {/* ERROR MESSAGE */}
                      <AnimatePresence>
                        {error && (
                          <motion.div
                            role="alert"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                            className="flex items-start gap-2 rounded-xl border border-red-200/80 bg-red-50/90 px-3 py-2 text-xs font-medium text-red-700"
                          >
                            <AlertTriangle
                              size={15}
                              className="mt-0.5 shrink-0 text-red-600"
                            />
                            <span>{error}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* SUBMIT BUTTON */}
                      <motion.button
                        whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                        type="submit"
                        disabled={loading}
                        className="group relative flex h-10 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-6px_rgba(37,99,235,0.45)] transition-all hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_14px_28px_-6px_rgba(37,99,235,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 xl:h-[44px]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-700 group-hover:left-[150%]"
                        />

                        {loading ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                            Signing in...
                          </>
                        ) : (
                          <>
                            Sign In
                            <ArrowRight
                              size={16}
                              className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                          </>
                        )}
                      </motion.button>
                    </form>

                    {/* SECURITY NOTE */}
                    <div className="my-3.5 flex items-center gap-3 xl:my-4">
                      <div className="h-px flex-1 bg-slate-100" />
                      <span className="text-[9.5px] font-bold uppercase tracking-widest text-slate-400">
                        Secure Access
                      </span>
                      <div className="h-px flex-1 bg-slate-100" />
                    </div>

                    <p className="text-center text-[11px] leading-relaxed text-slate-400">
                      Please keep your login credentials confidential.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500/80">
              <ShieldCheck size={13} className="text-slate-400" />
              Protected Portal Access
            </div>
          </motion.section>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 shrink-0 border-t border-white/80 bg-white/65 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-1 px-4 py-2 text-[11px] text-slate-400 sm:flex-row sm:px-6 lg:h-9 lg:px-10 lg:py-0">
          <p>© {CURRENT_YEAR} ELOGISOL. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck size={12} />
            Secure Academic Portal
          </p>
        </div>
      </footer>
    </div>
  );
}
