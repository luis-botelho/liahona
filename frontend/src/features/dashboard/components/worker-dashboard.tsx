import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronRight,
  Compass,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { useMyApplicationsQuery } from "@/features/applications/hooks/use-applications";
import { MyOpportunityActions } from "@/features/opportunities/components/my-opportunity-actions";
import { useMyOpportunitiesQuery } from "@/features/opportunities/hooks/use-my-opportunities-query";
import { useRecommendedOpportunitiesQuery } from "@/features/opportunities/hooks/use-recommended-opportunities-query";
import type {
  Opportunity,
  RecommendedOpportunity,
} from "@/features/opportunities/types/opportunity";
import { useWorkerProfileQuery } from "@/features/profiles/hooks/use-worker-profile";
import { useDownloadResumeMutation } from "@/features/profiles/hooks/use-download-resume";

const MARK_TONES = ["sage", "peach", "blue", "lilac", "rose"];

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

function OpportunityMiniCard({
  item,
  index,
}: {
  item: RecommendedOpportunity;
  index: number;
}) {
  const { opportunity } = item;
  const matchLabel = item.matchReasons[0] ??
    (item.matchScore > 0 ? `${item.matchScore}% compatível` : null);

  return (
    <article className="mini-opportunity">
      <span className={`company-mark ${toneFor(index)}`} aria-hidden="true">
        {initials(opportunity.author.name)}
      </span>
      <div className="mini-opportunity-copy">
        <div className="mini-card-meta">
          <span>{opportunity.type === "JOB" ? "Emprego" : "Serviço"}</span>
          {matchLabel && (
            <span className="match-label">
              <Sparkles size={11} aria-hidden="true" /> {matchLabel}
            </span>
          )}
        </div>
        <Link
          to={`/opportunities/${opportunity.id}`}
          className="mini-opportunity-title"
        >
          {opportunity.title}
        </Link>
        <span className="mini-company">{opportunity.author.name}</span>
        {opportunity.location && (
          <span className="mini-location">
            <MapPin size={13} aria-hidden="true" />
            {opportunity.location}
          </span>
        )}
      </div>
      <Link
        to={`/opportunities/${opportunity.id}`}
        className="mini-arrow"
        aria-label={`Ver ${opportunity.title}`}
      >
        <ChevronRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}

function MyServiceCard({
  opportunity,
  index,
}: {
  opportunity: Opportunity;
  index: number;
}) {
  return (
    <article className="mini-opportunity">
      <span className={`company-mark ${toneFor(index)}`} aria-hidden="true">
        {initials(opportunity.author.name)}
      </span>
      <div className="mini-opportunity-copy">
        <div className="mini-card-meta">
          <span>{opportunity.type === "SERVICE" ? "Serviço" : "Vaga"}</span>
          <span className="application-status">
            <i aria-hidden="true" />
            {opportunity.status === "ACTIVE" ? "Ativa" : "Encerrada"}
          </span>
        </div>
        <Link
          to={`/opportunities/${opportunity.id}`}
          className="mini-opportunity-title"
        >
          {opportunity.title}
        </Link>
        <span className="mini-company">{opportunity.author.name}</span>
        {opportunity.location && (
          <span className="mini-location">
            <MapPin size={13} aria-hidden="true" />
            {opportunity.location}
          </span>
        )}
        <MyOpportunityActions opportunity={opportunity} />
      </div>
      <Link
        to={`/opportunities/${opportunity.id}`}
        className="mini-arrow"
        aria-label={`Ver ${opportunity.title}`}
      >
        <ChevronRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}

export function WorkerDashboard() {
  const { user } = useAuth();
  const recommended = useRecommendedOpportunitiesQuery();
  const profile = useWorkerProfileQuery();
  const downloadResume = useDownloadResumeMutation();
  const myServices = useMyOpportunitiesQuery();
  const applications = useMyApplicationsQuery();

  const completion = profile.data?.completion.completionPercentage ?? 0;
  const isIncomplete =
    profile.isSuccess && !profile.data.completion.isComplete;
  const applicationCount = applications.data?.length;
  const userInitials = initials(user?.name ?? "LIA");

  async function handleDownloadResume() {
    try {
      await downloadResume.mutateAsync(undefined);
      toast.success("Seu currículo em PDF está sendo baixado.");
    } catch {
      toast.error("Não foi possível gerar o currículo. Tente novamente.");
    }
  }

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">UM NOVO DIA, NOVAS POSSIBILIDADES</span>
          <h1>Olá, {user?.name}</h1>
          <p>Um novo dia pode trazer um novo caminho. Veja o que encontramos para você.</p>
        </div>
        <Link className="button button-dark" to="/opportunities/new">
          Publicar serviço <Plus size={14} aria-hidden="true" />
        </Link>
        <Link className="button button-outline" to="/">
          Ver mural geral <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="worker-dashboard-grid">
        <div className="worker-main-column">
          <section className="dashboard-callout">
            <div className="callout-copy">
              <span className="callout-kicker">
                <Sparkles size={13} aria-hidden="true" /> PARA VOCÊ AVANÇAR
              </span>
              <h2>
                {isIncomplete ? (
                  <>
                    Seu próximo passo
                    <br />
                    começa com o que você sabe.
                  </>
                ) : profile.isSuccess ? (
                  <>
                    Seu perfil está pronto
                    <br />
                    para novas conexões.
                  </>
                ) : (
                  <>
                    Descubra oportunidades
                    <br />
                    feitas para você.
                  </>
                )}
              </h2>
              <p>
                {profile.isError
                  ? "Não foi possível carregar as informações do seu perfil."
                  : isIncomplete
                    ? "Complete seu perfil para mostrar suas habilidades a quem está contratando na região."
                    : profile.isPending
                      ? "Carregando as informações do seu perfil..."
                      : "Veja seu perfil e mantenha suas informações em dia para receber oportunidades cada vez melhores."}
              </p>
              {profile.isError ? (
                <button
                  type="button"
                  className="button button-dark"
                  onClick={() => profile.refetch()}
                >
                  Tentar novamente <ArrowRight size={15} aria-hidden="true" />
                </button>
              ) : (
                <Link className="button button-dark" to="/profile">
                  {isIncomplete ? "Completar meu perfil" : "Ver meu perfil"}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </div>
            <div
              className="profile-progress"
              role="progressbar"
              aria-label="Progresso do perfil"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completion}
            >
              <div
                className="progress-ring"
                style={{
                  background: `radial-gradient(closest-side, #164c53 83%, transparent 85%), conic-gradient(#e0b18f ${completion}%, #ffffff30 0)`,
                }}
              >
                <span>
                  {completion}
                  <small>%</small>
                </span>
              </div>
              <span>perfil completo</span>
              <div className="progress-lines" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((line) => (
                  <i
                    key={line}
                    style={{
                      background:
                        line <= Math.ceil(completion / 20)
                          ? "#dbaf8d"
                          : "#ffffff44",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="callout-spark callout-spark-one" aria-hidden="true">
              ✳
            </div>
            <div className="callout-spark callout-spark-two" aria-hidden="true">
              ✦
            </div>
          </section>

          {myServices.isSuccess && myServices.data.length > 0 && (
            <section className="screen-section">
              <div className="section-title-row">
                <div>
                  <span className="screen-eyebrow">SUAS PUBLICAÇÕES</span>
                  <h2>Meus serviços</h2>
                </div>
              </div>
              <div className="recommendation-list">
                {myServices.data.map((opportunity, index) => (
                  <MyServiceCard
                    key={opportunity.id}
                    opportunity={opportunity}
                    index={index}
                  />
                ))}
              </div>
            </section>
          )}

          <section className="screen-section">
            <div className="section-title-row">
              <div>
                <span className="screen-eyebrow">SELECIONADAS PARA VOCÊ</span>
                <h2>Oportunidades que combinam</h2>
              </div>
              <Link className="section-link" to="/search">
                Ver todas <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {recommended.isPending && (
              <div className="empty-screen" role="status">
                <Search size={21} aria-hidden="true" />
                <h3>Carregando oportunidades...</h3>
                <p>Estamos buscando as melhores combinações para você.</p>
              </div>
            )}

            {recommended.isError && (
              <div className="empty-screen" role="alert">
                <Search size={21} aria-hidden="true" />
                <h3>Não foi possível carregar as oportunidades.</h3>
                <p>Sua conexão oscilou ou o servidor demorou para responder.</p>
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => recommended.refetch()}
                >
                  Tentar novamente
                </button>
              </div>
            )}

            {recommended.isSuccess && recommended.data.length === 0 && (
              <div className="empty-screen">
                <Search size={21} aria-hidden="true" />
                <h3>Ainda não encontramos oportunidades por aqui.</h3>
                <p>
                  Complete seu perfil para receber recomendações melhores ou
                  volte mais tarde — novas oportunidades aparecem todos os dias.
                </p>
                <Link className="button button-outline" to="/profile">
                  Completar meu perfil
                </Link>
              </div>
            )}

            {recommended.isSuccess && recommended.data.length > 0 && (
              <div className="recommendation-list">
                {recommended.data.map((item, index) => (
                  <OpportunityMiniCard
                    key={item.opportunity.id}
                    item={item}
                    index={index}
                  />
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="worker-side-column">
          <section className="side-stat-card">
            <div className="side-card-title">
              <span className="side-stat-icon">
                <BriefcaseBusiness size={16} aria-hidden="true" />
              </span>
              <span>Seu movimento</span>
            </div>
            <div className="stat-number">{applicationCount ?? "—"}</div>
            <p>candidaturas enviadas</p>
            <Link to="/applications">
              Acompanhar candidaturas <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </section>

          <section className="side-quote-card">
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <p>As oportunidades crescem quando a gente mostra o que sabe fazer.</p>
            <span className="quote-credit">UM LEMBRETE DA LIA</span>
            <div className="quote-stamp" aria-hidden="true">
              <Compass size={18} />
            </div>
          </section>

          <section className="side-profile-card">
            <span className="side-profile-avatar" aria-hidden="true">
              {userInitials}
            </span>
            <div>
              <strong>{user?.name ?? "Meu perfil"}</strong>
              <span>Perfil profissional</span>
            </div>
            <Link to="/profile" aria-label="Editar perfil">
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <div
              className="profile-progress-small"
              role="progressbar"
              aria-label="Progresso do perfil"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completion}
            >
              <i style={{ width: `${completion}%` }} />
            </div>
            <span className="profile-progress-caption">
              Perfil {completion}% completo
            </span>
          </section>

          <section className="tip-card">
            <div className="tip-top">
              <span className="tip-icon">
                <FileText size={14} aria-hidden="true" />
              </span>
              SEU CURRÍCULO
            </div>
            <p>Baixe seu currículo em PDF, pronto para enviar ou imprimir.</p>
            <button
              type="button"
              className="text-action"
              disabled={downloadResume.isPending}
              onClick={handleDownloadResume}
            >
              {downloadResume.isPending ? "Gerando..." : "Baixar currículo (PDF)"}
              <Download size={13} aria-hidden="true" />
            </button>
          </section>

          <section className="community-note">
            <span className="community-mark" aria-hidden="true">
              <GraduationCap size={15} />
            </span>
            <div>
              <strong>Aprender</strong>
              <p>Cursos gratuitos para desenvolver habilidades novas e melhorar seu perfil.</p>
              <Link className="text-action" to="/learning">
                Ver cursos <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section className="community-note">
            <span className="community-mark" aria-hidden="true">
              <Plus size={15} />
            </span>
            <div>
              <strong>Oferecer um serviço</strong>
              <p>Divulgue o que você sabe fazer para a comunidade LIA.</p>
              <Link className="text-action" to="/opportunities/new">
                Publicar serviço <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
