import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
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
  { id: "p1", left: "7%", top: "20%", size: 8, color: "bg-blue-500/55 shadow-[0_0_14px_rgba(59,130,246,0.55)]", dy: -46, dx: 18, duration: 6.5, delay: 0 },
  { id: "p2", left: "15%", top: "74%", size: 10, color: "bg-indigo-500/50 shadow-[0_0_16px_rgba(99,102,241,0.5)]", dy: -54, dx: -16, duration: 7.5, delay: 0.8 },
  { id: "p3", left: "26%", top: "14%", size: 7, color: "bg-rose-500/50 shadow-[0_0_14px_rgba(244,63,94,0.5)]", dy: -38, dx: 20, duration: 6.8, delay: 0.4 },
  { id: "p4", left: "40%", top: "82%", size: 9, color: "bg-cyan-500/55 shadow-[0_0_16px_rgba(6,182,212,0.55)]", dy: -48, dx: 14, duration: 7.2, delay: 1.5 },
  { id: "p5", left: "53%", top: "16%", size: 8, color: "bg-blue-600/50 shadow-[0_0_14px_rgba(37,99,235,0.5)]", dy: -40, dx: -16, duration: 6.2, delay: 1.1 },
  { id: "p6", left: "64%", top: "80%", size: 11, color: "bg-violet-500/45 shadow-[0_0_16px_rgba(139,92,246,0.5)]", dy: -56, dx: 18, duration: 8.2, delay: 0.3 },
  { id: "p7", left: "77%", top: "20%", size: 7, color: "bg-sky-500/55 shadow-[0_0_14px_rgba(14,165,233,0.55)]", dy: -42, dx: -20, duration: 6.9, delay: 1.9 },
  { id: "p8", left: "89%", top: "66%", size: 9, color: "bg-rose-500/50 shadow-[0_0_16px_rgba(244,63,94,0.5)]", dy: -50, dx: -14, duration: 7.6, delay: 0.9 },
  { id: "p9", left: "93%", top: "34%", size: 8, color: "bg-blue-500/55 shadow-[0_0_14px_rgba(59,130,246,0.55)]", dy: -44, dx: 16, duration: 6.7, delay: 0.6 },
  { id: "p10", left: "5%", top: "49%", size: 7, color: "bg-indigo-500/55 shadow-[0_0_14px_rgba(99,102,241,0.55)]", dy: -36, dx: 16, duration: 6.4, delay: 1.7 },
  { id: "p11", left: "48%", top: "52%", size: 6, color: "bg-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.5)]", dy: -34, dx: -14, duration: 5.8, delay: 1.3 },
  { id: "p12", left: "84%", top: "14%", size: 8, color: "bg-indigo-500/50 shadow-[0_0_14px_rgba(99,102,241,0.5)]", dy: -40, dx: -16, duration: 7.1, delay: 2.2 },
];

const GLASS_SHAPES = [
  {
    id: "g1",
    position: "left-[5%] top-[14%]",
    size: "h-16 w-16 sm:h-24 sm:w-24",
    shape: "rounded-2xl border border-white/75 bg-gradient-to-br from-white/55 to-blue-100/35 shadow-[0_8px_32px_rgba(59,130,246,0.14)] backdrop-blur-md",
    dy: 18,
    rotate: [12, 24, 12],
    duration: 8,
    delay: 0,
  },
  {
    id: "g2",
    position: "right-[7%] top-[16%]",
    size: "h-14 w-14 sm:h-20 sm:w-20",
    shape: "rounded-full border border-white/75 bg-gradient-to-tr from-white/50 to-indigo-100/40 shadow-[0_8px_32px_rgba(99,102,241,0.15)] backdrop-blur-md",
    dy: -20,
    rotate: [0, 360],
    duration: 14,
    delay: 0.5,
  },
  {
    id: "g3",
    position: "left-[44%] bottom-[12%]",
    size: "h-12 w-12 sm:h-16 sm:w-16",
    shape: "rounded-xl border border-white/75 bg-gradient-to-br from-white/50 to-rose-100/40 shadow-[0_8px_28px_rgba(244,63,94,0.12)] backdrop-blur-md",
    dy: -16,
    rotate: [-18, -34, -18],
    duration: 9.5,
    delay: 1,
  },
  {
    id: "g4",
    position: "right-[10%] bottom-[14%]",
    size: "h-16 w-16 sm:h-24 sm:w-24",
    shape: "rounded-3xl border border-white/75 bg-gradient-to-tl from-white/55 to-cyan-100/35 shadow-[0_8px_32px_rgba(6,182,212,0.14)] backdrop-blur-md",
    dy: 20,
    rotate: [-10, 8, -10],
    duration: 10,
    delay: 0.3,
  },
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

function BackgroundBackdrop({
  spotX,
  spotY,
  smoothNormX,
  smoothNormY,
  prefersReducedMotion,
}) {
  const parallaxNearX = useTransform(smoothNormX, [-0.5, 0.5], [-24, 24]);
  const parallaxNearY = useTransform(smoothNormY, [-0.5, 0.5], [-18, 18]);
  const parallaxFarX = useTransform(smoothNormX, [-0.5, 0.5], [14, -14]);
  const parallaxFarY = useTransform(smoothNormY, [-0.5, 0.5], [10, -10]);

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
                x: [0, -85, 40, 0],
                y: [0, 65, -35, 0],
                scale: [1, 1.24, 0.9, 1],
              }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-24 -top-28 h-[320px] w-[320px] rounded-full bg-gradient-to-br from-blue-500/45 via-cyan-400/35 to-indigo-500/40 blur-[70px] sm:h-[440px] sm:w-[440px] sm:blur-[85px] lg:h-[500px] lg:w-[500px]"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 85, -40, 0],
                y: [0, -65, 35, 0],
                scale: [1, 0.88, 1.2, 1],
              }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 -left-24 h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-indigo-500/45 via-blue-400/35 to-violet-500/35 blur-[75px] sm:h-[460px] sm:w-[460px] sm:blur-[90px] lg:h-[520px] lg:w-[520px]"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 70, -55, 0],
                y: [0, 45, -40, 0],
                scale: [1, 1.22, 0.92, 1],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[18%] top-[12%] h-[250px] w-[250px] rounded-full bg-gradient-to-r from-rose-400/35 via-fuchsia-300/25 to-amber-300/25 blur-[78px] sm:h-[340px] sm:w-[340px] sm:blur-[92px] lg:h-[380px] lg:w-[380px]"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -60, 45, 0],
                y: [0, -45, 35, 0],
                scale: [0.95, 1.18, 0.95],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[8%] right-[12%] h-[240px] w-[240px] rounded-full bg-gradient-to-tl from-cyan-400/40 via-sky-300/30 to-blue-400/30 blur-[75px] sm:h-[320px] sm:w-[320px] sm:blur-[88px] lg:h-[350px] lg:w-[350px]"
      />

      {/* INTERACTIVE CURSOR SPOTLIGHT (DESKTOP POINTER) */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ x: spotX, y: spotY }}
          className="fixed left-0 top-0 hidden md:block"
        >
          <div
            className="h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(59,130,246,0.26) 0%, rgba(99,102,241,0.14) 42%, transparent 72%)",
            }}
          />
        </motion.div>
      )}

      {/* ARCHITECTURAL GRID */}
      <div
        className="absolute inset-0 opacity-85"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(37, 99, 235, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.065) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse at center, black 45%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 45%, transparent 92%)",
        }}
      />

      {/* PARALLAX FLOATING FROSTED GLASS SHAPES */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: parallaxNearX, y: parallaxNearY }
        }
        className="absolute inset-0"
      >
        {GLASS_SHAPES.map((item) => (
          <motion.div
            key={item.id}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, item.dy, 0],
                    rotate: item.rotate,
                  }
            }
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute ${item.position} ${item.size} ${item.shape}`}
          />
        ))}
      </motion.div>

      {/* ANIMATED FLOWING DNA / ENERGY RIBBON WAVES */}
      <motion.svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        style={
          prefersReducedMotion
            ? undefined
            : { x: parallaxFarX, y: parallaxFarY }
        }
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="waveBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="25%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="75%" stopColor="#6366f1" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="waveRose" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0" />
            <stop offset="30%" stopColor="#f43f5e" stopOpacity="0.26" />
            <stop offset="70%" stopColor="#6366f1" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="pulseBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#2563eb" stopOpacity="1" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="pulseBeamRose" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <path
          d="M-80 250 C 240 120, 520 385, 840 245 C 1140 115, 1320 305, 1520 205"
          fill="none"
          stroke="url(#waveBlue)"
          strokeWidth="2.2"
        />
        <path
          d="M-80 495 C 260 615, 560 355, 880 495 C 1160 615, 1340 425, 1520 515"
          fill="none"
          stroke="url(#waveRose)"
          strokeWidth="2.2"
        />
        <path
          d="M-80 375 C 300 275, 620 475, 960 365 C 1220 285, 1380 395, 1520 345"
          fill="none"
          stroke="url(#waveBlue)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        {!prefersReducedMotion && (
          <>
            <motion.path
              d="M-80 250 C 240 120, 520 385, 840 245 C 1140 115, 1320 305, 1520 205"
              fill="none"
              stroke="url(#pulseBeam)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="240 1560"
              animate={{ strokeDashoffset: [1800, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M-80 495 C 260 615, 560 355, 880 495 C 1160 615, 1340 425, 1520 515"
              fill="none"
              stroke="url(#pulseBeamRose)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="240 1560"
              animate={{ strokeDashoffset: [0, 1800] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M-80 375 C 300 275, 620 475, 960 365 C 1220 285, 1380 395, 1520 345"
              fill="none"
              stroke="url(#pulseBeam)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="160 1640"
              animate={{ strokeDashoffset: [1800, 0] }}
              transition={{ duration: 7, delay: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}
      </motion.svg>

      {/* ROTATING ORBITAL RINGS */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: parallaxFarX, y: parallaxFarY }
        }
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="relative h-[340px] w-[340px] rounded-full border border-blue-500/20 sm:h-[520px] sm:w-[520px] lg:h-[640px] lg:w-[640px]"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-500/85 shadow-[0_0_18px_rgba(59,130,246,0.95)]" />
          <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-400/85 shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
        </motion.div>
      </motion.div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
          className="relative h-[520px] w-[520px] rounded-full border border-dashed border-indigo-500/20 sm:h-[760px] sm:w-[760px] lg:h-[920px] lg:w-[920px]"
        >
          <span className="absolute bottom-8 right-[20%] h-3 w-3 rounded-full bg-indigo-500/80 shadow-[0_0_16px_rgba(99,102,241,0.9)]" />
          <span className="absolute left-[18%] top-12 h-2.5 w-2.5 rounded-full bg-rose-400/80 shadow-[0_0_14px_rgba(251,113,133,0.9)]" />
        </motion.div>
      </div>

      {/* DIAGONAL AMBIENT LIGHT SWEEP */}
      {!prefersReducedMotion && (
        <div className="absolute -inset-y-1/2 inset-x-0 rotate-12">
          <motion.div
            animate={{ x: ["-30vw", "125vw"] }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut",
            }}
            className="h-full w-48 bg-gradient-to-r from-transparent via-white/60 to-transparent blur-2xl sm:w-72"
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
                  opacity: [0.35, 1, 0.35],
                  scale: [0.85, 1.4, 0.85],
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
      className="relative z-10 shrink-0 border-b border-white/80 bg-white/75 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-12 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:h-[52px] sm:gap-3 sm:px-6 lg:px-10 [@media(min-height:760px)]:h-[58px]">
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <motion.span
            whileHover={prefersReducedMotion ? undefined : { rotate: 10, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm shadow-blue-600/25 sm:h-8 sm:w-8"
          >
            <GraduationCap size={16} className="sm:h-[17px] sm:w-[17px]" />
          </motion.span>

          <div className="min-w-0">
            <p className="truncate text-[11.5px] font-bold tracking-tight text-slate-900 sm:text-sm">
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

          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/95 px-2 py-1 shadow-xs sm:gap-3 sm:px-3">
            <Logo
              type="elogisol"
              alt="ELOGISOL"
              className="h-4 w-auto max-w-[58px] sm:h-5 sm:max-w-[96px] [@media(min-height:760px)]:sm:h-6"
            />

            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-slate-200 sm:h-4"
            />

            <Logo
              type="suyo"
              alt="SUYOG"
              className="h-5 w-auto max-w-[58px] mix-blend-multiply sm:h-6 sm:max-w-[96px] [@media(min-height:760px)]:sm:h-7"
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
      initial={
        prefersReducedMotion
          ? undefined
          : { opacity: 0, y: 24, scale: 0.98, filter: "blur(4px)" }
      }
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
      className="overflow-hidden rounded-2xl border border-white/90 bg-white/80 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_14px_34px_-10px_rgba(15,23,42,0.09)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl"
    >
      <div className="flex items-center gap-2.5 border-b border-slate-100/90 bg-gradient-to-r from-amber-50/85 via-amber-50/40 to-white/80 px-3.5 py-2 sm:gap-3 sm:px-4 [@media(min-height:760px)]:py-2.5">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [0, -8, 8, -5, 0] }
          }
          transition={{
            duration: 2.2,
            repeat: Infinity,
            repeatDelay: 3.5,
            ease: "easeInOut",
          }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100/90 text-amber-700 ring-1 ring-amber-200/80 [@media(min-height:760px)]:h-8 [@media(min-height:760px)]:w-8 [@media(min-height:760px)]:rounded-xl"
        >
          <AlertTriangle size={15} />
        </motion.div>

        <div className="min-w-0 flex-1">
          <h2 className="text-[13.5px] font-bold tracking-tight text-slate-900 [@media(min-height:760px)]:text-sm">
            Attention!
          </h2>
          <p className="truncate text-[10.5px] font-medium text-amber-800/90 [@media(min-height:760px)]:text-[11px]">
            Important login instructions for portal users
          </p>
        </div>

        <span className="hidden rounded-full border border-amber-200/90 bg-white px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-amber-700 shadow-2xs sm:inline-flex">
          Important
        </span>
      </div>

      <ol className="divide-y divide-slate-100/80 px-3.5 py-0.5 sm:px-4">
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
            className="group flex items-start gap-2.5 py-1.5 transition-transform duration-200 sm:gap-3 md:hover:translate-x-1 [@media(min-height:760px)]:py-2.5"
          >
            <motion.span
              initial={prefersReducedMotion ? undefined : { scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 340,
                damping: 18,
                delay: 0.26 + index * 0.08,
              }}
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[11px] font-bold text-blue-700 ring-1 ring-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600"
            >
              {item.id}
            </motion.span>
            <p className="min-w-0 text-[12px] leading-snug text-slate-600 md:text-[11.5px] xl:text-[12.5px] [@media(min-height:760px)]:leading-relaxed">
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
      initial={
        prefersReducedMotion
          ? undefined
          : { opacity: 0, y: 22, scale: 0.97 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 210,
        damping: 22,
        delay: 0.3,
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
      href={PAYMENT_GUIDE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_30px_-10px_rgba(37,99,235,0.16)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl transition-colors duration-300 hover:border-blue-300/80 hover:bg-white/95 hover:shadow-[0_16px_36px_-10px_rgba(37,99,235,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 sm:p-3 [@media(min-height:760px)]:p-3.5"
    >
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/25 transition-transform duration-300 group-hover:scale-105 [@media(min-height:760px)]:h-10 [@media(min-height:760px)]:w-10">
        {!prefersReducedMotion && (
          <>
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.6], opacity: [0.55, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute inset-0 rounded-xl bg-blue-500/45"
            />
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.4], opacity: [0.4, 0] }}
              transition={{
                duration: 2,
                delay: 0.65,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute inset-0 rounded-xl bg-indigo-500/35"
            />
          </>
        )}
        <PlayCircle size={19} className="relative z-10" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <h3 className="text-[13px] font-bold tracking-tight text-slate-900 [@media(min-height:760px)]:text-[13.5px]">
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
      className="py-3 text-center sm:py-5"
    >
      <div className="relative mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70 sm:h-16 sm:w-16">
        {!prefersReducedMotion &&
          SUCCESS_BURST_PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              aria-hidden="true"
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{
                x: particle.x,
                y: particle.y,
                scale: [0, 1.35, 0],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 0.75, delay: 0.15, ease: EASE_OUT_EXPO }}
              className={`absolute h-1.5 w-1.5 rounded-full ${particle.color}`}
            />
          ))}

        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8 text-emerald-600 sm:h-9 sm:w-9"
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

      <h2 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900">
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
        className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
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
  const spotX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const spotY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothNormX = useSpring(normX, { stiffness: 85, damping: 22 });
  const smoothNormY = useSpring(normY, { stiffness: 85, damping: 22 });

  useEffect(() => {
    return () => {
      if (loginTimerRef.current) {
        clearTimeout(loginTimerRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);

    const { innerWidth, innerHeight } = window;
    if (innerWidth > 0 && innerHeight > 0) {
      normX.set(e.clientX / innerWidth - 0.5);
      normY.set(e.clientY / innerHeight - 0.5);
    }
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
      onPointerMove={handlePointerMove}
      className="relative flex min-h-dvh w-full flex-col bg-gradient-to-br from-[#EAF0FC] via-[#F2F6FF] to-[#EDE9FE] text-slate-900 md:h-dvh md:overflow-hidden"
    >
      <BackgroundBackdrop
        spotX={spotX}
        spotY={spotY}
        smoothNormX={smoothNormX}
        smoothNormY={smoothNormY}
        prefersReducedMotion={prefersReducedMotion}
      />

      <PortalHeader prefersReducedMotion={prefersReducedMotion} />

      {/* MAIN WORKSPACE: MOBILE STACKS (LOGO -> SIGN IN -> GUIDES), MD+ FITS IN ONE SCREEN */}
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-start px-3.5 py-3 sm:px-6 sm:py-4 md:min-h-0 md:items-center md:py-2 lg:px-10">
        <div className="grid w-full grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] md:gap-x-6 md:gap-y-2 lg:grid-cols-[minmax(0,1.12fr)_minmax(365px,425px)] lg:gap-x-10 lg:gap-y-2.5 xl:gap-x-12 [@media(min-height:760px)]:md:gap-y-3">
          {/* SHOOLINI LOGO (CENTERED JUST ABOVE ATTENTION CARD) */}
          <div className="relative flex min-w-0 flex-col items-center justify-center text-center md:col-start-1 md:row-start-1 md:self-end">
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.55 }}
                animate={{ opacity: [0, 0.85, 0.45], scale: [0.55, 1.15, 1] }}
                transition={{ duration: 1.1, delay: 0.05, ease: EASE_OUT_EXPO }}
                className="pointer-events-none absolute h-24 w-64 rounded-full bg-gradient-to-r from-indigo-400/35 via-blue-300/25 to-rose-400/35 blur-2xl sm:w-80"
              />
            )}

            <motion.div
              initial={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -24, scale: 0.82, filter: "blur(8px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 18,
                mass: 0.9,
                delay: 0.06,
              }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              className="relative flex items-center justify-center"
            >
              <Logo
                type="shoolini"
                alt="Shoolini University"
                className="h-[74px] w-auto max-w-[270px] drop-shadow-[0_6px_18px_rgba(30,58,138,0.08)] sm:h-[88px] sm:max-w-[320px] md:h-[84px] lg:h-[96px] lg:max-w-[360px] [@media(min-height:760px)]:lg:h-[118px] [@media(min-height:760px)]:lg:max-w-[420px]"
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
                    transition={{
                      duration: 1.05,
                      delay: 0.45,
                      ease: "easeInOut",
                    }}
                    className="block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                  />
                </div>
              )}
            </motion.div>

            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="mt-1.5 h-[2px] w-28 rounded-full bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent sm:w-36"
            />
          </div>

          {/* AUTHENTICATION CARD (2ND ON MOBILE FOR INSTANT ACCESS, RIGHT COL ON MD+) */}
          <motion.section
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 28, scale: 0.94 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 190,
              damping: 22,
              delay: 0.12,
            }}
            className="relative mx-auto w-full max-w-[440px] md:col-start-2 md:row-start-1 md:row-span-2 md:max-w-[390px] md:self-center lg:max-w-[425px]"
          >
            {/* SOFT BREATHING CARD AURA */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: [0.45, 0.8, 0.45],
                  scale: [0.97, 1.04, 0.97],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -inset-3.5 -z-10 rounded-[34px] bg-gradient-to-br from-blue-400/35 via-indigo-400/25 to-rose-400/25 blur-2xl"
              />
            )}

            {/* ANIMATED IRIDESCENT BORDER SHELL */}
            <div className="relative overflow-hidden rounded-[25px] p-[1.5px] shadow-[0_24px_60px_-15px_rgba(30,58,138,0.2)]">
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(59,130,246,0.55), rgba(255,255,255,0.9), rgba(99,102,241,0.55), rgba(244,63,94,0.45), rgba(56,189,248,0.55), rgba(59,130,246,0.55))",
                  }}
                  className="pointer-events-none absolute -inset-[45%]"
                />
              )}

              <div className="relative overflow-hidden rounded-[23.5px] bg-white/88 p-4 backdrop-blur-xl sm:p-5 md:p-4 lg:p-5 [@media(min-height:760px)]:lg:p-7">
                {/* FLOWING GRADIENT TOP RIBBON */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                  }
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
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
                      <div className="mb-3 [@media(min-height:760px)]:mb-5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50/85 px-2.5 py-0.5 text-[10.5px] font-semibold text-blue-700 [@media(min-height:760px)]:text-[11px]">
                            <ShieldCheck size={12} />
                            Portal Sign In
                          </span>
                          <span className="text-[10.5px] font-medium text-slate-400">
                            ERP Access
                          </span>
                        </div>

                        <h1 className="mt-2 text-lg font-bold tracking-tight text-slate-900 sm:text-xl [@media(min-height:760px)]:mt-2.5 [@media(min-height:760px)]:text-2xl">
                          Sign In
                        </h1>
                        <p className="mt-0.5 text-[12px] text-slate-500 [@media(min-height:760px)]:text-[13px]">
                          Enter your login credentials to continue.
                        </p>
                      </div>

                      {/* FORM */}
                      <form
                        onSubmit={handleLogin}
                        className="space-y-2.5 sm:space-y-3 [@media(min-height:760px)]:space-y-3.5"
                        noValidate
                      >
                        {/* USERNAME */}
                        <div>
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <label
                              htmlFor="username"
                              className="text-[12px] font-semibold text-slate-700 [@media(min-height:760px)]:text-[13px]"
                            >
                              Username
                            </label>
                            <span className="text-[10.5px] text-slate-400">
                            </span>
                          </div>

                          <div className="group relative">
                            <User
                              size={15}
                              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-all duration-200 group-focus-within:scale-110 group-focus-within:text-blue-600"
                            />
                            <input
                              id="username"
                              type="text"
                              value={username}
                              onChange={handleUsernameChange}
                              placeholder="Enter your username"
                              autoComplete="username"
                              className="h-10 w-full rounded-xl border border-slate-200/90 bg-slate-50/75 pl-10 pr-4 text-[16px] font-medium text-slate-900 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 sm:text-sm md:h-9 [@media(min-height:760px)]:md:h-11"
                            />
                          </div>
                        </div>

                        {/* PASSWORD */}
                        <div>
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <label
                              htmlFor="password"
                              className="text-[12px] font-semibold text-slate-700 [@media(min-height:760px)]:text-[13px]"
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
                              size={15}
                              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-all duration-200 group-focus-within:scale-110 group-focus-within:text-blue-600"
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
                              className="h-10 w-full rounded-xl border border-slate-200/90 bg-slate-50/75 pl-10 pr-11 text-[16px] font-medium text-slate-900 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 sm:text-sm md:h-9 [@media(min-height:760px)]:md:h-11"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword((prev) => !prev)}
                              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                            >
                              {showPassword ? (
                                <EyeOff size={15} />
                              ) : (
                                <Eye size={15} />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* REMEMBER ME + FORGOT PASSWORD */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                          <label className="group flex cursor-pointer items-center gap-2 py-0.5 text-xs font-medium text-slate-600 select-none">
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
                            className="py-0.5 text-xs font-semibold text-blue-600 transition-colors hover:text-indigo-700 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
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
                              className="flex items-start gap-2 rounded-xl border border-red-200/80 bg-red-50/90 px-3 py-1.5 text-xs font-medium text-red-700"
                            >
                              <AlertTriangle
                                size={14}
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
                          className="group relative flex h-10 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-6px_rgba(37,99,235,0.45)] transition-all hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_14px_28px_-6px_rgba(37,99,235,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 md:h-9 [@media(min-height:760px)]:md:h-11"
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
                      <div className="my-2.5 flex items-center gap-3 [@media(min-height:760px)]:my-4">
                        <div className="h-px flex-1 bg-slate-100" />
                        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                          Secure Access
                        </span>
                        <div className="h-px flex-1 bg-slate-100" />
                      </div>

                      <p className="text-center text-[11px] leading-snug text-slate-400">
                        Please keep your login credentials confidential.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500/80 [@media(min-height:760px)]:mt-2.5">
              <ShieldCheck size={13} className="text-slate-400" />
              Protected Portal Access
            </div>
          </motion.section>

          {/* GUIDELINES + PAYMENT GUIDE (3RD ON MOBILE, ROW 2 LEFT ON MD+) */}
          <div className="flex min-w-0 flex-col gap-2.5 md:col-start-1 md:row-start-2 md:self-start [@media(min-height:760px)]:gap-4">
            <GuidelinesCard prefersReducedMotion={prefersReducedMotion} />
            <PaymentGuideCard prefersReducedMotion={prefersReducedMotion} />
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 shrink-0 border-t border-white/80 bg-white/65 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-1 px-4 py-2 text-[11px] text-slate-400 sm:flex-row sm:px-6 md:h-8 md:py-0 lg:px-10 [@media(min-height:760px)]:md:h-9">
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
