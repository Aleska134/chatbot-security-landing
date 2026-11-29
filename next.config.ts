import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/*
  Content-Security-Policy without a nonce, so pages stay static. Next needs
  'unsafe-inline' for its small inline scripts. Everything else is limited to
  this site: no third-party scripts, fonts, images or frames. eval only in
  development (hot reload); the Vercel toolbar only on preview deployments.
*/
export function buildCsp({ dev = false, preview = false }: { dev?: boolean; preview?: boolean } = {}): string {
  const vercelLive = preview ? "https://vercel.live" : "";
  const join = (...parts: string[]) => parts.filter(Boolean).join(" ");
  return [
    "default-src 'self'",
    `script-src ${join("'self'", "'unsafe-inline'", dev ? "'unsafe-eval'" : "", vercelLive)}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src ${join("'self'", "data:", vercelLive)}`,
    "font-src 'self'",
    `connect-src ${join("'self'", vercelLive)}`,
    `frame-src ${vercelLive || "'none'"}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: buildCsp({
      dev: process.env.NODE_ENV === "development",
      preview: process.env.VERCEL_ENV === "preview",
    }),
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
