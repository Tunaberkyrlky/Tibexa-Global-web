import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Quote } from "lucide-react";

const stats = [
  { valueKey: "stat1Value", labelKey: "stat1Label" },
  { valueKey: "stat2Value", labelKey: "stat2Label" },
  { valueKey: "stat3Value", labelKey: "stat3Label" },
  { valueKey: "stat4Value", labelKey: "stat4Label" },
];

const testimonials = [
  {
    quoteKey: "testimonial1Quote",
    nameKey: "testimonial1Name",
    roleKey: "testimonial1Role",
  },
  {
    quoteKey: "testimonial2Quote",
    nameKey: "testimonial2Name",
    roleKey: "testimonial2Role",
  },
  {
    quoteKey: "testimonial3Quote",
    nameKey: "testimonial3Name",
    roleKey: "testimonial3Role",
  },
];

export function TestimonialsSection() {
  const t = useTranslations("Home");

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <Container>
        <AnimatedSection className="mx-auto max-w-2xl text-center" blur>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {t("testimonialsTitle")}
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            {t("testimonialsSubtitle")}
          </p>
        </AnimatedSection>

        {/* Stats bar */}
        <AnimatedSection delay={0.1}>
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-neutral-200/60 bg-neutral-50/70 p-6 sm:p-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.valueKey} className="text-center">
                <p className="text-3xl font-bold text-neutral-900 sm:text-4xl">
                  {t(stat.valueKey)}
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  {t(stat.labelKey)}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Testimonial cards */}
        <AnimatedSection className="mt-14 grid gap-6 lg:grid-cols-3" stagger staggerInterval={0.12} blur>
          {testimonials.map((item) => (
            <div key={item.nameKey} className="flex h-full flex-col rounded-2xl border border-neutral-200/60 bg-white p-6 shadow-sm">
              <Quote className="h-8 w-8 text-primary-200" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-neutral-600">
                &ldquo;{t(item.quoteKey)}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-neutral-100 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                  {t(item.nameKey).charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">
                    {t(item.nameKey)}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {t(item.roleKey)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </AnimatedSection>
      </Container>
    </section>
  );
}
