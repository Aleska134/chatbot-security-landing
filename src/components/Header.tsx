import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { DEMO_URL, PRODUCT_NAME } from "@/lib/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { Mark } from "./Mark";
import { ThemeToggle } from "./ThemeToggle";
import { container } from "./ui";

export async function Header({ sections = true }: { sections?: boolean }) {
  const t = await getTranslations("nav");
  const links = [
    ["#how", t("how")],
    ["#risks", t("risks")],
    ["#report", t("report")],
    ["#faq", t("faq")],
  ] as const;
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-surface focus:px-3 focus:py-2">
        {t("skip")}
      </a>
      <div className={`${container} flex h-16 items-center gap-6`}>
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-[-0.01em]">
          <Mark />
          <span>{PRODUCT_NAME}</span>
        </Link>
        {sections && (
          <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-medium text-muted lg:flex">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="transition-colors hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
        )}
        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitch />
          <ThemeToggle />
          <a
            href={DEMO_URL}
            className="hidden h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            {t("demo")}
          </a>
        </div>
      </div>
    </header>
  );
}
