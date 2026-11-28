import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearchParams } from "react-router-dom";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/query-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PublicOpportunityCard } from "@/features/opportunities/components/public-opportunity-card";
import { useAuth } from "@/features/auth/hooks/use-auth";

import {
  DEFAULT_FILTERS,
  filtersFromParams,
  filtersToParams,
} from "../lib/filters";
import type { SearchFilters } from "../types/search";
import { searchOpportunities, searchWorkers } from "../services/search.service";

function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Paginação" className="flex items-center justify-center gap-3 pt-6">
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Anterior
      </Button>
      <span className="font-label text-label-md font-semibold text-muted-foreground tabular-nums">
        Página {page} de {totalPages}
      </span>
      <Button
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Próxima
      </Button>
    </nav>
  );
}

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const filters = filtersFromParams(searchParams);

  // Remonta o formulário quando a URL muda, mantendo o draft sincronizado.
  return <SearchResults key={location.search} filters={filters} />;
}

function SearchResults({ filters }: { filters: SearchFilters }) {
  const [, setSearchParams] = useSearchParams();
  const [draft, setDraft] = useState(filters);
  const { user } = useAuth();
  const canSearchWorkers = user?.role === "RECRUITER";

  const opportunitiesQuery = useQuery({
    queryKey: ["search", "opportunities", filters],
    queryFn: () => searchOpportunities(filters),
  });

  const workersQuery = useQuery({
    queryKey: ["search", "workers", filters.q, filters.location, filters.page],
    queryFn: () =>
      searchWorkers(filters.q, "", filters.location, filters.page),
    enabled: canSearchWorkers,
  });

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearchParams(filtersToParams({ ...draft, page: 1 }));
  }

  function changePage(page: number) {
    setSearchParams(filtersToParams({ ...filters, page }));
  }

  function clearFilters() {
    setDraft(DEFAULT_FILTERS);
    setSearchParams(new URLSearchParams());
  }

  const hasFilters = Boolean(
    filters.q || filters.type || filters.category || filters.location,
  );

  return (
    <div className="page-shell">
      <div className="mx-auto max-w-5xl">
        <section className="max-w-2xl">
          <h1 className="text-headline-lg-mobile sm:text-headline-lg">
            Buscar no LIA
          </h1>
          <p className="mt-3 font-body text-body-md text-muted-foreground">
            Encontre oportunidades por palavra-chave, categoria, tipo ou
            localização. Você não precisa de conta para buscar.
          </p>
        </section>

        <Card className="mt-8">
          <CardContent>
            <form
              onSubmit={applyFilters}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
            >
              <div className="space-y-2 sm:col-span-2 lg:col-span-2">
                <Label htmlFor="q" className="flex items-center gap-2">
                  <HugeiconsIcon icon={Search01Icon} aria-hidden="true" className="size-4 text-[#97472E]" />
                  O que você procura?
                </Label>
                <Input
                  id="q"
                  value={draft.q}
                  placeholder="Ex.: jardinagem, motorista..."
                  onChange={(event) =>
                    setDraft({ ...draft, q: event.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Tipo</Label>
                <select
                  id="type"
                  value={draft.type}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      type: event.target.value as typeof draft.type,
                    })
                  }
                  className="h-12 w-full rounded-md border border-input bg-card px-3 font-body text-body-lg text-foreground outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                >
                  <option value="">Todos</option>
                  <option value="JOB">Emprego</option>
                  <option value="SERVICE">Serviço</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <Input
                  id="category"
                  value={draft.category}
                  placeholder="Ex.: Construção"
                  onChange={(event) =>
                    setDraft({ ...draft, category: event.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Localização</Label>
                <Input
                  id="location"
                  value={draft.location}
                  placeholder="Ex.: Centro"
                  onChange={(event) =>
                    setDraft({ ...draft, location: event.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sort">Ordenar por</Label>
                <select
                  id="sort"
                  value={draft.sort}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      sort: event.target.value as typeof draft.sort,
                    })
                  }
                  className="h-12 w-full rounded-md border border-input bg-card px-3 font-body text-body-lg text-foreground outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                >
                  <option value="recent">Mais recentes</option>
                  <option value="oldest">Mais antigas</option>
                  <option value="title">Título (A–Z)</option>
                </select>
              </div>

              <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-3">
                <Button type="submit" disabled={opportunitiesQuery.isFetching}>
                  Buscar
                </Button>
                {hasFilters && (
                  <Button type="button" variant="ghost" onClick={clearFilters}>
                    Limpar filtros
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        <section className="py-8">
          <h2 className="mb-1 font-headline">
            Oportunidades
            {opportunitiesQuery.data?.meta.total !== undefined && (
              <span className="ml-2 font-body text-body-md font-normal text-muted-foreground">
                ({opportunitiesQuery.data.meta.total})
              </span>
            )}
          </h2>
          <p className="mb-4 font-body text-body-md text-muted-foreground">
            Vagas e serviços encontrados com os filtros atuais.
          </p>

          {opportunitiesQuery.isPending && (
            <LoadingState>Buscando oportunidades...</LoadingState>
          )}

          {opportunitiesQuery.isError && (
            <ErrorState onRetry={() => opportunitiesQuery.refetch()}>
              Não foi possível concluir a busca.
            </ErrorState>
          )}

          {opportunitiesQuery.isSuccess &&
            opportunitiesQuery.data.data.length === 0 && (
              <EmptyState
                title="Nenhuma oportunidade encontrada"
                action={
                  <Button variant="outline" onClick={clearFilters}>
                    Limpar filtros
                  </Button>
                }
              >
                Tente outra palavra-chave, categoria ou localização.
              </EmptyState>
            )}

          {opportunitiesQuery.isSuccess &&
            opportunitiesQuery.data.data.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2">
                {opportunitiesQuery.data.data.map((opportunity) => (
                  <PublicOpportunityCard
                    key={opportunity.id}
                    opportunity={opportunity}
                  />
                ))}
              </div>
            )}

          <Pagination
            page={filters.page}
            totalPages={opportunitiesQuery.data?.meta.totalPages ?? 0}
            onChange={changePage}
          />
        </section>

        {canSearchWorkers && (
          <section className="pb-10">
            <h2 className="mb-4 text-xl font-semibold">
              Profissionais disponíveis
            </h2>

            {workersQuery.isPending && (
              <LoadingState>Buscando profissionais...</LoadingState>
            )}

            {workersQuery.isError && (
              <ErrorState onRetry={() => workersQuery.refetch()}>
                Não foi possível carregar os profissionais.
              </ErrorState>
            )}

            {workersQuery.data?.data.length === 0 && (
              <p className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
                Nenhum profissional visível para recrutadores com esses filtros.
              </p>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              {workersQuery.data?.data.map((worker) => (
                <Card key={worker.userId}>
                  <CardHeader>
                    <CardTitle className="text-lg">{worker.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {worker.professionalTitle ?? "Profissional LIA"}
                      {worker.city ? ` · ${worker.city}` : ""}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {worker.bio && (
                      <p className="line-clamp-3 text-sm text-muted-foreground">
                        {worker.bio}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {worker.skills.slice(0, 5).map((skill) => (
                        <Badge key={skill} tone="neutral">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
