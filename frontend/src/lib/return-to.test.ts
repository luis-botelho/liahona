import { beforeEach, describe, expect, it, vi } from "vitest";

import { buildReturnToHref, getSafeReturnTo } from "./return-to";

describe("return-to", () => {
  beforeEach(() => {
    vi.stubGlobal("window", { location: { origin: "https://lia.test" } });
  });

  it("aceita caminhos internos", () => {
    expect(getSafeReturnTo("/opportunities/123")).toBe("/opportunities/123");
    expect(getSafeReturnTo("/dashboard?tab=profile")).toBe(
      "/dashboard?tab=profile",
    );
  });

  it("rejeita URLs externas, protocol-relative e telas de auth", () => {
    expect(getSafeReturnTo("https://evil.test")).toBeNull();
    expect(getSafeReturnTo("//evil.test")).toBeNull();
    expect(getSafeReturnTo("/login")).toBeNull();
    expect(getSafeReturnTo("/register")).toBeNull();
    expect(getSafeReturnTo(null)).toBeNull();
  });

  it("codifica o retorno ao montar o link", () => {
    expect(buildReturnToHref("/login", "/applications?tab=all")).toBe(
      "/login?returnTo=%2Fapplications%3Ftab%3Dall",
    );
  });
});
