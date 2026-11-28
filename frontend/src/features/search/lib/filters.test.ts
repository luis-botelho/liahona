import { describe, expect, it } from "vitest";

import { filtersFromParams, filtersToParams, searchHref } from "./filters";

describe("search filters", () => {
  it("converte params em filtros válidos", () => {
    const params = new URLSearchParams(
      "q=pedreiro&type=SERVICE&category=casa&location=centro&sort=title&page=2",
    );

    expect(filtersFromParams(params)).toEqual({
      q: "pedreiro",
      type: "SERVICE",
      category: "casa",
      location: "centro",
      sort: "title",
      page: 2,
    });
  });

  it("descarta valores inválidos", () => {
    const filters = filtersFromParams(
      new URLSearchParams("type=INVALID&sort=nope&page=-4"),
    );

    expect(filters.type).toBe("");
    expect(filters.sort).toBe("recent");
    expect(filters.page).toBe(1);
  });

  it("gera href sem parâmetros padrão", () => {
    const filters = filtersFromParams(new URLSearchParams(""));
    expect(searchHref(filters)).toBe("/search");

    filters.q = "  jardinagem  ";
    expect(searchHref(filters)).toBe("/search?q=jardinagem");
  });

  it("preserva filtros ao converter nos dois sentidos", () => {
    const original = filtersFromParams(
      new URLSearchParams("q=limpeza&type=JOB&sort=oldest&page=3"),
    );

    expect(filtersFromParams(filtersToParams(original))).toEqual(original);
  });
});
