import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ChevronRight,
  MapPin,
  Search,
} from "lucide-react";
import { Link, useLocation, useSearchParams } from "react-router-dom";

import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  opportunityMark,
  opportunityTone,
} from "@/features/opportunities/lib/visual-marks";

import {
  DEFAULT_FILTERS,
  filtersFromParams,
  filtersToParams,
  searchHref,
} from "../lib/filters";
import { searchOpportunities, searchWorkers } from "../services/search.service";
import type {
  OpportunitySearchResult,
  SearchFilters,
  WorkerSearchResult,
} from "../types/search";

function OpportunityResult({ opportunity }: { opportunity: OpportunitySearchResult }) {
  const detailHref = `/opportunities/${opportunity.id}`;

  return (
    <article className="mini-opportunity">
      <span
        aria-hidden="true"
        className={`company-mark ${opportunityTone(opportunity)}`}
      >
        {opportunityMark(opportunity)}
      </span>
      <div className="mini-opportunity-copy">
        <div className="mini-card-meta">
          <span>{opportunity.type === "JOB" ? "Emprego" : "Serviço"}</span>
          {opportunity.category && <span>· {opportunity.category}</span>}
        </div>
        <Link className="mini-opportunity-title" to={detailHref}>
          {opportunity.title}
        </Link>
        <span className="mini-company">
          {opportunity.author.name}
          {opportunity.source === "EXTERNAL"
            ? ` · ${opportunity.sourceName ?? "Fonte externa"}`
            : ""}
        </span>
        {opportunity.location && (
          <span className="mini-location">
            <MapPin size={13} aria-hidden="true" />
            {opportunity.location}
          </span>
        )}
      </div>
      <Link
        className="mini-arrow"
        to={detailHref}
        aria-label={`Ver ${opportunity.title}`}
      >
        <ChevronRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}

function WorkerResult({ worker }: { worker: WorkerSearchResult }) {
  const reviewsHref = `/users/${worker.userId}/reviews`;
  const workerName = worker.name || "Profissional LIA";
  const initials = workerName
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <article className="mini-opportunity">
      <span aria-hidden="true" className="company-mark sage">
        {initials}
      </span>
      <div className="mini-opportunity-copy">
        <div className="mini-card-meta">
          <span>{worker.professionalTitle ?? "Profissional LIA"}</span>
          {worker.availability && <span>· {worker.availability}</span>}
        </div>
        <Link className="mini-opportunity-title" to={reviewsHref}>
          {workerName}
        </Link>
        {(worker.city || worker.neighborhood) && (
          <span className="mini-location">
            <MapPin size={13} aria-hidden="true" />
            {[worker.city, worker.neighborhood].filter(Boolean).join(" · ")}
          </span>
        )}
        {worker.bio && <span className="mini-company">{worker.bio}</span>}
        {worker.skills.length > 0 && (
          <div className="tag-list">
            {worker.skills.slice(0, 5).map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
      <Link
        className="mini-arrow"
        to={reviewsHref}
        aria-label={`Ver avaliações de ${workerName}`}
      >
        <ChevronRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}

function Pagination({
  filters,
  totalPages,
}: {
  filters: SearchFilters;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  const { page } = filters;
  const linkClass = "button button-outline button-small";

  return (
    <nav
      aria-label="Paginação"
      className="results-heading"
    >
      {page > 1 ? (
        <Link className={linkClass} to={searchHref({ ...filters, page: page - 1 })}>
          Anterior
        </Link>
      ) : (
        <span className={`${linkClass} is-disabled`} aria-disabled="true">
          Anterior
        </span>
      )}
      <span className="location-chip">Página {page} de {totalPages}</span>
      {page < totalPages ? (
        <Link className={linkClass} to={searchHref({ ...filters, page: page + 1 })}>
          Próxima
        </Link>
      ) : (
        <span className={`${linkClass} is-disabled`} aria-disabled="true">
          Próxima
        </span>
      )}
    </nav>
  );
}

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const filters = filtersFromParams(searchParams);

  usePageMeta({
    title: filters.q ? `Busca por ${filters.q}` : "Buscar oportunidades",
    description:
      "Encontre oportunidades, habilidades e profissionais na sua região.",
    path: searchHref(filters),
  });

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

  function clearFilters() {
    setDraft(DEFAULT_FILTERS);
    setSearchParams(new URLSearchParams());
  }

  const hasFilters = Boolean(
    filters.q || filters.type || filters.category || filters.location,
  );
  const total = opportunitiesQuery.data?.meta.total;

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">PESQUISA DA REGIÃO</span>
          <h1>Encontre o seu próximo caminho</h1>
          <p>
            Busque por oportunidade, habilidade ou lugar. Explore sem precisar
            criar uma conta.
          </p>
        </div>
        <Link className="button button-outline" to="/">
          Voltar ao mural
        </Link>
      </div>

      <form className="advanced-search-box" onSubmit={applyFilters}>
        <label className="field search-field" htmlFor="q">
          <span>O que você procura?</span>
          <span className="search-control">
            <Search size={17} aria-hidden="true" />
            <input
              id="q"
              type="search"
              value={draft.q}
              placeholder="Ex.: atendimento, cozinha, eletricista"
              onChange={(event) =>
                setDraft({ ...draft, q: event.target.value })
              }
            />
          </span>
        </label>

        <label className="field" htmlFor="type">
          <span>Tipo de oportunidade</span>
          <select
            id="type"
            value={draft.type}
            onChange={(event) =>
              setDraft({
                ...draft,
                type: event.target.value as typeof draft.type,
              })
            }
          >
            <option value="">Todas</option>
            <option value="JOB">Emprego</option>
            <option value="SERVICE">Serviço</option>
          </select>
        </label>

        <label className="field" htmlFor="category">
          <span>Categoria</span>
          <input
            id="category"
            value={draft.category}
            placeholder="Ex.: Alimentação"
            onChange={(event) =>
              setDraft({ ...draft, category: event.target.value })
            }
          />
        </label>

        <label className="field" htmlFor="location">
          <span>Localização</span>
          <input
            id="location"
            value={draft.location}
            placeholder="Ex.: Centro"
            onChange={(event) =>
              setDraft({ ...draft, location: event.target.value })
            }
          />
        </label>

        <label className="field" htmlFor="sort">
          <span>Ordenar por</span>
          <select
            id="sort"
            value={draft.sort}
            onChange={(event) =>
              setDraft({
                ...draft,
                sort: event.target.value as typeof draft.sort,
              })
            }
          >
            <option value="recent">Mais recentes</option>
            <option value="oldest">Mais antigas</option>
            <option value="title">Título (A–Z)</option>
          </select>
        </label>

        <button
          className="button button-dark search-action"
          type="submit"
          disabled={opportunitiesQuery.isFetching}
        >
          <Search size={16} aria-hidden="true" />
          Buscar oportunidades
        </button>
        {hasFilters && (
          <button
            className="button button-outline button-small"
            type="button"
            onClick={clearFilters}
          >
            Limpar filtros
          </button>
        )}
      </form>

      <section>
        <div className="search-results-header">
          <div>
            <span className="screen-eyebrow">OPORTUNIDADES NA REGIÃO</span>
            <h2>
              {total !== undefined
                ? `${total} ${total === 1 ? "possibilidade" : "possibilidades"} para explorar`
                : "Oportunidades na região"}
            </h2>
          </div>
          <span className="location-chip">
            <MapPin size={14} aria-hidden="true" />
            {filters.location?.trim() || "Em toda a região"}
          </span>
        </div>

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
            <div className="empty-screen" role="status">
              <Search size={21} aria-hidden="true" />
              <h3>Nenhum resultado com esses filtros</h3>
              <p>Experimente outras palavras ou limpe a busca.</p>
              <button type="button" onClick={clearFilters}>
                Limpar busca
              </button>
            </div>
          )}

        {opportunitiesQuery.isSuccess &&
          opportunitiesQuery.data.data.length > 0 && (
            <div className="recommendation-list search-result-list">
              {opportunitiesQuery.data.data.map((opportunity) => (
                <OpportunityResult key={opportunity.id} opportunity={opportunity} />
              ))}
            </div>
          )}

        <Pagination
          filters={filters}
          totalPages={opportunitiesQuery.data?.meta.totalPages ?? 0}
        />
      </section>

      {canSearchWorkers && (
        <section>
          <div className="search-results-header">
            <div>
              <span className="screen-eyebrow">REDE DA COMUNIDADE</span>
              <h2>Profissionais disponíveis</h2>
            </div>
          </div>

          {workersQuery.isPending && (
            <LoadingState>Buscando profissionais...</LoadingState>
          )}

          {workersQuery.isError && (
            <ErrorState onRetry={() => workersQuery.refetch()}>
              Não foi possível carregar os profissionais.
            </ErrorState>
          )}

          {workersQuery.data?.data.length === 0 && (
            <div className="empty-screen" role="status">
              <Search size={21} aria-hidden="true" />
              <h3>Nenhum profissional encontrado</h3>
              <p>
                Nenhum profissional visível para recrutadores com esses filtros.
              </p>
              <button type="button" onClick={clearFilters}>
                Limpar busca
              </button>
            </div>
          )}

          {workersQuery.data && workersQuery.data.data.length > 0 && (
            <div className="recommendation-list search-result-list">
              {workersQuery.data.data.map((worker) => (
                <WorkerResult key={worker.userId} worker={worker} />
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}
