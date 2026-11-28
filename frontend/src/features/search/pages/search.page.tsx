import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearchParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <div className="flex items-center justify-center gap-3 pt-6">
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Anterior
      </Button>
      <span className="text-sm text-muted-foreground">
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
    </div>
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
    <div className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <section className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Buscar no LIA
          </h1>
          <p className="mt-3 text-muted-foreground">
            Encontre oportunidades por palavra-chave, categoria, tipo ou
            localização.
          </p>
        </section>

        <Card className="mt-8">
          <CardContent className="pt-6">
            <form
              onSubmit={applyFilters}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
            >
              <div className="space-y-2 sm:col-span-2 lg:col-span-2">
                <Label htmlFor="q">O que você procura?</Label>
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
                  className="flex h-10 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm"
                >
                  <option value="">Todos</option>
                  <option value="JOB">Trabalho</option>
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
                  className="flex h-10 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm"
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
          <h2 className="mb-4 text-xl font-semibold">
            Oportunidades
            {opportunitiesQuery.data?.meta.total !== undefined && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({opportunitiesQuery.data.meta.total})
              </span>
            )}
          </h2>

          {opportunitiesQuery.isPending && (
            <p className="text-sm text-muted-foreground">Buscando...</p>
          )}

          {opportunitiesQuery.isError && (
            <div className="rounded-2xl border border-destructive/30 p-8 text-center">
              <p className="text-destructive">
                Não foi possível concluir a busca.
              </p>
              <Button
                className="mt-4"
                variant="outline"
                onClick={() => opportunitiesQuery.refetch()}
              >
                Tentar novamente
              </Button>
            </div>
          )}

          {opportunitiesQuery.isSuccess &&
            opportunitiesQuery.data.data.length === 0 && (
              <p className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
                Nenhuma oportunidade encontrada para esses filtros.
              </p>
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
              <p className="text-sm text-muted-foreground">Buscando...</p>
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
                        <span
                          key={skill}
                          className="rounded-full bg-secondary px-2.5 py-0.5 text-xs"
                        >
                          {skill}
                        </span>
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
