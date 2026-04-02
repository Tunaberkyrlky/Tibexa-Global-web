import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { ExternalLink, Share2, Mail } from "lucide-react";

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");

  return (
    <footer className="border-t border-neutral-200/60 bg-neutral-50">
      <Container>
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <img src="/tibexa-logo.svg" alt="Tibexa Global" className="h-8 w-auto" />
              <span className="text-lg font-semibold text-neutral-900">
                Tibexa <span className="text-primary-600">Global</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500">
              {t("description")}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">
              {t("quickLinks")}
            </h3>
            <ul className="mt-4 space-y-3">
              {([
                { key: "home" as const, href: "/" },
                { key: "services" as const, href: "/#services" },
                { key: "about" as const, href: "/#how-it-works" },
                { key: "contact" as const, href: "/#contact" },
              ]).map(
                (item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                    >
                      {nav(item.key)}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">
              {t("legal")}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/#" className="text-sm text-neutral-500 transition-colors hover:text-neutral-900">
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link href="/#" className="text-sm text-neutral-500 transition-colors hover:text-neutral-900">
                  {t("terms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">
              {t("followUs")}
            </h3>
            <div className="mt-4 flex gap-3">
              {[
                { icon: ExternalLink, label: "LinkedIn", href: "https://linkedin.com/company/tibexaglobal" },
                { icon: Share2, label: "Twitter", href: "https://x.com/tibexaglobal" },
                { icon: Mail, label: "Email", href: "mailto:hello@tibexaglobal.com" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-200/60 hover:text-neutral-700"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-200/60 py-6">
          <p className="text-center text-sm text-neutral-400">
            {t("copyright")}
          </p>
        </div>
      </Container>
    </footer>
  );
}
