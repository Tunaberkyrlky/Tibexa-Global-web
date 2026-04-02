import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import "../globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const titles: Record<Locale, string> = {
    en: "Tibexa Global | AI-Powered Lead Generation",
    tr: "Tibexa Global | Yapay Zeka Destekli Lead Generation",
  };

  const descriptions: Record<Locale, string> = {
    en: "Transform your lead generation with cutting-edge AI technology. Tibexa Global helps businesses find and convert their ideal customers.",
    tr: "İleri düzey yapay zeka teknolojisi ile lead generation sürecinizi dönüştürün. Tibexa Global, işletmelerin ideal müşterilerini bulmasına yardımcı olur.",
  };

  return {
    title: {
      default: titles[locale],
      template: `%s | Tibexa Global`,
    },
    description: descriptions[locale],
    metadataBase: new URL("https://tibexaglobal.com"),
    alternates: {
      canonical: locale === "en" ? "/" : `/${locale}`,
      languages: {
        en: "/",
        tr: "/tr",
      },
    },
    openGraph: {
      title: titles[locale],
      description: descriptions[locale],
      siteName: "Tibexa Global",
      locale: locale === "en" ? "en_US" : "tr_TR",
      type: "website",
    },
  };
}

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans">
        <NextIntlClientProvider messages={messages}>
          <ScrollProgress />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
