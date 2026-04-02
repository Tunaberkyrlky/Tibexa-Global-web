"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { motion } from "motion/react";
import {
  Crosshair,
  CalendarCheck,
  UserCheck,
  TrendingUp,
  ArrowRight,
  BarChart3,
  Users,
  Clock,
  Target,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/* ── Types ── */
type Feature = {
  titleKey: string;
  descKey: string;
  kpiKey: string;
  icon: LucideIcon;
  isHighlighted?: boolean;
  visual: () => ReactNode;
};

/* ── Mini-visual components for each card ── */
function AccuracyVisual() {
  const bars = [68, 74, 85, 79, 85];
  return (
    <div className="flex items-end gap-2 h-24">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: "easeOut" }}
          className="flex-1 origin-bottom rounded-md bg-primary-100"
          style={{ height: `${h}%` }}
        >
          <div
            className="w-full rounded-md bg-gradient-to-t from-primary-400 to-primary-300"
            style={{ height: `${h}%` }}
          />
        </motion.div>
      ))}
      <div className="absolute bottom-0 right-0 rounded-full bg-primary-500 px-2 py-0.5 text-[10px] font-bold text-white">
        %85
      </div>
    </div>
  );
}

function MeetingsVisual() {
  const meetings = [
    { flag: "🇮🇹", company: "Mermer İth.", status: "Onaylandı" },
    { flag: "🇺🇸", company: "Yazılım Şti.", status: "Onaylandı" },
    { flag: "🇦🇪", company: "Distribütör", status: "Planlandı" },
    { flag: "🇩🇪", company: "Toptancı", status: "Onaylandı" },
    { flag: "🇫🇷", company: "İthalatçı", status: "Planlandı" },
  ];
  return (
    <div className="space-y-2">
      {meetings.map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
          className="flex items-center gap-3 rounded-lg bg-neutral-50 px-3 py-2"
        >
          <span className="text-base">{m.flag}</span>
          <span className="flex-1 text-xs font-medium text-neutral-700">
            {m.company}
          </span>
          <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-600">
            {m.status}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function BuyerProfileVisual() {
  const scores = [
    { label: "Niyet Sinyali", pct: 92 },
    { label: "Şirket Eşleşme", pct: 88 },
    { label: "Bütçe Uyumu", pct: 76 },
    { label: "Karar Verici", pct: 95 },
  ];
  return (
    <div className="space-y-3">
      {scores.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-neutral-500">{s.label}</span>
            <span className="text-xs font-bold text-accent-600">
              %{s.pct}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-neutral-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${s.pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-300"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function GrowthVisual() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {[
        { value: "3X", label: "Görüşme", icon: Users },
        { value: "90", label: "Gün", icon: Clock },
        { value: "+%300", label: "Büyüme", icon: TrendingUp },
      ].map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 + i * 0.1, type: "spring" }}
          className="flex flex-col items-center gap-1.5 rounded-xl bg-neutral-50 p-3"
        >
          <item.icon className="h-4 w-4 text-primary-400" />
          <span className="text-lg font-bold text-primary-600">
            {item.value}
          </span>
          <span className="text-[10px] text-neutral-500">{item.label}</span>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Feature data ── */
const features: Feature[] = [
  {
    titleKey: "feature1Title",
    descKey: "feature1Desc",
    kpiKey: "feature1Kpi",
    icon: Crosshair,
    visual: AccuracyVisual,
  },
  {
    titleKey: "feature2Title",
    descKey: "feature2Desc",
    kpiKey: "feature2Kpi",
    icon: CalendarCheck,
    visual: MeetingsVisual,
  },
  {
    titleKey: "feature3Title",
    descKey: "feature3Desc",
    kpiKey: "feature3Kpi",
    icon: UserCheck,
    isHighlighted: true,
    visual: BuyerProfileVisual,
  },
  {
    titleKey: "feature4Title",
    descKey: "feature4Desc",
    kpiKey: "feature4Kpi",
    icon: TrendingUp,
    visual: GrowthVisual,
  },
];

/* ── Main component ── */
export function FeaturesSection() {
  const t = useTranslations("Home");

  return (
    <section id="services" className="py-24 sm:py-32">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {t("featuresTitle")}
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            {t("featuresSubtitle")}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Center line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-0 hidden h-full w-0.5 origin-top -translate-x-1/2 bg-gradient-to-b from-transparent via-primary-300 to-transparent md:block"
          />

          <div className="space-y-16 md:space-y-24">
            {features.map((feature, i) => {
              const isLeft = i % 2 === 0;
              const Visual = feature.visual;

              return (
                <div key={feature.titleKey} className="relative">
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2,
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="absolute left-1/2 top-8 z-10 hidden -translate-x-1/2 md:block"
                  >
                    {feature.isHighlighted ? (
                      <span className="flex h-5 w-5 items-center justify-center">
                        <span className="absolute h-5 w-5 animate-ping rounded-full bg-accent-300 opacity-40" />
                        <span className="relative h-4 w-4 rounded-full bg-accent-400 ring-4 ring-accent-100" />
                      </span>
                    ) : (
                      <span className="block h-4 w-4 rounded-full bg-primary-500 ring-4 ring-primary-100" />
                    )}
                  </motion.div>

                  {/* Card row */}
                  <div
                    className={`flex flex-col md:flex-row md:items-start md:gap-8 ${
                      isLeft ? "" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Card side */}
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.1,
                        ease: "easeOut",
                      }}
                      className={`w-full md:w-[calc(50%-2rem)] ${
                        isLeft ? "md:text-right" : ""
                      }`}
                    >
                      <div
                        className={[
                          "rounded-2xl border p-8 transition-shadow duration-300 hover:shadow-xl",
                          feature.isHighlighted
                            ? "border-accent-200/60 bg-accent-50/30 shadow-[0_0_40px_-10px_rgba(78,205,196,0.15)]"
                            : "border-neutral-200/60 bg-white shadow-sm",
                        ].join(" ")}
                      >
                        {/* Top row: step label + KPI badge */}
                        <div
                          className={`flex items-center justify-between gap-3 ${
                            isLeft ? "md:flex-row-reverse" : ""
                          }`}
                        >
                          <p
                            className={[
                              "text-[10px] font-semibold uppercase tracking-[0.15em]",
                              feature.isHighlighted
                                ? "text-accent-600"
                                : "text-primary-500",
                            ].join(" ")}
                          >
                            Adım 0{i + 1}
                          </p>
                          <span
                            className={[
                              "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold",
                              feature.isHighlighted
                                ? "bg-accent-100 text-accent-700"
                                : "bg-primary-100 text-primary-700",
                            ].join(" ")}
                          >
                            {t(feature.kpiKey)}
                          </span>
                        </div>

                        {/* Icon + Title */}
                        <div
                          className={`mt-5 flex items-center gap-4 ${
                            isLeft ? "md:flex-row-reverse" : ""
                          }`}
                        >
                          <div
                            className={[
                              "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                              feature.isHighlighted
                                ? "bg-accent-100 text-accent-600"
                                : "bg-primary-50 text-primary-600",
                            ].join(" ")}
                          >
                            <feature.icon className="h-6 w-6" />
                          </div>
                          <h3
                            className={`text-lg font-bold text-neutral-900 ${
                              isLeft ? "md:text-right" : ""
                            }`}
                          >
                            {t(feature.titleKey)}
                          </h3>
                        </div>

                        {/* Description */}
                        <p
                          className={`mt-4 text-sm leading-relaxed text-neutral-500 ${
                            isLeft ? "md:text-right" : ""
                          }`}
                        >
                          {t(feature.descKey)}
                        </p>

                        {/* Visual representation */}
                        <div className="relative mt-6 rounded-xl bg-white p-4 ring-1 ring-neutral-100">
                          <Visual />
                        </div>
                      </div>
                    </motion.div>

                    {/* Spacer for the other side */}
                    <div className="hidden w-[calc(50%-2rem)] md:block" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
