"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

/** Same page in the other language. */
export function LanguageSwitch() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "es" ? "en" : "es";
  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      lang={other}
      className="grid h-10 place-items-center rounded-lg border border-line px-3 text-sm font-semibold text-muted transition-colors hover:text-ink"
    >
      <span className="sr-only">{t("language")}: </span>
      {other.toUpperCase()}
    </Link>
  );
}
