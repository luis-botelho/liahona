import { describe, expect, it } from "vitest";

import { safeExternalHref, safeHttpUrl } from "./safe-url";

describe("safe-url", () => {
  it("aceita URLs https válidas", () => {
    expect(safeHttpUrl("https://exemplo.com/foto.jpg")).toBe(
      "https://exemplo.com/foto.jpg",
    );
    expect(safeExternalHref("http://exemplo.com:8080/curso")).toBe(
      "http://exemplo.com:8080/curso",
    );
  });

  it("rejeita protocolos que não sejam http(s)", () => {
    expect(safeHttpUrl("javascript:alert(1)")).toBeNull();
    expect(safeHttpUrl("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(safeHttpUrl("ftp://exemplo.com/arquivo")).toBeNull();
  });

  it("rejeita credenciais na URL", () => {
    expect(safeHttpUrl("https://user:pass@exemplo.com/foto.jpg")).toBeNull();
    expect(safeExternalHref("http://user@exemplo.com")).toBeNull();
  });

  it("rejeita URLs relativas e entradas vazias", () => {
    expect(safeHttpUrl("/foto.jpg")).toBeNull();
    expect(safeHttpUrl("exemplo.com")).toBeNull();
    expect(safeHttpUrl("   ")).toBeNull();
  });
});
