import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { pageLocale } from "@/i18n/page";
import { routing } from "@/i18n/routing";
import { pageAlternates } from "@/lib/seo";
import { PRODUCT_NAME, SITE_URL } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import "../globals.css";

// next/font downloads Inter at build time and serves it from this site:
// visitors never contact Google.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates(locale, ""),
    openGraph: {
      type: "website",
      siteName: PRODUCT_NAME,
      title: t("title"),
      description: t("description"),
      locale: locale === "es" ? "es_US" : "en_US",
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = await pageLocale(params);
  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
