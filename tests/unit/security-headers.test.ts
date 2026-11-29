import { describe, expect, it } from "vitest";
import { buildCsp, securityHeaders } from "../../next.config";

function directives(csp: string): Record<string, string[]> {
  return Object.fromEntries(
    csp.split(";").map((part) => {
      const [name, ...values] = part.trim().split(/\s+/);
      return [name, values];
    }),
  );
}

describe("security headers", () => {
  const get = (key: string) => securityHeaders.find((h) => h.key === key)?.value;

  it("blocks framing, type sniffing and full referrers", () => {
    expect(get("X-Content-Type-Options")).toBe("nosniff");
    expect(get("X-Frame-Options")).toBe("DENY");
    expect(get("Content-Security-Policy")).toContain("frame-ancestors 'none'");
    expect(get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
  });

  it("asks browsers to remember HTTPS for at least a year", () => {
    const maxAge = Number(/max-age=(\d+)/.exec(get("Strict-Transport-Security") ?? "")?.[1]);
    expect(maxAge).toBeGreaterThanOrEqual(31536000);
  });
});

describe("content security policy", () => {
  it("loads scripts, fonts and images only from this site", () => {
    const csp = directives(buildCsp());
    expect(csp["script-src"]).toEqual(["'self'", "'unsafe-inline'"]);
    expect(csp["font-src"]).toEqual(["'self'"]);
    expect(csp["img-src"]).toEqual(["'self'", "data:"]);
    expect(csp["connect-src"]).toEqual(["'self'"]);
    expect(csp["frame-src"]).toEqual(["'none'"]);
    expect(csp["object-src"]).toEqual(["'none'"]);
  });

  it("never allows eval in production", () => {
    expect(buildCsp()).not.toContain("unsafe-eval");
    expect(buildCsp({ dev: true })).toContain("unsafe-eval");
  });

  it("allows the Vercel toolbar only on preview deployments", () => {
    expect(buildCsp()).not.toContain("vercel.live");
    expect(directives(buildCsp({ preview: true }))["frame-src"]).toEqual(["https://vercel.live"]);
  });
});
