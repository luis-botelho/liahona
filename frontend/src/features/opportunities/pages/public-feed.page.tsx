import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Location01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState, ErrorState } from "@/components/ui/query-state";
import { searchHref } from "@/features/search/lib/filters";
import { PublicOpportunityCard } from "../components/public-opportunity-card";
import { useOpportunitiesQuery } from "../hooks/use-opportunities-query";

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-lg border border-border/70 bg-card p-6">
      <div className="h-6 w-2/3 rounded-md bg-muted" />
      <div className="mt-3 h-4 w-1/2 rounded-md bg-muted" />
      <div className="mt-6 h-16 rounded-md bg-muted" />
      <div className="mt-6 h-11 w-full rounded-md bg-muted" />
    </div>
  );
}

export function PublicFeedPage() {
  const query = useOpportunitiesQuery();
  const navigate = useNavigate();
  const [term, setTerm] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(searchHref({ q: term.trim() }));
  }

  return (
    <div className="page-shell">
      <section
        aria-labelledby="feed-hero-title"
        className="overflow-hidden rounded-lg border border-border/70 bg-card p-5 sm:p-8"
      >
        <Badge tone="neutral" className="w-fit">
          <HugeiconsIcon icon={Location01Icon} aria-hidden="true" className="size-4 text-[#97472E]" />
          Parque Mambucaba • Angra dos Reis
        </Badge>

        <h1 id="feed-hero-title" className="max-w-3xl text-display-lg-mobile sm:text-display-lg">
          Oportunidades vivas na sua comunidade.
        </h1>
        <p className="mt-3 max-w-2xl font-body text-body-lg text-muted-foreground">
          Conectando moradores, comércios e serviços locais em Parque Mambucaba —
          explore livremente, sem precisar criar conta.
        </p>

        <form
          onSubmit={handleSearch}
          role="search"
          className="mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <HugeiconsIcon
              icon={Search01Icon}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-[#70787C]"
            />
            <Input
              type="search"
              aria-label="Buscar oportunidades"
              placeholder="Cargo, serviço ou bairro (ex: padaria, eletricista, estoque)"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              className="pl-11"
            />
          </div>
          <Button type="submit" className="min-h-12">
            Buscar oportunidades
          </Button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-label text-label-md font-semibold text-muted-foreground">
            Filtros rápidos:
          </span>
          <Link to="/search" className="rounded-full">
            <Badge tone="primary">Todas</Badge>
          </Link>
          <Link to={searchHref({ type: "JOB" })} className="rounded-full">
            <Badge tone="neutral">Empregos</Badge>
          </Link>
          <Link to={searchHref({ type: "SERVICE" })} className="rounded-full">
            <Badge tone="success">Serviços</Badge>
          </Link>
          <Link
            to={searchHref({ location: "Parque Mambucaba" })}
            className="rounded-full"
          >
            <Badge tone="primary">Parque Mambucaba</Badge>
          </Link>
          <Link
            to="/search"
            className="ml-1 font-label text-label-md font-semibold text-primary underline-offset-4 hover:underline"
          >
            Busca avançada →
          </Link>
        </div>
      </section>

      <section aria-labelledby="mural-title" className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="mural-title" className="font-headline">
              Mural da comunidade
            </h2>
            <p className="font-body text-body-md text-muted-foreground">
              {query.data?.length
                ? `${query.data.length} ${query.data.length === 1 ? "oportunidade" : "oportunidades"} por perto`
                : "Oportunidades publicadas pela comunidade"}
            </p>
          </div>
          <Link
            to="/search"
            className="font-label font-semibold text-primary underline-offset-4 hover:underline"
          >
            Ver todas →
          </Link>
        </div>

        {query.isPending && (
          <div role="status" className="grid gap-4 md:grid-cols-2">
            <span className="sr-only">Carregando oportunidades...</span>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {query.isError && (
          <ErrorState onRetry={() => query.refetch()}>
            Não foi possível carregar as oportunidades.
          </ErrorState>
        )}

        {query.isSuccess && query.data.length === 0 && (
          <EmptyState
            title="Nenhuma oportunidade encontrada"
            action={<Button render={<Link to="/search" />} variant="outline">Ver busca avançada</Button>}
          >
            Tente buscar por outro termo ou limpe os filtros para ver todas as vagas
            de Parque Mambucaba.
          </EmptyState>
        )}

        {query.isSuccess && query.data.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {query.data.map((opportunity) => (
              <PublicOpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
              />
            ))}
          </div>
        )}
      </section>

      <section
        id="como-funciona"
        aria-labelledby="como-funciona-title"
        className="mt-12 flex flex-col gap-5 rounded-lg border border-[#97472E]/20 bg-[#FE997A]/10 p-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 id="como-funciona-title" className="font-headline">
            Deixe a oportunidade encontrar você
          </h2>
          <p className="mt-2 max-w-2xl font-body text-body-md text-muted-foreground">
            Explore livremente. Crie sua conta quando quiser acompanhar
            candidaturas, montar seu perfil e receber avisos de vagas compatíveis.
          </p>
        </div>
        <Button render={<Link to="/register" />} variant="secondary" size="lg">
          Criar minha conta grátis
        </Button>
      </section>
    </div>
  );
}
