import { api } from "@/services/api";

import type {
  Paginated,
  OpportunitySearchResult,
  SearchFilters,
  WorkerSearchResult,
} from "../types/search";

interface ApiResponse<T> {
  success: true;
  data: T;
  meta: Paginated<T>["meta"];
}

export async function searchOpportunities(filters: SearchFilters) {
  const params = new URLSearchParams();

  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.type) params.set("type", filters.type);
  if (filters.category.trim()) params.set("category", filters.category.trim());
  if (filters.location.trim()) params.set("location", filters.location.trim());
  if (filters.sort !== "recent") params.set("sort", filters.sort);
  params.set("page", String(filters.page));

  const response = await api.get<ApiResponse<OpportunitySearchResult[]>>(
    `/search/opportunities?${params.toString()}`,
  );

  return {
    data: response.data.data,
    meta: response.data.meta,
  };
}

export async function searchWorkers(
  query: string,
  skills: string,
  city: string,
  page = 1,
) {
  const params = new URLSearchParams();

  if (query.trim()) params.set("q", query.trim());
  if (skills.trim()) params.set("skills", skills.trim());
  if (city.trim()) params.set("city", city.trim());
  params.set("page", String(page));

  const response = await api.get<ApiResponse<WorkerSearchResult[]>>(
    `/search/workers?${params.toString()}`,
  );

  return {
    data: response.data.data,
    meta: response.data.meta,
  };
}
