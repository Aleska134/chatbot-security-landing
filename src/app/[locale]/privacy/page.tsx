import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { container } from "@/components/ui";
import { pageLocale } from "@/i18n/page";
import { pageAlternates } from "@/lib/seo";
import { DASHBOARD_PRIVACY_URL, PRODUCT_NAME, SOURCE_URL } from "@/lib/site";

type Section = { h: string; p: string };

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "privacyPage" });
  return { title: `${t("title")} · ${PRODUCT_NAME}`, alternates: pageAlternates(locale, "/privacy") };
}

export default async function Privacy({ params }: PageProps<"/[locale]/privacy">) {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "privacyPage" });
  return (
    <>
      <Header sections={false} />
      <main id="main" className={`${container} max-w-3xl py-16`}>
        <h1 className="text-4xl font-bold tracking-[-0.02em]">{t("title")}</h1>
        <p className="mt-2 text-sm text-muted">{t("updated")}</p>
        {(t.raw("sections") as Section[]).map((section) => (
          <section key={section.h} className="mt-10">
            <h2 className="text-xl font-semibold">{section.h}</h2>
            <p className="mt-3 leading-relaxed text-muted">{section.p}</p>
          </section>
        ))}
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-accent">
          <a href={DASHBOARD_PRIVACY_URL} className="underline underline-offset-4">
            {t("dashboardLink")}
          </a>
          <a href={`${SOURCE_URL}/issues`} className="underline underline-offset-4">
            GitHub
          </a>
        </p>
      </main>
      <Footer />
    </>
  );
}
