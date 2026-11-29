import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Example } from "@/components/Example";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buttonPrimary, buttonSecondary, container, eyebrow, sectionTitle } from "@/components/ui";
import { pageLocale } from "@/i18n/page";
import { APP_URL } from "@/lib/site";
import reportImage from "../../../public/images/report.png";

type Item = { t: string; d: string };
type Step = Item & { n: string; label: string };
type Risk = { attack: string; impact: string };
type Faq = { q: string; a: string };

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale });

  return (
    <>
      <Header />
      <main id="main">
        {/* Hero: the promise on the left, the proof on the right. */}
        <section className={`${container} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr]`}>
          <div>
            <p className={eyebrow}>{t("hero.kicker")}</p>
            <h1 className="mt-4 text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
              {t("hero.title")}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t("hero.sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={APP_URL} className={buttonPrimary}>
                {t("hero.ctaDemo")} <Arrow />
              </a>
              <a href="#report" className={buttonSecondary}>
                {t("hero.ctaReport")}
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">{t("hero.note")}</p>
          </div>
          <Example />
        </section>

        {/* How it works */}
        <section id="how" className="border-y border-line bg-surface">
          <div className={`${container} py-16 sm:py-20`}>
            <h2 className={sectionTitle}>{t("how.title")}</h2>
            <ol className="mt-10 grid gap-10 md:grid-cols-3">
              {(t.raw("how.steps") as Step[]).map((step) => (
                <li key={step.n}>
                  <p className="text-sm font-bold tracking-[0.06em] text-accent">
                    {step.n} · {step.label.toUpperCase()}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{step.t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What we test, in business terms */}
        <section id="risks" className={`${container} py-16 sm:py-20`}>
          <h2 className={sectionTitle}>{t("risks.title")}</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">{t("risks.sub")}</p>
          <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="hidden grid-cols-[1.4fr_1fr] gap-6 border-b border-line bg-surface-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-muted sm:grid">
              <span>{t("risks.attackHeader")}</span>
              <span>{t("risks.impactHeader")}</span>
            </div>
            <ul>
              {(t.raw("risks.items") as Risk[]).map((risk) => (
                <li key={risk.attack} className="grid gap-1 border-b border-line px-6 py-4 last:border-b-0 sm:grid-cols-[1.4fr_1fr] sm:gap-6">
                  <span>{risk.attack}</span>
                  <span className="font-semibold text-danger">{risk.impact}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why the findings hold up */}
        <section className="border-y border-line bg-surface">
          <div className={`${container} py-16 sm:py-20`}>
            <h2 className={sectionTitle}>{t("trust.title")}</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">{t("trust.sub")}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Card title={t("trust.ruleTitle")} text={t("trust.ruleText")} />
              <Card title={t("trust.judgeTitle")} text={t("trust.judgeText")} />
            </div>
            <h3 className="mt-12 text-lg font-semibold">{t("trust.resultsTitle")}</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Result tone="danger" text={t("trust.weak")} />
              <Result tone="ok" text={t("trust.hardened")} />
            </div>
          </div>
        </section>

        {/* The report */}
        <section id="report" className={`${container} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr]`}>
          <div>
            <h2 className={sectionTitle}>{t("report.title")}</h2>
            <p className="mt-3 text-lg text-muted">{t("report.sub")}</p>
            <ul className="mt-8 space-y-6">
              {(t.raw("report.points") as Item[]).map((point) => (
                <li key={point.t} className="flex gap-4">
                  <Check />
                  <div>
                    <h3 className="font-semibold">{point.t}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{point.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a href={APP_URL} className={`${buttonSecondary} mt-8`}>
              {t("report.cta")} <Arrow />
            </a>
          </div>
          <div className="relative max-h-[560px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_48px_-24px_rgba(0,0,0,0.3)]">
            <Image src={reportImage} alt={t("report.imageAlt")} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
          </div>
        </section>

        {/* Privacy and authorization */}
        <section className="border-y border-line bg-surface">
          <div className={`${container} py-16 sm:py-20`}>
            <h2 className={sectionTitle}>{t("privacy.title")}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {(t.raw("privacy.items") as Item[]).map((item) => (
                <Card key={item.t} title={item.t} text={item.d} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className={`${container} py-16 sm:py-20`}>
          <h2 className={sectionTitle}>{t("faq.title")}</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {(t.raw("faq.items") as Faq[]).map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden="true" className="text-2xl font-normal text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final call to action */}
        <section className={`${container} pb-20`}>
          <div className="rounded-3xl border border-line bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className={sectionTitle}>{t("cta.title")}</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-muted">{t("cta.sub")}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={APP_URL} className={buttonPrimary}>
                {t("cta.demo")} <Arrow />
              </a>
              <a href={APP_URL} className={buttonSecondary}>
                {t("cta.signup")}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-line bg-bg p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{text}</p>
    </div>
  );
}

function Result({ tone, text }: { tone: "danger" | "ok"; text: string }) {
  const edge = tone === "danger" ? "border-l-danger" : "border-l-ok";
  return <p className={`rounded-xl border border-line border-l-4 ${edge} bg-bg p-5 leading-relaxed`}>{text}</p>;
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <span aria-hidden="true" className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full bg-accent/12 text-accent">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
        <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
