"use client";

import { useTranslations } from "next-intl";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Globe, ShieldCheck, ArrowRight } from "lucide-react";
import { InteractiveGlobe } from "@/components/ui/InteractiveGlobe";
import { Link } from "@/i18n/navigation";

export function CTASection() {
  const t = useTranslations("Home");

  const trustItems = [
    t("cta_trust1"),
    t("cta_trust2"),
    t("cta_trust3"),
  ] as const;

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0b0b14]">
      {/* Aurora layers */}
      <div className="pointer-events-none absolute inset-0 animate-[aurora_12s_ease-in-out_infinite]"
        style={{
          background: [
            "radial-gradient(ellipse 90% 70% at 20% 50%, rgba(45,60,140,0.35) 0%, transparent 60%)",
            "radial-gradient(ellipse 60% 50% at 60% 20%, rgba(78,205,196,0.08) 0%, transparent 55%)",
            "radial-gradient(ellipse 80% 60% at 80% 70%, rgba(20,40,100,0.25) 0%, transparent 65%)",
            "radial-gradient(ellipse 50% 70% at 10% 80%, rgba(30,80,160,0.12) 0%, transparent 60%)",
          ].join(", "),
        }}
      />
      {/* Aurora shimmer */}
      <div className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(135deg, transparent 0%, rgba(78,205,196,0.03) 25%, transparent 40%, rgba(74,144,217,0.05) 60%, transparent 75%)",
        }}
      />
      {/* Noise texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
        }}
      />

      {/* Content — full edge-to-edge, taller */}
      <div className="relative grid min-h-[680px] items-center lg:grid-cols-2">

        {/* ── LEFT: Copy ── */}
        <div className="z-10 px-8 py-24 sm:px-12 lg:py-32 lg:pl-[max(2rem,calc((100vw-1200px)/2+1.5rem))] lg:pr-8">
          <AnimatedSection blur direction="left">
            {/* Badge */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-400/25 bg-primary-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary-300">
              <Globe className="h-3.5 w-3.5" />
              {t("cta_badge")}
            </span>

            {/* Headline */}
            <h2 className="mt-7 max-w-xl bg-gradient-to-br from-white via-white to-accent-300/80 bg-clip-text text-4xl font-bold leading-[1.1] tracking-tight text-transparent sm:text-5xl lg:text-[3.25rem]">
              {t("cta_headline")}
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-400">
              {t("cta_desc")}
            </p>

            {/* Button group */}
            <div className="mt-12">
              {/* Micro-copy */}
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-primary-400/60">
                {t("cta_duration_hint")}
              </p>

              {/* Gradient button */}
              <Link
                href="#contact"
                className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-accent-400 via-accent-400 to-primary-400 px-10 py-5 text-lg font-bold text-neutral-900 shadow-[0_0_40px_rgba(78,205,196,0.35)] transition-all duration-200 hover:shadow-[0_0_60px_rgba(78,205,196,0.5)] hover:brightness-110 active:scale-[0.98]"
              >
                <Globe className="h-5 w-5" />
                {t("cta_button")}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            {/* Trust / Friction reducers */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              {trustItems.map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-primary-400/50" />
                  {item}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* ── RIGHT: Orb Globe ── */}
        <div className="relative h-[400px] lg:h-full lg:min-h-[680px]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_40%_50%,rgba(74,144,217,0.08)_0%,transparent_65%)]" />
          <InteractiveGlobe className="absolute inset-0" />
        </div>

      </div>
    </section>
  );
}
