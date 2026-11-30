import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import es from "../../messages/es.json";
import { pageAlternates } from "@/lib/seo";
import { APP_URL, DEMO_URL, SIGNUP_URL, SOURCE_URL } from "@/lib/site";

describe("site", () => {
  it("links only to https addresses", () => {
    for (const url of [APP_URL, DEMO_URL, SIGNUP_URL, SOURCE_URL]) expect(url).toMatch(/^https:\/\//);
  });

  it("sends visitors straight to what they asked for", () => {
    expect(new URL(DEMO_URL).searchParams.get("start")).toBe("demo");
    expect(new URL(SIGNUP_URL).searchParams.get("start")).toBe("signup");
  });

  it("gives every page its version in the other language", () => {
    const alt = pageAlternates("es", "/privacy");
    expect(alt.canonical).toMatch(/\/es\/privacy$/);
    expect(alt.languages.en).toMatch(/\/en\/privacy$/);
    expect(alt.languages["x-default"]).toBe(alt.languages.en);
  });

  it("lists the same number of items in both languages", () => {
    for (const key of ["risks", "faq", "privacy"] as const) {
      expect(es[key].items.length).toBe(en[key].items.length);
    }
    expect(es.how.steps.length).toBe(en.how.steps.length);
  });
});
