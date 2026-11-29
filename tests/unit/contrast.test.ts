import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Reads the color tokens from globals.css and checks WCAG contrast for each theme.
const css = readFileSync(new URL("../../src/app/globals.css", import.meta.url), "utf8");

function tokens(selector: string): Record<string, string> {
  const block = css.slice(css.indexOf(selector)).split("}")[0];
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe.each([
  ["day", ':root[data-theme="day"]'],
  ["night", ':root[data-theme="night"]'],
])("%s theme", (_, selector) => {
  const c = tokens(selector);

  it("has readable text on every surface", () => {
    for (const bg of [c.bg, c.surface, c["surface-2"]]) {
      for (const fg of [c.ink, c.muted, c.accent, c.danger]) {
        expect(ratio(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("has readable button text", () => {
    expect(ratio(c["on-accent"], c.accent)).toBeGreaterThanOrEqual(4.5);
    expect(ratio(c["on-accent"], c["accent-hover"])).toBeGreaterThanOrEqual(4.5);
  });
});
