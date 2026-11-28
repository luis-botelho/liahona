import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Compass,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/query-state";
import { useMobileViewport } from "@/hooks/use-mobile";
import { searchHref } from "@/features/search/lib/filters";

import { OpportunityPreviewSheet } from "../components/opportunity-preview-sheet";
import { PublicOpportunityCard } from "../components/public-opportunity-card";
import { useOpportunitiesQuery } from "../hooks/use-opportunities-query";

const PAGE_SIZE = 5;
const NO_OPPORTUNITIES: never[] = [];

export function PublicFeedPage() {
  const query = useOpportunitiesQuery();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const isMobile = useMobileViewport();
  const activePreviewId = isMobile ? previewId : null;

  const opportunities = query.data ?? NO_OPPORTUNITIES;
  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          opportunities
            .map((opportunity) => opportunity.category?.trim())
            .filter((category): category is string => Boolean(category)),
        ),
      ).slice(0, 8),
    [opportunities],
  );
  const region =
    opportunities.find((opportunity) => opportunity.location)?.location ??
    "Toda a região";
  const profileHref = user ? "/profile" : "/register";
  const profileLabel = user ? "Montar meu perfil" : "Criar minha conta grátis";

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(searchHref({ q: term.trim() }));
  }

  return (
    <>
      <section className="hero" aria-labelledby="feed-hero-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            OPORTUNIDADES QUE MOVEM A GENTE
          </div>
          <h1 id="feed-hero-title">
            Seu próximo passo
            <br />
            começa <em>por perto.</em>
          </h1>
          <p>
            Trabalho, serviços e novas possibilidades para você crescer sem
            precisar ir longe.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" to="#oportunidades">
              Encontrar oportunidades <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <span className="hero-note">
              <UsersRound size={16} aria-hidden="true" />
              Feito para a nossa comunidade
            </span>
          </div>
        </div>

        <div
          className="hero-art"
          role="img"
          aria-label="Ilustração abstrata de caminhos e oportunidades"
        >
          <div className="art-sun" />
          <div className="art-ring art-ring-one" />
          <div className="art-ring art-ring-two" />
          <div className="art-path">
            <span />
            <span />
            <span />
          </div>
          <div className="art-card art-card-top">
            <span className="art-card-icon">
              <Sparkles size={15} aria-hidden="true" />
            </span>
            <span>
              <b>Um novo começo</b>
              <small>pode estar logo ali</small>
            </span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </div>
          <div className="art-card art-card-bottom">
            <span className="pulse-dot" aria-hidden="true" />
            <span>
              <b>Oportunidades locais</b>
              <small>no seu ritmo, no seu bairro</small>
            </span>
          </div>
          <span className="art-caption">CONEXÕES NA SUA REGIÃO</span>
        </div>
      </section>

      <section className="trust-strip" aria-label="Sobre a plataforma">
        <div className="trust-item">
          <span className="trust-icon">
            <MapPin size={17} aria-hidden="true" />
          </span>
          <span>
            <strong>Daqui, para quem é daqui</strong>
            <small>Conexões mais perto de você</small>
          </span>
        </div>
        <div className="trust-divider" aria-hidden="true" />
        <div className="trust-item">
          <span className="trust-icon trust-icon-green">
            <Check size={17} aria-hidden="true" />
          </span>
          <span>
            <strong>Direto ao que importa</strong>
            <small>Oportunidades claras, sem enrolação</small>
          </span>
        </div>
        <div className="trust-divider" aria-hidden="true" />
        <div className="trust-item">
          <span className="trust-icon trust-icon-terra">
            <Compass size={17} aria-hidden="true" />
          </span>
          <span>
            <strong>Um caminho de cada vez</strong>
            <small>Seu próximo passo começa aqui</small>
          </span>
        </div>
      </section>

      <section
        className="opportunity-section"
        id="oportunidades"
        aria-labelledby="mural-title"
      >
        <div className="section-heading">
          <div>
            <div className="eyebrow section-eyebrow">MURAL DA COMUNIDADE</div>
            <h2 id="mural-title">
              Oportunidades <em>por perto</em>
            </h2>
            <p>Encontre o que combina com você e com a vida que acontece aqui.</p>
          </div>
          <Link
            className="location-select"
            to={
              region === "Toda a região" ? "/search" : searchHref({ location: region })
            }
          >
            <MapPin size={16} aria-hidden="true" />
            <span>
              <small>Sua região</small>
              <b>{region}</b>
            </span>
            <ChevronDown size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="explore-layout">
          <div className="listing-column">
            <form className="search-panel" role="search" onSubmit={handleSearch}>
              <label className="search-input-wrap">
                <Search size={19} aria-hidden="true" />
                <span className="sr-only">Buscar oportunidades</span>
                <input
                  type="search"
                  aria-label="Buscar oportunidades"
                  placeholder="Cargo, habilidade ou palavra-chave"
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                />
              </label>
              <div className="search-divider" aria-hidden="true" />
              <Link
                className="search-location"
                to="/search"
                aria-label="Buscar em toda a região"
              >
                <MapPin size={16} aria-hidden="true" />
                <span>Em toda a região</span>
                <ChevronDown size={14} aria-hidden="true" />
              </Link>
              <button
                className="search-submit"
                type="submit"
                aria-label="Buscar oportunidades"
              >
                <Search size={18} aria-hidden="true" />
              </button>
            </form>

            <div className="filter-row">
              <nav className="type-tabs" aria-label="Tipo de oportunidade">
                <Link
                  className="type-tab type-tab-active"
                  to="/"
                  aria-current="page"
                >
                  Todas
                  <span className="tab-count">{opportunities.length}</span>
                </Link>
                <Link className="type-tab" to={searchHref({ type: "JOB" })}>
                  Emprego
                </Link>
                <Link className="type-tab" to={searchHref({ type: "SERVICE" })}>
                  Serviço
                </Link>
              </nav>
              <Link className="filter-button" to="/search">
                <SlidersHorizontal size={15} aria-hidden="true" />
                Filtros avançados
              </Link>
            </div>

            {categories.length > 0 && (
              <div className="category-row" aria-label="Categorias">
                <Link className="category-chip category-chip-active" to="/">
                  Todas
                </Link>
                {categories.map((category) => (
                  <Link
                    className="category-chip"
                    key={category}
                    to={searchHref({ category })}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            )}

            <div className="results-heading">
              <span>
                <strong>
                  {opportunities.length}{" "}
                  {opportunities.length === 1 ? "oportunidade" : "oportunidades"}
                </strong>{" "}
                <span>para descobrir</span>
              </span>
              <Link className="sort-button" to="/search">
                Mais recentes <ChevronDown size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="opportunity-list" aria-live="polite">
              {query.isPending && (
                <LoadingState>Carregando oportunidades...</LoadingState>
              )}

              {query.isError && (
                <ErrorState
                  className="empty-state"
                  onRetry={() => query.refetch()}
                >
                  Não foi possível carregar as oportunidades.
                </ErrorState>
              )}

              {query.isSuccess && opportunities.length === 0 && (
                <EmptyState
                  className="empty-state"
                  title="Nenhuma oportunidade encontrada"
                  action={
                    <Link className="text-action" to="/search">
                      Ver busca avançada <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  }
                >
                  Tente buscar por outro termo ou limpe os filtros para ver todas
                  as vagas publicadas pela comunidade.
                </EmptyState>
              )}

              {query.isSuccess &&
                opportunities
                  .slice(0, visibleCount)
                  .map((opportunity) => (
                    <PublicOpportunityCard
                      key={opportunity.id}
                      opportunity={opportunity}
                      onPreview={isMobile ? setPreviewId : undefined}
                    />
                  ))}
            </div>

            {query.isSuccess && opportunities.length > visibleCount && (
              <button
                className="load-more"
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                Ver mais oportunidades{" "}
                <ArrowDownRight size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          <aside className="sidebar">
            <div className="profile-card" id="como-funciona">
              <div className="profile-card-top">
                <span className="profile-icon">
                  <Compass size={18} aria-hidden="true" />
                </span>
                <span className="profile-kicker">SEU CAMINHO, SEU TEMPO</span>
              </div>
              <h3>
                Uma oportunidade
                <br />
                pode mudar tudo.
              </h3>
              <p>
                Crie seu perfil profissional e deixe as oportunidades certas
                encontrarem você.
              </p>
              <Link className="button button-dark profile-cta" to={profileHref}>
                {profileLabel} <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <div className="profile-decoration" aria-hidden="true">
                <span>lia.</span>
                <div className="decor-line" />
                <div className="decor-star">✳</div>
              </div>
            </div>

            <div className="tip-card">
              <div className="tip-top">
                <span className="tip-icon">
                  <Sparkles size={16} aria-hidden="true" />
                </span>
                <span>DICA DA LIA</span>
              </div>
              <p>
                Um perfil com suas habilidades ajuda contratantes a encontrar
                você.
              </p>
              <Link to={profileHref}>
                Completar meu perfil <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="community-note">
              <span className="community-mark">
                <BriefcaseBusiness size={16} aria-hidden="true" />
              </span>
              <div>
                <strong>Você contrata na região?</strong>
                <p>Encontre pessoas talentosas da nossa comunidade.</p>
                <Link className="text-action" to="/recruiter">
                  Conheça o LIA para empresas{" "}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {activePreviewId && (
        <OpportunityPreviewSheet
          opportunityId={activePreviewId}
          onClose={() => setPreviewId(null)}
        />
      )}
    </>
  );
}
