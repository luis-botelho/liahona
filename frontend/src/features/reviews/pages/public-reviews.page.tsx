import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { safeExternalHref, safeHttpUrl } from "@/lib/safe-url";
import { buildWhatsAppUrl } from "@/features/opportunities/lib/whatsapp";

import { useReviewsQuery } from "../hooks/use-reviews";
import { getPublicUser } from "../services/reviews.service";
import type { PublicUser } from "../types/review";

function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);

  return (
    <span
      aria-label={`${rating} de 5 estrelas`}
      className="text-amber-600 dark:text-amber-400"
    >
      {"★".repeat(Math.max(0, rounded))}
      <span className="text-muted-foreground/30">
        {"★".repeat(Math.max(0, 5 - rounded))}
      </span>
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
  // Fail closed: mostra o contato apenas quando o consentimento é explícito.
  const showWhatsapp = Boolean(whatsapp) && profile?.whatsappOptIn === true;
  const whatsappHref = safeExternalHref(
    buildWhatsAppUrl(whatsapp ?? "", user.name) ?? "",
  );

  return (
    <Card className="mb-6">
      <CardContent className="flex flex-wrap items-start gap-4 pt-6">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-xl font-semibold text-primary">
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt={`Foto de ${user.name}`}
              className="h-full w-full object-cover"
            />
          ) : (
            user.name.slice(0, 2).toUpperCase()
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{title}</p>
          {profile && (
            <>
              {"city" in profile && profile.city && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {profile.city}
                  {"neighborhood" in profile && profile.neighborhood
                    ? ` · ${profile.neighborhood}`
                    : ""}
                </p>
              )}
              {"bio" in profile && profile.bio && (
                <p className="mt-3 text-sm leading-relaxed">{profile.bio}</p>
              )}
              {"description" in profile && profile.description && (
                <p className="mt-3 text-sm leading-relaxed">
                  {profile.description}
                </p>
              )}
              {"skills" in profile && profile.skills.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-secondary px-2.5 py-1 text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
              {showWhatsapp && (
                <p className="mt-3 text-sm">
                  WhatsApp:{" "}
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                      {whatsapp}
                    </a>
                  ) : (
                    whatsapp
                  )}
                </p>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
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

  return (
    <div className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="my-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Perfil e avaliações
        </h1>
        <p className="mb-6 text-muted-foreground">
          Histórico de experiências registradas após conexões no LIA.
        </p>

        {user.isPending && (
          <LoadingState className="mb-6">Carregando perfil...</LoadingState>
        )}

        {user.isError && (
          <ErrorState className="mb-6" onRetry={() => user.refetch()}>
            Perfil não encontrado.
          </ErrorState>
        )}

        {user.data && <ProfileCard user={user.data} />}

        <Card className="mb-8">
          <CardContent className="pt-6">
            {reviews.isPending ? (
              <LoadingState>Carregando avaliações...</LoadingState>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-4xl font-semibold">
                  {reviews.data?.summary.average.toFixed(1) ?? "0.0"}
                </span>
                <div>
                  <Stars rating={reviews.data?.summary.average ?? 0} />
                  <p className="text-sm text-muted-foreground">
                    {reviews.data?.summary.count ?? 0} avaliação(ões)
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {reviews.isError && (
          <ErrorState onRetry={() => reviews.refetch()}>
            Não foi possível carregar as avaliações.
          </ErrorState>
        )}

        {reviews.isSuccess && reviews.data.data.length === 0 && (
          <p className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
            Este usuário ainda não possui avaliações.
          </p>
        )}

        <div className="space-y-4">
          {reviews.data?.data.map((review) => (
            <Card key={review.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle as="h3" className="text-base">
                    {review.author.name}
                  </CardTitle>
                  <Stars rating={review.rating} />
                </div>
                <p className="text-xs text-muted-foreground">
                  {review.opportunity.title} ·{" "}
                  {new Intl.DateTimeFormat("pt-BR").format(
                    new Date(review.createdAt),
                  )}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-foreground/80">
                  {review.comment}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="text-sm text-primary underline-offset-4 hover:underline"
          >
            ← Voltar para oportunidades
          </Link>
        </div>
      </div>
    </div>
  );
}
