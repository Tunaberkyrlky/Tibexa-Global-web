"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { clsx } from "clsx";

const faqKeys = [
  { q: "faq1Q", a: "faq1A" },
  { q: "faq2Q", a: "faq2A" },
  { q: "faq3Q", a: "faq3A" },
  { q: "faq4Q", a: "faq4A" },
  { q: "faq5Q", a: "faq5A" },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-neutral-200/60">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="pr-4 text-base font-medium text-neutral-900">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0"
        >
          <ChevronDown className="h-5 w-5 text-neutral-400" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-neutral-600">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const t = useTranslations("Home");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-neutral-50/70 py-24 sm:py-32">
      <Container>
        <AnimatedSection className="mx-auto max-w-2xl text-center" blur>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {t("faqTitle")}
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            {t("faqSubtitle")}
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-neutral-200/60 bg-white px-6 shadow-sm sm:px-8">
            {faqKeys.map((faq, i) => (
              <FAQItem
                key={faq.q}
                question={t(faq.q)}
                answer={t(faq.a)}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
