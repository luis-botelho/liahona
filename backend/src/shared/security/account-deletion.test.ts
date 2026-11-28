import { describe, expect, it } from "vitest";

import { canDeleteOwnAccount } from "./account-deletion.js";

describe("canDeleteOwnAccount", () => {
  it("permite WORKER e RECRUITER exercerem o direito ao esquecimento", () => {
    expect(canDeleteOwnAccount("WORKER")).toBe(true);
    expect(canDeleteOwnAccount("RECRUITER")).toBe(true);
  });

  it("bloqueia ADMIN para não remover o último administrador", () => {
    expect(canDeleteOwnAccount("ADMIN")).toBe(false);
  });
});
