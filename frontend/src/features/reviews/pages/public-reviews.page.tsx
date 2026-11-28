import { useQuery } from "@tanstack/react-query";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { usePageMeta } from "@/hooks/use-page-meta";
import { buildWhatsAppUrl } from "@/features/opportunities/lib/whatsapp";
import { safeExternalHref, safeHttpUrl } from "@/lib/safe-url";

import { useReviewsQuery } from "../hooks/use-reviews";
import { getPublicUser } from "../services/reviews.service";
import type { PublicUser } from "../types/review";

function Stars({ rating, small = false }: { rating: number; small?: boolean }) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));
  const label = rating.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return (
    <span
      role="img"
      aria-label={`${label} de 5 estrelas`}
      className={`review-stars ${small ? "small-stars" : ""}`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={small ? 12 : 16}
          fill={star <= rounded ? "currentColor" : "none"}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function ProfileCard({ user }: { user: PublicUser }) {
  const profile = user.workerProfile ?? user.recruiterProfile;
  const title =
    user.workerProfile?.professionalTitle ??
    user.recruiterProfile?.organizationName ??
    (user.role === "RECRUITER" ? "Recrutador" : "Profissional");
  const avatarSrc = safeHttpUrl(user.avatarUrl ?? "");
  const whatsapp = profile?.whatsapp ?? null;
  // O backend já devolve o contato somente com opt-in e visibilidade ativos.
  const showWhatsapp = Boolean(whatsapp);
  const whatsappHref = safeExternalHref(
    buildWhatsAppUrl(whatsapp ?? "", user.name) ?? "",
  );
  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  const city = profile && "city" in profile ? profile.city : null;
  const neighborhood =
    profile && "neighborhood" in profile ? profile.neighborhood : null;
  const bio = profile && "bio" in profile ? profile.bio : null;
  const description =
    profile && "description" in profile ? profile.description : null;
  const skills = profile && "skills" in profile ? profile.skills : [];

  return (
    <section className="screen-panel">
      <div className="profile-identity">
        <div className="profile-avatar-large">
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt={`Foto de ${user.name}`}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <span aria-hidden="true">{initials}</span>
          )}
        </div>
        <div>
          <strong>{user.name}</strong>
          <span>{title}</span>
        </div>
      </div>

      {(city || neighborhood) && (
        <p className="mini-location">
          <MapPin size={13} aria-hidden="true" />
          {[city, neighborhood].filter(Boolean).join(" · ")}
        </p>
      )}

      {bio && <p>{bio}</p>}
      {description && <p>{description}</p>}

      {skills.length > 0 && (
        <div className="editable-tags">
          {skills.map((skill) => (
            <span className="editable-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      )}

      {showWhatsapp && (
        <p>
          WhatsApp:{" "}
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-action"
            >
              {whatsapp}
            </a>
          ) : (
            whatsapp
          )}
        </p>
      )}
    </section>
  );
}

export function PublicReviewsPage() {
  const { userId } = useParams<{ userId: string }>();
  const reviews = useReviewsQuery(userId);
  const user = useQuery({
    queryKey: ["users", userId],
    queryFn: () => getPublicUser(userId as string),
    enabled: Boolean(userId),
  });

  const summary = reviews.data?.summary;
  const count = summary?.count ?? 0;
  const average = summary?.average ?? 0;

  usePageMeta({
    title: user.data
      ? `Avaliações de ${user.data.name}`
      : "Perfil e avaliações",
    description:
      "Conheça a reputação e as avaliações de quem usa a comunidade LIA.",
    path: `/users/${userId ?? ""}/reviews`,
  });

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">REPUTAÇÃO COMUNITÁRIA</span>
          <h1>Perfil e avaliações</h1>
          <p>
            Histórico de experiências registradas após conexões no LIA.
          </p>
        </div>
        <Link className="button button-outline" to="/search">
          Voltar às oportunidades <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {user.isPending && (
        <LoadingState className="empty-screen">Carregando perfil...</LoadingState>
      )}

      {user.isError && (
        <ErrorState className="empty-screen" onRetry={() => user.refetch()}>
          Perfil não encontrado.
        </ErrorState>
      )}

      {user.data && <ProfileCard user={user.data} />}

      {reviews.isPending && (
        <LoadingState className="empty-screen">
          Carregando avaliações...
        </LoadingState>
      )}

      {reviews.isError && (
        <ErrorState
          className="empty-screen"
          onRetry={() => reviews.refetch()}
        >
          Não foi possível carregar as avaliações.
        </ErrorState>
      )}

      {reviews.isSuccess && (
        <section className="review-summary" aria-label="Resumo das avaliações">
          <div>
            <span className="review-score">
              {average.toLocaleString("pt-BR", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </span>
            <Stars rating={average} />
            <span className="review-count">
              {count} {count === 1 ? "avaliação" : "avaliações"}
            </span>
          </div>
          <div className="review-summary-copy">
            <h2>Uma reputação construída com respeito.</h2>
            <p>
              As avaliações só aparecem após uma experiência concluída e são
              apresentadas com contexto.
            </p>
          </div>
        </section>
      )}

      {reviews.isSuccess && reviews.data.data.length === 0 && (
        <div className="empty-screen" role="status">
          <Star size={21} aria-hidden="true" />
          <h3>Este usuário ainda não possui avaliações.</h3>
          <p>
            Novas avaliações aparecem aqui após experiências concluídas no LIA.
          </p>
        </div>
      )}

      {reviews.isSuccess && reviews.data.data.length > 0 && (
        <div className="review-list">
          {reviews.data.data.map((review) => (
            <article className="review-card" key={review.id}>
              <span className="review-avatar" aria-hidden="true">
                {review.author.name
                  .split(" ")
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase())
                  .join("")}
              </span>
              <div>
                <div className="review-author">
                  <strong>{review.author.name}</strong>
                  <span>
                    {new Intl.DateTimeFormat("pt-BR").format(
                      new Date(review.createdAt),
                    )}
                  </span>
                </div>
                <Stars rating={review.rating} small />
                <p>{review.comment}</p>
                <span className="review-role">{review.opportunity.title}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
