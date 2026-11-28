import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Search,
  Star,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/ui/query-state";
import { safeExternalHref } from "@/lib/safe-url";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ApplicationStatusControl } from "@/features/applications/components/application-status-control";
import { APPLICATION_STATUS_LABELS } from "@/features/applications/types/application";
import { ReviewForm } from "@/features/reviews/components/review-form";
import { useReviewsQuery } from "@/features/reviews/hooks/use-reviews";

import { useOpportunityApplicationsQuery } from "../hooks/use-opportunity-applications-query";
import { useOpportunityQuery } from "../hooks/use-opportunity-query";
import { buildWhatsAppUrl } from "../lib/whatsapp";

const AVATAR_TONES = ["blue", "peach", "sage", "lilac", "rose"] as const;

function toneFor(seed: string) {
  let hash = 0;
  for (const character of seed) hash += character.charCodeAt(0);
  return AVATAR_TONES[hash % AVATAR_TONES.length];
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function CandidateRating({ userId }: { userId: string }) {
  const reviews = useReviewsQuery(userId);
  const summary = reviews.data?.summary;

  if (!summary || summary.count === 0) return null;

  return (
    <span className="candidate-rating">
      <Star size={12} fill="currentColor" aria-hidden="true" />
      {summary.average.toFixed(1)} ({summary.count})
    </span>
  );
}

export function OpportunityApplicationsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const detail = useOpportunityQuery(id);
  const applications = useOpportunityApplicationsQuery(id);
  const [reviewed, setReviewed] = useState<Set<string>>(new Set());
  const [term, setTerm] = useState("");

  usePageMeta({
    title: detail.data
      ? `Interessados em ${detail.data.title}`
      : "Pessoas interessadas",
    path: `/opportunities/${id ?? ""}/applications`,
    indexable: false,
  });

  const filteredApplications = (applications.data ?? []).filter((application) => {
    const profile = application.worker.workerProfile;
    const searchable = [
      application.worker.name,
      profile?.city ?? "",
      profile?.neighborhood ?? "",
      ...(profile?.skills ?? []),
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(term.trim().toLowerCase());
  });

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">PESSOAS INTERESSADAS</span>
          <h1>Conheça quem demonstrou interesse</h1>
          <p>
            {detail.data?.title ??
              (detail.isPending ? "Carregando oportunidade..." : "Oportunidade")}
          </p>
          {detail.isError && (
            <p role="alert">
              Não foi possível carregar a oportunidade.
              <Button variant="link" size="xs" onClick={() => detail.refetch()}>
                Tentar novamente
              </Button>
            </p>
          )}
        </div>
        <Button variant="outline" onClick={() => navigate("/dashboard")}>
          <ArrowLeft size={14} aria-hidden="true" />
          Voltar ao painel
        </Button>
      </div>

      {applications.isPending && (
        <LoadingState>Carregando interessados...</LoadingState>
      )}

      {applications.isError && (
        <div className="empty-screen" role="alert">
          <h3>Não foi possível carregar os interessados.</h3>
          <p>Sua conexão oscilou ou o servidor demorou para responder.</p>
          <div>
            <Button onClick={() => applications.refetch()}>
              Tentar novamente
            </Button>
            <Button variant="outline" onClick={() => navigate("/dashboard")}>
              Voltar ao início
            </Button>
          </div>
        </div>
      )}

      {applications.isSuccess && applications.data.length === 0 && (
        <div className="empty-screen" role="status">
          <UserRound size={21} aria-hidden="true" />
          <h3>Nenhum interessado por enquanto.</h3>
          <p>
            Quando alguém demonstrar interesse nesta oportunidade, o perfil
            aparecerá aqui.
          </p>
        </div>
      )}

      {applications.isSuccess && applications.data.length > 0 && (
        <>
          <div className="candidate-toolbar">
            <div className="candidate-toolbar-title">
              <strong>
                {applications.data.length}{" "}
                {applications.data.length === 1 ? "pessoa" : "pessoas"}
              </strong>
              <span>demonstraram interesse nesta oportunidade</span>
            </div>
            <label className="search-control candidate-search">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Buscar por nome ou habilidade"
                aria-label="Buscar pessoas"
              />
            </label>
          </div>

          <div className="candidate-list">
            {filteredApplications.map((application) => {
              const profile = application.worker.workerProfile;
              const title = detail.data?.title ?? "oportunidade";

              const whatsappLink = safeExternalHref(
                buildWhatsAppUrl(profile?.whatsapp ?? "", title) ?? "",
              );

              return (
                <div key={application.id}>
                  <article className="candidate-card">
                    <span
                      className={`candidate-avatar ${toneFor(application.worker.name)}`}
                      aria-hidden="true"
                    >
                      {initials(application.worker.name)}
                    </span>
                    <div className="candidate-details">
                      <div className="candidate-name-row">
                        <strong>{application.worker.name}</strong>
                        <CandidateRating userId={application.worker.id} />
                      </div>
                      <span className="candidate-role">
                        {profile?.bio ?? "Perfil profissional"}
                      </span>
                      <span className="mini-location">
                        <MapPin size={13} aria-hidden="true" />
                        {profile?.city ?? "Local não informado"}
                        {profile?.neighborhood ? ` · ${profile.neighborhood}` : ""}
                      </span>
                      <div className="candidate-skills">
                        {(profile?.skills ?? []).map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div className="candidate-actions">
                      <span className="candidate-status">
                        {APPLICATION_STATUS_LABELS[application.status]}
                      </span>
                      <ApplicationStatusControl
                        applicationId={application.id}
                        currentStatus={application.status}
                        workerName={application.worker.name}
                      />
                      {whatsappLink ? (
                        <Button
                          size="xs"
                          variant="outline"
                          render={
                            <a
                              href={whatsappLink}
                              target="_blank"
                              rel="noopener noreferrer"
                            />
                          }
                        >
                          Conversar no WhatsApp
                          <ArrowRight size={13} aria-hidden="true" />
                        </Button>
                      ) : (
                        <span className="candidate-status">
                          Sem WhatsApp cadastrado.
                        </span>
                      )}
                    </div>
                  </article>

                  {application.status === "APPROVED" &&
                    !reviewed.has(application.id) &&
                    id && (
                      <div className="screen-panel">
                        <ReviewForm
                          targetId={application.worker.id}
                          targetName={application.worker.name}
                          opportunityId={id}
                          opportunityTitle={title}
                          onDone={() =>
                            setReviewed((current) =>
                              new Set(current).add(application.id),
                            )
                          }
                        />
                      </div>
                    )}
                </div>
              );
            })}
          </div>

          {filteredApplications.length === 0 && (
            <div className="empty-screen" role="status">
              <Search size={21} aria-hidden="true" />
              <h3>Nenhuma pessoa encontrada</h3>
              <p>Tente outro nome ou habilidade.</p>
            </div>
          )}
        </>
      )}
    </>
  );
}
