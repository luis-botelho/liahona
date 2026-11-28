import { describe, expect, it } from "vitest";

import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  canonicalUrl,
  metaDescription,
  pageTitle,
  robotsDirective,
} from "./seo";

describe("seo", () => {
  it("monta títulos com o nome do site sem duplicar o padrão", () => {
    expect(pageTitle("Privacidade e dados")).toBe("Privacidade e dados | LIA");
    expect(pageTitle("  Busca  de  vagas  ")).toBe("Busca de vagas | LIA");
    expect(pageTitle()).toBe(DEFAULT_TITLE);
  });

  it("normaliza descrições e canonical sem duplicar barras", () => {
    expect(metaDescription("  Uma\n descrição  qualquer ")).toBe(
      "Uma descrição qualquer",
    );
    expect(metaDescription()).toBe(DEFAULT_DESCRIPTION);
    expect(canonicalUrl("/opportunities/123/", "https://lia.test/")).toBe(
      "https://lia.test/opportunities/123",
    );
    expect(canonicalUrl("/search?q=estoque", "https://lia.test")).toBe(
      "https://lia.test/search?q=estoque",
    );
  });

  it("mantém rotas privadas e de erro fora do índice", () => {
    expect(robotsDirective({})).toBe("index, follow");
    expect(robotsDirective({ indexable: false })).toBe("noindex, nofollow");
    expect(
      robotsDirective({ indexable: false, robots: "noindex, follow" }),
    ).toBe("noindex, follow");
  });
});
