import { describe, expect, it } from "vitest";

import { buildWhatsAppUrl } from "./whatsapp";

describe("buildWhatsAppUrl", () => {
  it("formata o telefone e a mensagem", () => {
    const url = buildWhatsAppUrl("(11) 98888-8888", "Vaga de React");

    expect(url).toMatch(/^https:\/\/wa\.me\/11988888888\?text=/);
    expect(url).toContain(encodeURIComponent("Vaga de React"));
  });

  it("retorna null quando não há dígitos", () => {
    expect(buildWhatsAppUrl("", "Vaga")).toBeNull();
    expect(buildWhatsAppUrl("(  ) -", "Vaga")).toBeNull();
  });
});
