"use client";

import { useRef, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { motion, useScroll, useMotionValueEvent, useTransform } from "motion/react";
import { Target, Globe, Zap, CalendarCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Step = {
  titleKey: string;
  descKey: string;
  outputKey: string;
  icon: LucideIcon;
  isHighlighted?: boolean;
};

const steps: Step[] = [
  { titleKey: "step1Title", descKey: "step1Desc", outputKey: "step1Output", icon: Target },
  { titleKey: "step2Title", descKey: "step2Desc", outputKey: "step2Output", icon: Globe },
  { titleKey: "step3Title", descKey: "step3Desc", outputKey: "step3Output", icon: Zap, isHighlighted: true },
  { titleKey: "step4Title", descKey: "step4Desc", outputKey: "step4Output", icon: CalendarCheck },
];

const THRESHOLDS = [0.15, 0.35, 0.55, 0.75];

function StepCard({ step, index, isVisible, t }: { step: Step; index: number; isVisible: boolean; t: (key: string) => string }) {
  return (
    <div
      className={[
        "relative flex h-full flex-col rounded-2xl p-6 lg:p-8",
        step.isHighlighted
          ? "bg-neutral-800 shadow-[0_0_48px_-8px_rgba(78,205,196,0.18)] ring-1 ring-accent-400/20"
          : "bg-neutral-800",
      ].join(" ")}
      style={{
        opacity: isVisible ? 1 : undefined,
        transform: isVisible ? "translateY(0) scale(1)" : undefined,
      }}
    >
      {step.isHighlighted && (
        <span className="absolute top-5 right-5 flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
        </span>
      )}

      <p className="font-mono text-[10px] font-medium tracking-[0.22em] text-primary-300 uppercase">
        Adım 0{index + 1}
      </p>

      <div
        className={[
          "mt-4 flex h-12 w-12 items-center justify-center rounded-xl lg:mt-5 lg:h-16 lg:w-16",
          step.isHighlighted ? "bg-accent-400/10" : "bg-neutral-700/60",
        ].join(" ")}
      >
        <step.icon
          className={[
            "h-6 w-6 lg:h-7 lg:w-7",
            step.isHighlighted ? "text-accent-400" : "text-primary-400",
          ].join(" ")}
        />
      </div>

      <h3 className="mt-4 text-base font-bold leading-snug text-white lg:mt-6 lg:text-xl">
        {t(step.titleKey)}
      </h3>

      <p
        className={[
          "mt-1 text-sm font-medium",
          step.isHighlighted ? "text-accent-400" : "text-primary-400",
        ].join(" ")}
      >
        {t(step.outputKey)}
      </p>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400 lg:mt-4 lg:text-base">
        {t(step.descKey)}
      </p>
    </div>
  );
}

function MobileHowItWorks() {
  const t = useTranslations("Home");

  return (
    <section id="how-it-works" className="bg-neutral-900 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-primary-300 uppercase">
            {t("howItWorksLabel")}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t("howItWorksTitle")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
            {t("howItWorksSubtitle")}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          {steps.map((step, i) => (
            <StepCard key={step.titleKey} step={step} index={i} isVisible={true} t={t} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function DesktopHowItWorks() {
  const t = useTranslations("Home");
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    let count = 0;
    for (let i = 0; i < THRESHOLDS.length; i++) {
      if (v >= THRESHOLDS[i]) count = i + 1;
    }
    setRevealed(count);
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      id="how-it-works"
      className="relative bg-neutral-900"
      style={{ height: "500vh" }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-primary-300 uppercase">
              {t("howItWorksLabel")}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t("howItWorksTitle")}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-400">
              {t("howItWorksSubtitle")}
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {steps.map((step, i) => {
              const isVisible = i < revealed;
              return (
                <div
                  key={step.titleKey}
                  className="transition-all duration-700 ease-out"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible
                      ? "translateY(0) scale(1)"
                      : "translateY(48px) scale(0.88)",
                  }}
                >
                  <StepCard step={step} index={i} isVisible={isVisible} t={t} />
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-8 h-[2px] w-full max-w-md rounded-full bg-neutral-700">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full rounded-full bg-gradient-to-r from-primary-400 to-accent-400"
            />
          </div>
        </Container>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mql.matches);
    setMounted(true);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  if (!mounted) return null;

  return isDesktop ? <DesktopHowItWorks /> : <MobileHowItWorks />;
}
