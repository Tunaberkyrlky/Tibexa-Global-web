"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";

/* ─── Monochrome SVG logos ─── */

function LogoMaersk() {
  return (
    <svg viewBox="0 0 120 28" fill="none" className="h-6 w-auto">
      <path d="M8 10h6v12H8z" fill="currentColor" opacity={0.6} />
      <path d="M18 6h6v16h-6z" fill="currentColor" opacity={0.8} />
      <path d="M28 10h6v12h-6z" fill="currentColor" opacity={0.6} />
      <text x="42" y="20" fontSize="13" fontWeight="700" fill="currentColor" fontFamily="Inter,system-ui,sans-serif">MAERSK</text>
    </svg>
  );
}

function LogoSiemens() {
  return (
    <svg viewBox="0 0 120 28" fill="none" className="h-6 w-auto">
      <text x="0" y="20" fontSize="13" fontWeight="700" fill="currentColor" fontFamily="Inter,system-ui,sans-serif" letterSpacing="0.08em">SIEMENS</text>
    </svg>
  );
}

function LogoDHL() {
  return (
    <svg viewBox="0 0 70 28" fill="none" className="h-6 w-auto">
      <rect y="6" width="70" height="16" rx="3" fill="currentColor" opacity={0.15} />
      <text x="35" y="18" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor" fontFamily="Inter,system-ui,sans-serif">DHL</text>
    </svg>
  );
}

function LogoSAP() {
  return (
    <svg viewBox="0 0 60 28" fill="none" className="h-6 w-auto">
      <rect y="4" width="60" height="20" rx="3" fill="currentColor" opacity={0.15} />
      <text x="30" y="18" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor" fontFamily="Inter,system-ui,sans-serif">SAP</text>
    </svg>
  );
}

function LogoBosch() {
  return (
    <svg viewBox="0 0 110 28" fill="none" className="h-6 w-auto">
      <circle cx="14" cy="14" r="12" fill="currentColor" opacity={0.15} />
      <circle cx="14" cy="14" r="6" stroke="currentColor" strokeWidth="2" fill="none" opacity={0.5} />
      <text x="32" y="19" fontSize="13" fontWeight="700" fill="currentColor" fontFamily="Inter,system-ui,sans-serif">BOSCH</text>
    </svg>
  );
}

function LogoKuehne() {
  return (
    <svg viewBox="0 0 130 28" fill="none" className="h-6 w-auto">
      <polygon points="14,2 26,14 14,26 2,14" fill="currentColor" opacity={0.2} />
      <polygon points="14,7 21,14 14,21 7,14" fill="currentColor" opacity={0.4} />
      <text x="32" y="19" fontSize="11" fontWeight="600" fill="currentColor" fontFamily="Inter,system-ui,sans-serif">KUEHNE+NAGEL</text>
    </svg>
  );
}

function LogoNaturagen() {
  return (
    <svg viewBox="0 0 148 28" fill="none" className="h-6 w-auto">
      {/* Centre leaf */}
      <path d="M14 22V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity={0.7} />
      <path d="M14 10 C14 10 10 7 8 3 C12 2 17 4 18 8 C19 11 14 10 14 10Z" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinejoin="round" opacity={0.8} />
      <path d="M14 14 C14 14 17 11 21 10 C21 14 19 17 16 18 C14 18 14 14 14 14Z" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinejoin="round" opacity={0.8} />
      <path d="M14 14 C14 14 11 11 7 10 C7 14 9 17 12 18 C14 18 14 14 14 14Z" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinejoin="round" opacity={0.8} />
      {/* lowercase naturagen */}
      <text x="28" y="20" fontSize="12.5" fontWeight="500" fill="currentColor" fontFamily="'Inter',system-ui,sans-serif" letterSpacing="0.01em">naturagen</text>
    </svg>
  );
}

const LOGOS = [LogoMaersk, LogoSiemens, LogoDHL, LogoSAP, LogoBosch, LogoKuehne, LogoNaturagen];

/* ─── Logo set — one full pass of all logos ─── */
function LogoSet({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    /* pr-14 matches the gap between logos so the loop wraps seamlessly */
    <div
      className="flex shrink-0 items-center gap-14 pr-14"
      aria-hidden={ariaHidden || undefined}
    >
      {LOGOS.map((Logo, i) => (
        <div
          key={i}
          className="flex shrink-0 items-center text-neutral-300 transition-colors duration-300 hover:text-neutral-600"
        >
          <Logo />
        </div>
      ))}
    </div>
  );
}

export function LogoCloud() {
  const t = useTranslations("LogoCloud");

  return (
    <section className="bg-white py-6">
      <Container>
        <p className="mb-5 text-center text-xs font-medium uppercase tracking-wider text-neutral-400">
          {t("title")}
        </p>
      </Container>

      {/* Marquee band */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />

        {/* Outer flex — animates as one unit; translates by -50% = exactly one LogoSet */}
        <div className="logo-marquee flex w-max">
          <LogoSet />
          <LogoSet ariaHidden />
        </div>
      </div>
    </section>
  );
}
