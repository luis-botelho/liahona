import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronRight,
  ClipboardList,
  MapPin,
  Plus,
  Search,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { MyOpportunityActions } from "@/features/opportunities/components/my-opportunity-actions";
import { useMyOpportunitiesQuery } from "@/features/opportunities/hooks/use-my-opportunities-query";
import type { Opportunity } from "@/features/opportunities/types/opportunity";
import { useRecruiterProfileQuery } from "@/features/profiles/hooks/use-recruiter-profile";
import type { RecruiterProfile } from "@/features/profiles/types/recruiter-profile";

const MARK_TONES = ["sage", "peach", "blue", "lilac", "rose"];

function isProfileIncomplete(profile: RecruiterProfile | null | undefined) {
  if (!profile) return true;

  return !profile.whatsapp || !profile.city;
}

function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function toneFor(index: number): string {
  return MARK_TONES[index % MARK_TONES.length];
}

export function RecruiterDashboard() {
  const { user } = useAuth();
  const query = useMyOpportunitiesQuery();
  const profile = useRecruiterProfileQuery();

  const opportunities: Opportunity[] = query.data ?? [];
  const activeCount = opportunities.filter(
    (opportunity) => opportunity.status === "ACTIVE",
  ).length;
  const interestedCount = opportunities.reduce(
    (total, opportunity) => total + (opportunity._count?.applications ?? 0),
    0,
  );
  const showProfileCta = profile.isSuccess && isProfileIncomplete(profile.data);
  const missingFields = [
    !profile.data?.whatsapp && "WhatsApp",
    !profile.data?.city && "cidade",
  ].filter(Boolean);

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">ÁREA DA EMPRESA</span>
          <h1>Olá, {user?.name}</h1>
          <p>
            Acompanhe as oportunidades da sua empresa e conheça pessoas da
            região.
          </p>
        </div>
        <Link className="button button-dark" to="/opportunities/new">
          <Plus size={15} aria-hidden="true" /> Publicar oportunidade
        </Link>
      </div>

      <div className="employer-stats">
        <article>
          <span className="employer-stat-icon">
            <BriefcaseBusiness size={17} aria-hidden="true" />
          </span>
          <span className="employer-stat-number">
            {query.data ? activeCount : "—"}
          </span>
          <span>oportunidades ativas</span>
          <small>somente as suas</small>
        </article>
        <article>
          <span className="employer-stat-icon employer-stat-icon-gold">
            <UsersRound size={17} aria-hidden="true" />
          </span>
          <span className="employer-stat-number">
            {query.data ? interestedCount : "—"}
          </span>
          <span>interesses recebidos</span>
          <small>em suas oportunidades</small>
        </article>
        <article>
          <span className="employer-stat-icon employer-stat-icon-green">
            <ClipboardList size={17} aria-hidden="true" />
          </span>
          <span className="employer-stat-number">
            {query.data ? opportunities.length : "—"}
          </span>
          <span>oportunidades publicadas</span>
          <small>no seu painel</small>
        </article>
      </div>

      {showProfileCta && (
        <section className="employer-tip">
          <span className="side-stat-icon" aria-hidden="true">
            <Sparkles size={16} />
          </span>
          <div>
            <strong>Complete seu perfil para apresentar seu negócio.</strong>
            <p>
              Informe {missingFields.join(" e ")} da sua organização para receber
              interessados.
            </p>
          </div>
          <Link to="/profile">
            Completar meu perfil <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
      )}

      <section className="screen-section employer-opportunities" id="opportunities">
        <div className="section-title-row">
          <div>
            <span className="screen-eyebrow">ACOMPANHE DE PERTO</span>
            <h2>Suas oportunidades</h2>
          </div>
          <Link className="section-link" to="/opportunities/new">
            Publicar nova <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {query.isPending && (
          <div className="employer-opportunity-list" role="status">
            <article className="employer-opportunity-card">
              <span className="company-mark sage" aria-hidden="true" />
              <div className="employer-opportunity-main">
                <span className="application-status">
                  Carregando oportunidades...
                </span>
              </div>
            </article>
          </div>
        )}

        {query.isError && (
          <div className="empty-screen" role="alert">
            <Search size={21} aria-hidden="true" />
            <h3>Não foi possível carregar suas oportunidades.</h3>
            <p>Sua conexão oscilou ou o servidor demorou para responder.</p>
            <button
              type="button"
              className="button button-outline"
              onClick={() => query.refetch()}
            >
              Tentar novamente
            </button>
          </div>
        )}

        {query.isSuccess && opportunities.length === 0 && (
          <div className="empty-screen">
            <BriefcaseBusiness size={21} aria-hidden="true" />
            <h3>Você ainda não publicou nenhuma oportunidade.</h3>
            <p>
              Publique sua primeira oportunidade para receber interessados da
              comunidade.
            </p>
            <Link className="button button-dark" to="/opportunities/new">
              Publicar primeira oportunidade
            </Link>
          </div>
        )}

        {query.isSuccess && opportunities.length > 0 && (
          <div className="employer-opportunity-list">
            {opportunities.map((opportunity, index) => {
              const interested = opportunity._count?.applications ?? 0;

              return (
                <article
                  className="employer-opportunity-card"
                  key={opportunity.id}
                >
                  <span
                    className={`company-mark ${toneFor(index)}`}
                    aria-hidden="true"
                  >
                    {initials(opportunity.author.name)}
                  </span>
                  <div className="employer-opportunity-main">
                    <span className="application-status">
                      <i aria-hidden="true" />
                      {opportunity.status === "ACTIVE"
                        ? "Ativa · recebendo candidaturas"
                        : "Encerrada"}
                    </span>
                    <Link
                      to={`/opportunities/${opportunity.id}`}
                      className="mini-opportunity-title"
                    >
                      {opportunity.title}
                    </Link>
                    {opportunity.location && (
                      <span className="mini-location">
                        <MapPin size={13} aria-hidden="true" />
                        {opportunity.location}
                      </span>
                    )}
                    <span className="employer-list-meta">
                      <UsersRound size={13} aria-hidden="true" />
                      {interested}{" "}
                      {interested === 1 ? "interessado" : "interessados"}
                      <i aria-hidden="true" />
                      {opportunity.type === "JOB" ? "Emprego" : "Serviço"}
                    </span>
                    <MyOpportunityActions
                      opportunity={opportunity}
                      showApplications
                    />
                  </div>
                  {opportunity.status === "ACTIVE" && (
                    <Link
                      className="button button-outline"
                      to={`/opportunities/${opportunity.id}/applications`}
                    >
                      Ver interessados{" "}
                      <ChevronRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="employer-tip">
        <span className="side-stat-icon" aria-hidden="true">
          <Sparkles size={16} />
        </span>
        <div>
          <strong>Uma descrição clara aproxima as pessoas certas.</strong>
          <p>
            Conte sobre as atividades, a rotina e o que é importante para essa
            oportunidade.
          </p>
        </div>
        <Link to="/opportunities/new">
          Criar oportunidade <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
