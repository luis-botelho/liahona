import { describe, expect, it } from "vitest";

import { isMobileWidth, MOBILE_BREAKPOINT } from "./mobile";

describe("isMobileWidth", () => {
  it("considera mobile apenas larguras positivas até o breakpoint", () => {
    expect(isMobileWidth(320)).toBe(true);
    expect(isMobileWidth(375)).toBe(true);
    expect(isMobileWidth(MOBILE_BREAKPOINT)).toBe(true);
  });

  it("mantém desktop e valores inválidos fora do formato mobile", () => {
    expect(isMobileWidth(MOBILE_BREAKPOINT + 1)).toBe(false);
    expect(isMobileWidth(1440)).toBe(false);
    expect(isMobileWidth(0)).toBe(false);
    expect(isMobileWidth(undefined)).toBe(false);
  });
});
