import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CREATOR_NAME, CREATOR_URL, PRODUCT_NAME, SOURCE_URL } from "@/lib/site";
import { Mark } from "./Mark";
import { container } from "./ui";

export async function Footer() {
  const t = await getTranslations("footer");
  return (
    <footer className="border-t border-line">
      <div className={`${container} flex flex-col gap-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between`}>
        <div>
          <div className="flex items-center gap-2 font-semibold text-ink">
            <Mark size={18} />
            {PRODUCT_NAME}
          </div>
          <p className="mt-1">{t("tagline")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/privacy" className="hover:text-ink">
            {t("privacy")}
          </Link>
          <a href={SOURCE_URL} className="hover:text-ink">
            {t("source")}
          </a>
          <span className="text-xs">
            {t("builtBy")}{" "}
            <a href={CREATOR_URL} className="border-b border-dotted border-current hover:text-ink">
              {CREATOR_NAME}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
