import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Clock3,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useReviewsQuery } from "@/features/reviews/hooks/use-reviews";
import { safeExternalHref } from "@/lib/safe-url";

import { InterestModal } from "../components/interest-modal";
import { MyOpportunityActions } from "../components/my-opportunity-actions";
import { useApplyToOpportunityMutation } from "../hooks/use-apply-to-opportunity-mutation";
import { useOpportunityQuery } from "../hooks/use-opportunity-query";
import { useDownloadResumeMutation } from "@/features/profiles/hooks/use-download-resume";
import { buildWhatsAppUrl } from "../lib/whatsapp";

const MARK_TONES = ["peach", "sage", "blue", "lilac", "rose"] as const;

function markTone(seed: string) {
  let hash = 0;
  for (const character of seed) hash += character.charCodeAt(0);
  return MARK_TONES[hash % MARK_TONES.length];
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function OpportunityDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const query = useOpportunityQuery(id);
  const applyMutation = useApplyToOpportunityMutation();
  const downloadResume = useDownloadResumeMutation();
  const [interestModalOpen, setInterestModalOpen] = useState(false);
  const [appliedAtRuntime, setAppliedAtRuntime] = useState(false);
  const [saved, setSaved] = useState(false);
  const authorReviews = useReviewsQuery(query.data?.author.id);

  const opportunity = query.data;

  usePageMeta({
    title: opportunity?.title ?? "Oportunidade",
    description: opportunity
      ? `${opportunity.description}${opportunity.location ? ` · ${opportunity.location}` : ""}`
      : undefined,
    path: `/opportunities/${id ?? ""}`,
  });

  const applied = (opportunity?.hasApplied ?? false) || appliedAtRuntime;
  const isOwnerRecruiter = Boolean(
    opportunity && user && opportunity.author.id === user.id,
  );
  const externalHref = safeExternalHref(opportunity?.externalUrl ?? "");
  const isExternal = Boolean(externalHref);
  const isLia = opportunity?.source === "LIA";
  const canShowInterest = Boolean(
    opportunity && isLia && opportunity.status === "ACTIVE" && user?.role !== "RECRUITER",
  );
  const whatsappHref = opportunity?.authorWhatsapp
    ? buildWhatsAppUrl(opportunity.authorWhatsapp, opportunity.title)
    : null;

  function goBack() {
    navigate(user ? "/dashboard" : "/");
  }

  async function handleApply() {
    if (!id) return;

    try {
      await applyMutation.mutateAsync(id);
      setAppliedAtRuntime(true);
      setInterestModalOpen(false);
      toast.success(
        "Candidatura enviada! Acompanhe o andamento em Minhas candidaturas.",
      );
    } catch (error) {
      const response = (error as {
        response?: { status?: number; data?: { message?: string } };
      })?.response;
      const message = response?.data?.message ?? "";

      if (response?.status === 409) {
        setAppliedAtRuntime(true);
        setInterestModalOpen(false);
        toast.success("Você já demonstrou interesse nesta oportunidade.");
        return;
      }

      toast.error(message || "Não foi possível registrar seu interesse.");
    }
  }

  function handleLiaChoice() {
    if (!opportunity || !id) return;

    if (user?.role === "WORKER") {
      void handleApply();
      return;
    }

    navigate(`/login?returnTo=${encodeURIComponent(`/opportunities/${id}`)}`);
  }

  async function handleTargetedResume() {
    if (!id) return;

    try {
      await downloadResume.mutateAsync(id);
      toast.success("Currículo preparado para esta vaga está sendo baixado.");
    } catch {
      toast.error("Não foi possível gerar o currículo. Tente novamente.");
    }
  }

  return (
    <>
      <div className="workspace-content">
        <button type="button" className="back-to-results" onClick={goBack}>
          <ArrowLeft size={15} aria-hidden="true" /> Voltar aos resultados
        </button>

        {query.isPending && (
          <LoadingState>Carregando oportunidade...</LoadingState>
        )}

        {query.isError && (
          <ErrorState onRetry={() => query.refetch()}>
            Não foi possível carregar a oportunidade.
          </ErrorState>
        )}

        {opportunity && (
          <div className="detail-layout">
            <article className="detail-main">
              <div className="detail-company-row">
                <span
                  className={`company-mark detail-company-mark ${markTone(opportunity.author.name)}`}
                  aria-hidden="true"
                >
                  {initials(opportunity.author.name)}
                </span>
                <div>
                  <strong>{opportunity.author.name}</strong>
                  <span>
                    {isExternal
                      ? (opportunity.sourceName ?? "Fonte externa")
                      : "Publicada no LIA"}
                    {opportunity.location ? ` · ${opportunity.location}` : ""}
                  </span>
                </div>
                <button
                  type="button"
                  className={`detail-save ${saved ? "detail-save-active" : ""}`}
                  aria-pressed={saved}
                  aria-label={
                    saved
                      ? "Remover dos salvos nesta sessão"
                      : "Salvar oportunidade nesta sessão"
                  }
                  onClick={() => setSaved((current) => !current)}
                >
                  <Bookmark
                    size={14}
                    fill={saved ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                  {saved ? "Salvo" : "Salvar"}
                </button>
              </div>

              <div className="detail-type-row">
                <span
                  className={`type-label ${opportunity.type === "JOB" ? "type-job" : "type-service"}`}
                >
                  {opportunity.type === "JOB" ? "Emprego" : "Serviço"}
                </span>
                <span className="detail-posted">
                  <Clock3 size={13} aria-hidden="true" />
                  Publicada em {formatDate(opportunity.createdAt)}
                </span>
                {authorReviews.data && (
                  <span className="detail-posted">
                    <Star size={12} fill="currentColor" aria-hidden="true" />
                    {authorReviews.data.summary.average.toFixed(1)} (
                    {authorReviews.data.summary.count}) ·{" "}
                    <Link to={`/users/${opportunity.author.id}/reviews`}>
                      ver avaliações
                    </Link>
                  </span>
                )}
              </div>

              <h1 className="detail-title">{opportunity.title}</h1>

              <div className="detail-facts">
                <span>
                  <MapPin size={15} aria-hidden="true" />
                  <strong>Local</strong>
                  {opportunity.location ?? "Não informado"}
                </span>
                <span>
                  <BriefcaseBusiness size={15} aria-hidden="true" />
                  <strong>Tipo</strong>
                  {opportunity.type === "JOB" ? "Emprego" : "Serviço"}
                </span>
                <span>
                  <Clock3 size={15} aria-hidden="true" />
                  <strong>Categoria</strong>
                  {opportunity.category ?? "Não informada"}
                </span>
              </div>

              <div className="detail-content-block">
                <h2>Sobre esta oportunidade</h2>
                <p className="whitespace-pre-line">{opportunity.description}</p>
              </div>

              <div className="detail-content-block">
                <h2>Habilidades valorizadas</h2>
                {opportunity.tags.length > 0 ? (
                  <div className="candidate-skills">
                    {opportunity.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                ) : (
                  <p>Nenhuma habilidade informada para esta oportunidade.</p>
                )}
              </div>

              <section className="detail-safety-note">
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <strong>Cuide das suas informações</strong>
                  <p>
                    Não envie documentos, códigos ou pagamentos antecipados.
                    Combine os detalhes diretamente após confirmar a
                    oportunidade.
                  </p>
                </div>
              </section>

              {isExternal && (
                <div className="source-disclaimer">
                  Esta publicação é identificada como fonte externa e ainda não
                  foi verificada pelo LIA.
                </div>
              )}
            </article>

            <aside className="detail-aside" aria-label="Como se candidatar">
              <div className="apply-card">
                <span className="apply-status">
                  <i aria-hidden="true" />
                  {opportunity.status === "ACTIVE"
                    ? "Oportunidade ativa"
                    : "Oportunidade encerrada"}
                </span>
                <h2>Um próximo passo, no seu tempo.</h2>
                <p>
                  {isExternal
                    ? "Esta oportunidade foi publicada em outra fonte. Você será levado ao anúncio original."
                    : "Registre seu interesse para que o contratante possa ver seus dados."}
                </p>

                {isExternal && (
                  <Button
                    className="apply-button"
                    render={
                      <a
                        href={externalHref ?? undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    Ver oportunidade original
                    <ExternalLink size={15} aria-hidden="true" />
                  </Button>
                )}

                {canShowInterest && !applied && (
                  <Button
                    className="apply-button"
                    onClick={() => setInterestModalOpen(true)}
                    disabled={applyMutation.isPending}
                  >
                    Tenho interesse
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                )}

                {applied && (
                  <div
                    className="interest-success"
                    role="status"
                    aria-live="polite"
                  >
                    <Check size={17} aria-hidden="true" />
                    <span>
                      Interesse registrado no LIA. O contratante desta
                      oportunidade já pode ver sua candidatura.
                    </span>
                  </div>
                )}

                {!isExternal && !canShowInterest && !isOwnerRecruiter && (
                  <Button
                    variant="outline"
                    className="apply-button"
                    render={
                      <Link
                        to={`/login?returnTo=${encodeURIComponent(`/opportunities/${opportunity.id}`)}`}
                      />
                    }
                  >
                    Entrar para me candidatar
                  </Button>
                )}

                {user?.role === "WORKER" && (
                  <Button
                    variant="outline"
                    className="apply-button"
                    disabled={downloadResume.isPending}
                    onClick={handleTargetedResume}
                  >
                    {downloadResume.isPending
                      ? "Gerando..."
                      : "Baixar currículo para esta vaga"}
                  </Button>
                )}

                <p className="apply-disclaimer">
                  O interesse registrado no LIA é compartilhado somente com o
                  contratante desta oportunidade. O contato pelo WhatsApp
                  depende da autorização do contratante.
                </p>

                <div className="apply-divider" />

                <span className="apply-meta">
                  <CalendarDays size={14} aria-hidden="true" />
                  Publicada em {formatDate(opportunity.createdAt)}
                </span>
                <span className="apply-meta">
                  <MapPin size={14} aria-hidden="true" />
                  {opportunity.location ?? "Local não informado"} ·{" "}
                  {opportunity.category ?? "Categoria não informada"}
                </span>
                <span className="apply-meta">
                  <strong>Origem:</strong>{" "}
                  {isExternal
                    ? (opportunity.sourceName ?? "Fonte externa")
                    : "Publicada no LIA"}
                </span>
                <span className="apply-meta">
                  <strong>Contato:</strong>{" "}
                  {whatsappHref
                    ? "Somente com consentimento do contratante"
                    : "Somente pelo LIA"}
                </span>

                {isOwnerRecruiter && (
                  <>
                    <div className="apply-divider" />
                    <MyOpportunityActions
                      opportunity={opportunity}
                      showApplications={user?.role === "RECRUITER"}
                    />
                  </>
                )}
              </div>

              <div className="detail-tip">
                <Sparkles size={16} aria-hidden="true" />
                <p>
                  Um perfil atualizado ajuda a mostrar suas experiências e
                  habilidades.
                </p>
                <Link to="/profile">
                  Completar perfil <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>

      {interestModalOpen && opportunity && (
        <InterestModal
          opportunityTitle={opportunity.title}
          whatsappHref={whatsappHref}
          isAuthenticated={Boolean(user)}
          onWhatsApp={() => setInterestModalOpen(false)}
          onLia={handleLiaChoice}
          onClose={() => setInterestModalOpen(false)}
        />
      )}
    </>
  );
}
