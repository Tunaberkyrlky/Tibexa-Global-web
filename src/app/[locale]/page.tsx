import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/home/HeroSection";
import { LogoCloud } from "@/components/home/LogoCloud";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    title:
      locale === "tr"
        ? "Tibexa Global | Yapay Zeka Destekli Lead Generation"
        : "Tibexa Global | AI-Powered Lead Generation",
    description:
      locale === "tr"
        ? "Yapay zeka teknolojisi ile nitelikli müşteri adayları üretin. Tibexa Global ile satış süreçlerinizi dönüştürün."
        : "Generate qualified leads with cutting-edge AI technology. Transform your sales pipeline with Tibexa Global.",
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <LogoCloud />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
