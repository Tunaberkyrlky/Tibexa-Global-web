"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import {
  TrendingUp,
  CheckCircle2,
  Database,
  Globe,
  Target,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/* ═══════════════════════════════════════════
   Constants
   ═══════════════════════════════════════════ */
const PHRASES = [
  "heroDynamic1",
  "heroDynamic2",
  "heroDynamic3",
  "heroDynamic4",
] as const;

const INTERVAL = 3500;

/* ═══════════════════════════════════════════
   Scenes — all render inside a fixed container,
   no layout shifts allowed
   ═══════════════════════════════════════════ */

/* Left-to-right bar colours: primary-300 → primary-600 */
const BAR_HEIGHTS = [35, 55, 42, 72, 58, 85, 68, 92, 74, 98, 82, 100];
const BAR_COLORS = [
  "var(--color-primary-300)",
  "var(--color-primary-300)",
  "var(--color-primary-300)",
  "var(--color-primary-400)",
  "var(--color-primary-400)",
  "var(--color-primary-400)",
  "var(--color-primary-500)",
  "var(--color-primary-500)",
  "var(--color-primary-500)",
  "var(--color-primary-600)",
  "var(--color-primary-600)",
  "var(--color-primary-600)",
];

function ScenePipeline() {
  const t = useTranslations("Home");
  const [count, setCount] = useState(980);

  useEffect(() => {
    let c = 980;
    const target = 1420;
    const step = Math.ceil((target - c) / 20);
    const id = setInterval(() => {
      c = Math.min(c + step, target);
      setCount(c);
      if (c >= target) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
            {t("pipeline_label")}
          </p>
          <p className="mt-0.5 text-2xl font-bold tabular-nums text-neutral-900">
            {count.toLocaleString()}
          </p>
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.3 }}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-50"
        >
          <TrendingUp className="h-4 w-4 text-accent-600" />
        </motion.div>
      </div>

      {/* Bar chart — centered, equal spacing, left→right colour ramp */}
      <div className="flex h-24 w-full items-end justify-center gap-1.5">
        {BAR_HEIGHTS.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ duration: 0.45, delay: i * 0.05, ease: "easeOut" }}
            className="flex-1 rounded-full"
            style={{ backgroundColor: BAR_COLORS[i] }}
          />
        ))}
      </div>

      {/* Success toast — slides up after bars finish */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-2 rounded-lg border border-accent-100 bg-accent-50 px-2.5 py-2"
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent-500" />
        <p className="text-[11px] font-medium text-accent-700">
          {t("meeting_confirmed")} — {t("example_company")}
        </p>
      </motion.div>
    </div>
  );
}

const DM_ROWS = [
  { labelKey: "dm_row1" as const, pct: 94 },
  { labelKey: "dm_row2" as const, pct: 78 },
  { labelKey: "dm_row3" as const, pct: 64 },
  { labelKey: "dm_row4" as const, pct: 87 },
] as const;

function SceneDataMining() {
  const t = useTranslations("Home");
  const [counts, setCounts] = useState<number[]>(DM_ROWS.map(() => 0));

  useEffect(() => {
    const duration = 900;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2.5);
      setCounts(DM_ROWS.map((r) => Math.round(r.pct * eased)));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex shrink-0 items-center gap-2">
        <Database className="h-3.5 w-3.5 text-primary-500" />
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
          {t("dm_label")}
        </p>
        <div className="ml-auto flex items-center gap-1.5">
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-accent-500"
          />
          <span className="text-[9px] font-semibold uppercase tracking-widest text-accent-500">
            {t("dm_live")}
          </span>
        </div>
      </div>

      {/* Rows — flex-1 + justify-center fills vertical space evenly */}
      <div className="flex flex-1 flex-col justify-center gap-5">
        {DM_ROWS.map((r, i) => (
          <div key={r.labelKey}>
            <div className="mb-1.5 flex justify-between text-[10px]">
              <span className="text-neutral-500">{t(r.labelKey)}</span>
              <span className="tabular-nums font-semibold text-neutral-700">
                {counts[i]}%
              </span>
            </div>
            {/* Track — no overflow-hidden so glow tip escapes */}
            <div className="relative h-1.5 w-full rounded-full bg-neutral-100">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${r.pct}%` }}
                transition={{ duration: 0.8, delay: 0.08 + i * 0.12, ease: "easeOut" }}
                className="absolute inset-y-0 left-0"
              >
                {/* Bar fill */}
                <div className="h-full w-full rounded-full bg-gradient-to-r from-primary-500 to-primary-400" />
                {/* Scanning glow tip */}
                <div className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary-200 shadow-[0_0_7px_3px_rgba(74,144,217,0.55)]" />
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Orthographic globe (equatorial view) — R=42, center (100,49)
   Graticule: latitude rings as horizontal ellipses, meridians as vertical ellipses.
   No continent polygons needed — the grid alone reads as "globe". */
const SCALE_ARCS = [
  { path: "M62,49 Q50,22 48,13",   cx: 48,  cy: 13, kpiKey: "scale_kpi_europe"  as const, delay: 0.3 },
  { path: "M62,49 Q36,22 26,28",   cx: 26,  cy: 28, kpiKey: "scale_kpi_america" as const, delay: 0.7 },
  { path: "M62,49 Q74,20 78,10",   cx: 78,  cy: 10, kpiKey: "scale_kpi_asia"    as const, delay: 1.1 },
  { path: "M62,49 Q88,24 98,32",   cx: 98,  cy: 32, kpiKey: "scale_kpi_apac"    as const, delay: 1.5 },
  { path: "M62,49 Q86,62 94,68",   cx: 94,  cy: 68, kpiKey: "scale_kpi_mea"     as const, delay: 1.9 },
] as const;

const SCALE_ARC_DUR = 0.75;

function SceneScale() {
  const t = useTranslations("Home");

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="h-3.5 w-3.5 text-primary-500" />
          <p className="text-[10px] font-medium uppercase tracking-widest text-neutral-400">
            {t("scale_header")}
          </p>
        </div>
        <motion.span
          initial={{ opacity: 0, x: 4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-600 ring-1 ring-inset ring-primary-200/60"
        >
          {t("scale_metric")}
        </motion.span>
      </div>

      {/* Canvas */}
      <div className="relative mt-2 flex-1">
        <svg
          viewBox="0 0 200 98"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="sg-bg" cx="32%" cy="34%" r="62%">
              <stop offset="0%" stopColor="#f8fafc" stopOpacity="1" />
              <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.7" />
            </radialGradient>
            <clipPath id="sg-clip">
              <circle cx="62" cy="49" r="42" />
            </clipPath>
          </defs>

          {/* Globe body */}
          <circle
            cx="62" cy="49" r="42"
            fill="url(#sg-bg)"
            stroke="currentColor" strokeWidth="0.5"
            className="text-neutral-300" opacity="0.35"
          />

          {/* Graticule — clipped to globe, meridians shifted for 3D tilt */}
          <g clipPath="url(#sg-clip)" stroke="currentColor" strokeWidth="0.4" className="text-neutral-400" opacity="0.12">
            {/* Latitude rings */}
            <ellipse cx="62" cy="26" rx="36" ry="8" fill="none" />
            <ellipse cx="62" cy="38" rx="40" ry="9" fill="none" />
            <ellipse cx="62" cy="49" rx="42" ry="10" fill="none" />
            <ellipse cx="62" cy="60" rx="40" ry="9" fill="none" />
            <ellipse cx="62" cy="72" rx="36" ry="8" fill="none" />
            {/* Meridians — asymmetric for rotated feel */}
            <ellipse cx="50" cy="49" rx="10" ry="42" fill="none" />
            <ellipse cx="62" cy="49" rx="24" ry="42" fill="none" />
            <ellipse cx="74" cy="49" rx="14" ry="42" fill="none" />
            <ellipse cx="84" cy="49" rx="8" ry="38" fill="none" />
            {/* Prime meridian */}
            <line x1="62" y1="7" x2="62" y2="91" />
          </g>

          {/* Arc lines */}
          {SCALE_ARCS.map((arc) => (
            <motion.path
              key={arc.kpiKey}
              d={arc.path}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeLinecap="round"
              className="text-primary-400"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.75 }}
              transition={{ duration: SCALE_ARC_DUR, delay: arc.delay, ease: [0.4, 0, 0.2, 1] }}
            />
          ))}

          {/* Target nodes — soft multi-ring ping on arrival */}
          {SCALE_ARCS.map((arc) => (
            <g key={arc.kpiKey + "_node"}>
              {/* Outer slow glow ring */}
              <motion.circle
                cx={arc.cx} cy={arc.cy} r={9}
                fill="none" stroke="currentColor" strokeWidth="0.5"
                className="text-primary-300"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: [0, 0.5, 0] }}
                transition={{ delay: arc.delay + SCALE_ARC_DUR, duration: 1.1, ease: "easeOut" }}
              />
              {/* Mid ring */}
              <motion.circle
                cx={arc.cx} cy={arc.cy} r={6}
                fill="none" stroke="currentColor" strokeWidth="0.6"
                className="text-primary-400"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: [0, 0.7, 0] }}
                transition={{ delay: arc.delay + SCALE_ARC_DUR + 0.1, duration: 0.9, ease: "easeOut" }}
              />
              {/* Core dot */}
              <motion.circle
                cx={arc.cx} cy={arc.cy} r={2.5}
                fill="currentColor" className="text-primary-500"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                transition={{ delay: arc.delay + SCALE_ARC_DUR - 0.05, duration: 0.3, ease: "backOut" }}
              />
              {/* Persistent soft glow behind dot */}
              <motion.circle
                cx={arc.cx} cy={arc.cy} r={4}
                fill="currentColor" className="text-primary-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.25 }}
                transition={{ delay: arc.delay + SCALE_ARC_DUR, duration: 0.4 }}
              />
            </g>
          ))}

          {/* Center — staggered pulse rings */}
          {[0, 0.7, 1.4].map((delay, i) => (
            <motion.circle
              key={i} cx={62} cy={49} r={9}
              fill="none" stroke="currentColor" strokeWidth="0.7"
              className="text-primary-400"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              initial={{ scale: 0.1, opacity: 0.75 }}
              animate={{ scale: 1, opacity: 0 }}
              transition={{ delay, duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          ))}
          <circle cx={62} cy={49} r={3.5} fill="currentColor" className="text-primary-500" />
          <circle cx={62} cy={49} r={1.5} fill="white" />
        </svg>

      </div>
    </div>
  );
}

/* ─── Radar dot definitions ─────────────────────────────────────────────── */

/* Active dots fire a feed entry + ripple when the sweep arm passes over them */
const RADAR_DOTS_ACTIVE = [
  { top: "22%", left: "62%", hitDelay: 0 },
  { top: "55%", left: "22%", hitDelay: 733 },
  { top: "35%", left: "70%", hitDelay: 1467 },
] as const;

/* Passive dots only ripple — no feed entry */
const RADAR_DOTS_PASSIVE = [
  { top: "70%", left: "52%", hitDelay: 367 },
  { top: "18%", left: "40%", hitDelay: 1100 },
  { top: "60%", left: "68%", hitDelay: 1800 },
  { top: "42%", left: "14%", hitDelay: 550 },
] as const;

/* i18n keys for feed entries — cycled in order */
const FEED_ENTRIES = [
  "feed_entry1",
  "feed_entry2",
  "feed_entry3",
  "feed_entry4",
  "feed_entry5",
] as const;

function SceneRadar() {
  const t = useTranslations("Home");

  /**
   * Ripple version counters — start at -1 (never fired).
   * Each hit increments by 1; changing the key on <motion.span> remounts it
   * and replays the animation from `initial`, giving a clean one-shot ripple.
   */
  const [activeRipple, setActiveRipple] = useState<number[]>(() =>
    Array.from({ length: RADAR_DOTS_ACTIVE.length }, () => -1)
  );
  const [passiveRipple, setPassiveRipple] = useState<number[]>(() =>
    Array.from({ length: RADAR_DOTS_PASSIVE.length }, () => -1)
  );

  /* Feed: newest item appended; at most 4 items shown */
  const [feedItems, setFeedItems] = useState<{ id: number; entryIdx: number }[]>([]);
  const feedIdRef = useRef(0);
  const feedEntryRef = useRef(0);

  useEffect(() => {
    const PERIOD = 2200; // ms — one full radar rotation
    const ids: ReturnType<typeof setTimeout>[] = [];
    let intervalId: ReturnType<typeof setInterval>;

    const runCycle = () => {
      /* Active dots → ripple + append feed entry */
      RADAR_DOTS_ACTIVE.forEach((dot, i) => {
        ids.push(
          setTimeout(() => {
            setActiveRipple((prev) => {
              const next = [...prev];
              next[i] = next[i] + 1;
              return next;
            });
            const entryIdx = feedEntryRef.current % FEED_ENTRIES.length;
            feedEntryRef.current++;
            const id = feedIdRef.current++;
            setFeedItems((prev) => [...prev, { id, entryIdx }].slice(-5));
          }, dot.hitDelay)
        );
      });

      /* Passive dots → ripple only */
      RADAR_DOTS_PASSIVE.forEach((dot, i) => {
        ids.push(
          setTimeout(() => {
            setPassiveRipple((prev) => {
              const next = [...prev];
              next[i] = next[i] + 1;
              return next;
            });
          }, dot.hitDelay)
        );
      });
    };

    runCycle();
    intervalId = setInterval(runCycle, PERIOD);
    return () => {
      ids.forEach(clearTimeout);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <div className="mb-2 shrink-0">
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
          {t("buyer_discovery_header")}
        </p>
      </div>

      {/* Side-by-side layout: Radar (left) + Monochrome feed (right) */}
      <div
        className="grid min-h-0 flex-1 gap-3"
        style={{ gridTemplateColumns: "1.2fr 1fr" }}
      >

        {/* LEFT — Radar disc */}
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="relative h-[170px] w-[170px] shrink-0">
            {/* Disc background + border */}
            <div className="absolute inset-0 rounded-full bg-neutral-50/90 ring-1 ring-neutral-200/70" />

            {/* Grid pattern clipped to circle */}
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <svg className="h-full w-full opacity-[0.13]" aria-hidden="true">
                <defs>
                  <pattern id="rg2" width="13" height="13" patternUnits="userSpaceOnUse">
                    <path d="M 13 0 L 0 0 0 13" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#rg2)" />
              </svg>
            </div>

            {/* Concentric rings */}
            {[1, 0.66, 0.33].map((s, i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-full border border-neutral-300/60"
                style={{ transform: `scale(${s})` }}
              />
            ))}

            {/* Sweep arm */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-1/2 left-1/2 h-[8px] w-1/2 -translate-y-1/2 origin-left bg-gradient-to-r from-accent-400/50 to-transparent blur-[3px]" />
              <div className="absolute top-1/2 left-1/2 h-[1.5px] w-1/2 origin-left bg-gradient-to-r from-accent-500 to-transparent" />
            </motion.div>

            {/* Active dots — static base + one-shot ripple on each sweep hit */}
            {RADAR_DOTS_ACTIVE.map((dot, i) => (
              <div
                key={i}
                className="absolute h-2.5 w-2.5"
                style={{ top: dot.top, left: dot.left }}
              >
                <span className="absolute inset-0 rounded-full bg-accent-400" />
                {activeRipple[i] >= 0 && (
                  <motion.span
                    key={activeRipple[i]}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full bg-accent-300"
                  />
                )}
              </div>
            ))}

            {/* Passive dots — neutral-toned, ripple only */}
            {RADAR_DOTS_PASSIVE.map((dot, i) => (
              <div
                key={`p${i}`}
                className="absolute h-2 w-2"
                style={{ top: dot.top, left: dot.left }}
              >
                <span className="absolute inset-0 rounded-full bg-neutral-400/60" />
                {passiveRipple[i] >= 0 && (
                  <motion.span
                    key={passiveRipple[i]}
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 2.8, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full bg-neutral-300"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Metric — count + label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-center"
          >
            <span className="text-lg font-bold tabular-nums text-neutral-800">
              {t("meetings_booked_count")}
            </span>
            <p className="mt-0.5 text-[10px] font-medium leading-tight text-neutral-400">
              {t("leads_verified_label")}
            </p>
          </motion.div>
        </div>

        {/* RIGHT — Monochrome flow feed, newest entry at top */}
        <div className="flex min-h-0 flex-col gap-1.5 overflow-hidden pt-[10%]">
          <AnimatePresence initial={false}>
            {[...feedItems].reverse().map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="shrink-0 rounded-md border border-neutral-100 bg-neutral-50 px-2 py-1.5"
              >
                <p className="truncate text-[10.5px] leading-tight text-neutral-600">
                  {t(FEED_ENTRIES[item.entryIdx])}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

const SCENES = [ScenePipeline, SceneDataMining, SceneScale, SceneRadar];

/* ═══════════════════════════════════════════
   Main Export
   ═══════════════════════════════════════════ */
export function HeroSection() {
  const t = useTranslations("Home");
  const locale = useLocale();
  // DEV ONLY: scene loop test mode — restore original auto-rotation before launch:
  //   const advance = useCallback(() => setIndex(p => (p+1) % PHRASES.length), []);
  //   useEffect(() => { const id = setInterval(advance, INTERVAL); return () => clearInterval(id); }, [advance]);
  const [index, setIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(null);

  const resetTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setIndex((p) => (p + 1) % PHRASES.length);
    }, INTERVAL);
  }, []);

  useEffect(() => {
    resetTimer();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [resetTimer]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % PHRASES.length);
    resetTimer();
  }, [resetTimer]);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + PHRASES.length) % PHRASES.length);
    resetTimer();
  }, [resetTimer]);

  const ActiveScene = SCENES[index];

  return (
    <section className="relative overflow-hidden bg-[#fafcff] pt-24 pb-20 lg:pt-32 lg:pb-28">
      {/* Ambient background — layered gradient blobs */}
      <div className="pointer-events-none absolute inset-0">
        {/* Top-right primary glow */}
        <div className="absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full bg-primary-200/25 blur-[140px]" />
        {/* Left accent glow */}
        <div className="absolute top-48 -left-44 h-[450px] w-[450px] rounded-full bg-accent-200/20 blur-[130px]" />
        {/* Bottom center blend */}
        <div className="absolute -bottom-24 left-1/3 h-[400px] w-[500px] rounded-full bg-primary-100/15 blur-[120px]" />
        {/* Subtle top mesh gradient via CSS */}
        <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-br from-primary-50/40 via-transparent to-accent-50/30" />
      </div>

      <Container className="relative !max-w-[1400px] lg:!px-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">
          {/* ════ LEFT: Copy ════ */}
          <AnimatedSection className="text-left" blur>
            {/* Badge */}
            <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
              {t("stat3Value")} {t("stat3Label")}
            </span>

            {/* Headline — 3 controlled lines, no wrap */}
            <h1 className="mt-7 font-extrabold tracking-tight text-neutral-900 text-[1.9rem] leading-[1.2] sm:text-[2.4rem] lg:text-[3.2rem]">
              <span className="block whitespace-nowrap">
                {locale === "tr" ? "Tibexa ile" : "With Tibexa,"}
              </span>
              <span className="block whitespace-nowrap">
                {locale === "tr"
                  ? "küresel satışlarınızı"
                  : "scale your global sales —"}
              </span>
              {/* Dynamic line: overflow-hidden clips the y-slide, whitespace-nowrap stops wrapping */}
              <span className="relative block h-[1.2em] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={index}
                    initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 block whitespace-nowrap bg-gradient-to-r from-primary-500 to-accent-400 bg-clip-text text-transparent"
                  >
                    {t(PHRASES[index])}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-neutral-500 sm:text-xl">
              {t("heroSubtitle")}
            </p>

            {/* Buttons */}
            <div className="mt-10 flex items-center gap-4">
              <Button href="#contact" size="lg">
                {t("heroCTA")}
              </Button>
              <Button href="#services" variant="outline" size="lg">
                {t("heroSecondaryCTA")}
              </Button>
            </div>

            {/* Trust badge */}
            <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-500">
              <ShieldCheck className="h-3.5 w-3.5" />
              KVKK / GDPR Uyumlu
            </div>
          </AnimatedSection>

          {/* ════ RIGHT: The Engine ════ */}
          <AnimatedSection delay={0.15} className="hidden lg:block" blur direction="right">
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-10 rounded-[2rem] bg-gradient-to-br from-primary-200/20 to-primary-400/8 blur-3xl" />

              <div className="relative flex flex-col gap-5">
                {/* ── Main Card: fixed aspect, content fills ── */}
                <div
                  className="flex h-[370px] flex-col rounded-3xl border border-white/20 bg-white/40 p-6 shadow-2xl backdrop-blur-xl"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                      className="flex flex-1 flex-col"
                    >
                      <ActiveScene />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* ── Success Metrics ── */}
                <div className="rounded-2xl border border-white/20 bg-white/40 px-5 py-4 shadow-2xl backdrop-blur-xl">
                  <p className="mb-3 text-[9px] font-semibold uppercase tracking-widest text-neutral-400">
                    Success Metrics
                  </p>
                  <div className="grid grid-cols-3 divide-x divide-neutral-200/40">
                    {[
                      { icon: Target, value: "85%", label: "Accuracy", color: "text-primary-500" },
                      { icon: ShieldCheck, value: "50+", label: "Clients", color: "text-accent-500" },
                      { icon: TrendingUp, value: "3x", label: "ROI", color: "text-primary-500" },
                    ].map((s) => (
                      <div key={s.label} className="flex items-center justify-center gap-2.5 px-3">
                        <s.icon className={`h-4 w-4 shrink-0 ${s.color}`} />
                        <div>
                          <p className="text-base font-bold text-neutral-900">{s.value}</p>
                          <p className="text-[10px] text-neutral-400">{s.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Scene nav ── */}
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={goPrev}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white/70 text-neutral-500 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-neutral-800"
                    aria-label="Previous scene"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="flex gap-1.5">
                    {SCENES.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setIndex(i); resetTimer(); }}
                        className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-primary-500" : "w-1.5 bg-neutral-300 hover:bg-neutral-400"}`}
                        aria-label={`Scene ${i + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={goNext}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white/70 text-neutral-500 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-neutral-800"
                    aria-label="Next scene"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

      </Container>
    </section>
  );
}
