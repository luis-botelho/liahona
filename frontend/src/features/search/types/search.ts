import type { Opportunity } from "@/features/opportunities/types/opportunity";

export type SearchSort = "recent" | "oldest" | "title";

export interface SearchFilters {
  q: string;
  type: "" | "JOB" | "SERVICE";
  category: string;
  location: string;
  sort: SearchSort;
  page: number;
}

export interface SearchMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface Paginated<T> {
  data: T[];
  meta: SearchMeta;
}

export interface WorkerSearchResult {
  userId: string;
  name: string;
  professionalTitle: string | null;
  city: string | null;
  neighborhood: string | null;
  bio: string | null;
  skills: string[];
  availability: string | null;
}

export type OpportunitySearchResult = Opportunity & { _count?: { applications: number } };
