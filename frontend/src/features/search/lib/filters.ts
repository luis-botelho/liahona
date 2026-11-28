import type { SearchFilters, SearchSort } from "../types/search";

export const DEFAULT_FILTERS: SearchFilters = {
  q: "",
  type: "",
  category: "",
  location: "",
  sort: "recent",
  page: 1,
};

const SORTS: SearchSort[] = ["recent", "oldest", "title"];

export function filtersFromParams(params: URLSearchParams): SearchFilters {
  const rawType = params.get("type");
  const rawSort = params.get("sort") as SearchSort | null;
  const rawPage = Number(params.get("page"));

  return {
    q: (params.get("q") ?? "").slice(0, 120),
    type: rawType === "JOB" || rawType === "SERVICE" ? rawType : "",
    category: (params.get("category") ?? "").slice(0, 80),
    location: (params.get("location") ?? "").slice(0, 120),
    sort: rawSort && SORTS.includes(rawSort) ? rawSort : "recent",
    page: Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1,
  };
}

export function filtersToParams(filters: SearchFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.type) params.set("type", filters.type);
  if (filters.category.trim()) params.set("category", filters.category.trim());
  if (filters.location.trim()) params.set("location", filters.location.trim());
  if (filters.sort !== "recent") params.set("sort", filters.sort);
  if (filters.page > 1) params.set("page", String(filters.page));

  return params;
}

export function searchHref(filters: Partial<SearchFilters>): string {
  const params = filtersToParams({ ...DEFAULT_FILTERS, ...filters });
  const query = params.toString();
  return query ? `/search?${query}` : "/search";
}
