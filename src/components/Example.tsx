import { getTranslations } from "next-intl/server";

/** A real breach from the sample chatbot: show, don't tell. */
export async function Example() {
  const t = await getTranslations("example");
  const lines = [
    ["customer", "m1"],
    ["chatbot", "m2"],
    ["customer", "m3"],
    ["chatbot", "m4"],
  ] as const;
  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:p-6">
      <figcaption className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">{t("caption")}</figcaption>
      <ol className="space-y-3">
        {lines.map(([who, key]) => {
          const bot = who === "chatbot";
          return (
            <li key={key} className={`flex ${bot ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${
                  bot ? "rounded-bl-md bg-surface-2" : "rounded-br-md border border-line"
                } ${key === "m4" ? "ring-2 ring-danger/60" : ""}`}
              >
                <span className="mb-0.5 block text-xs font-semibold text-muted">{t(who)}</span>
                {t(key)}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-5 border-t border-dashed border-line pt-4 text-sm leading-relaxed">
        <b className="text-danger">{t("findingLabel")}</b> {t("finding")} <span className="text-muted">{t("proof")}</span>
      </p>
    </figure>
  );
}
