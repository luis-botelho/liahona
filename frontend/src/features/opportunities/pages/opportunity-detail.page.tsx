import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft02Icon, CheckmarkCircle02Icon, Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useApplyToOpportunityMutation } from "../hooks/use-apply-to-opportunity-mutation";
import { useOpportunityQuery } from "../hooks/use-opportunity-query";
import { useDownloadResumeMutation } from "@/features/profiles/hooks/use-download-resume";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { safeExternalHref } from "@/lib/safe-url";
import { InterestModal } from "../components/interest-modal";
import { MyOpportunityActions } from "../components/my-opportunity-actions";
import { useReviewsQuery } from "@/features/reviews/hooks/use-reviews";

export function OpportunityDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const query = useOpportunityQuery(id);
  const applyMutation = useApplyToOpportunityMutation();
  const downloadResume = useDownloadResumeMutation();
  const [interestModalOpen, setInterestModalOpen] = useState(false);
  const [appliedAtRuntime, setAppliedAtRuntime] = useState(false);
  const authorReviews = useReviewsQuery(query.data?.author.id);

  const opportunity = query.data;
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
    <div className="page-shell">
      <div className="mx-auto max-w-5xl">
        <Button
          variant="ghost"
          size="sm"
          onClick={goBack}
          className="-ml-3 mb-5"
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden="true" className="size-5" />
          Voltar
        </Button>

        {query.isPending && (
          <LoadingState>Carregando oportunidade...</LoadingState>
        )}

        {query.isError && (
          <ErrorState onRetry={() => query.refetch()}>
            Não foi possível carregar a oportunidade.
          </ErrorState>
        )}

        {opportunity && (
          <>
            <header className="mb-8">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge tone={opportunity.type === "JOB" ? "primary" : "success"}>
                  {opportunity.type === "JOB" ? "Emprego" : "Serviço"}
                </Badge>
                <Badge tone={isExternal ? "external" : "success"}>
                  {isExternal
                    ? (opportunity.sourceName ?? "Fonte externa")
                    : "Publicada no LIA"}
                </Badge>
                <Badge tone={opportunity.status === "ACTIVE" ? "success" : "neutral"}>
                  {opportunity.status === "ACTIVE" ? "Ativa" : "Encerrada"}
                </Badge>
              </div>

              <h1 className="text-headline-lg-mobile sm:text-headline-lg">
                {opportunity.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-body-md text-muted-foreground">
                <span>Por {opportunity.author.name}</span>
                {opportunity.location && (
                  <span className="inline-flex items-center gap-1">
                    <HugeiconsIcon icon={Location01Icon} aria-hidden="true" className="size-4" />
                    {opportunity.location}
                  </span>
                )}
                <time dateTime={opportunity.createdAt}>
                  Publicada em{" "}
                  {new Intl.DateTimeFormat("pt-BR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }).format(new Date(opportunity.createdAt))}
                </time>
              </div>

              {authorReviews.data && (
                <p className="mt-3 font-body text-body-md text-muted-foreground">
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} aria-hidden="true" className="mr-1 inline size-4 text-[#1E7A6E]" />
                  {authorReviews.data.summary.average.toFixed(1)} (
                  {authorReviews.data.summary.count}) ·{" "}
                  <Link
                    to={`/users/${opportunity.author.id}/reviews`}
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    ver avaliações
                  </Link>
                </p>
              )}
            </header>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
              <div className="space-y-5">
                <Card>
                  <CardHeader>
                    <CardTitle as="h2">Sobre a oportunidade</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <p className="whitespace-pre-wrap font-body text-body-lg leading-relaxed text-foreground/85">
                      {opportunity.description}
                    </p>

                    <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4">
                      {(opportunity.tags ?? []).map((tag) => (
                        <Badge key={tag} tone="neutral">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {opportunity.category && (
                  <Card size="sm">
                    <CardContent className="py-4">
                      <p className="font-label text-label-md font-semibold text-muted-foreground">
                        Categoria
                      </p>
                      <p className="mt-1 font-title text-title-md font-semibold text-foreground">
                        {opportunity.category}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>

              <aside aria-label="Como se candidatar" className="space-y-5">
                <Card>
                  <CardHeader>
                    <CardTitle as="h2">
                      {isExternal ? "Ver no site de origem" : "Tenho interesse"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="font-body text-body-md text-muted-foreground">
                      {isExternal
                        ? "Esta oportunidade foi publicada em outra fonte. Você será levado ao anúncio original."
                        : "Registre seu interesse para que o contratante possa ver seus dados."}
                    </p>

                    {isExternal && (
                      <Button
                        render={
                          <a
                            href={externalHref ?? undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                        className="w-full"
                      >
                        Ver oportunidade original
                      </Button>
                    )}

                    {canShowInterest && (
                      <Button
                        variant={applied ? "outline" : "success"}
                        className="w-full"
                        onClick={() => setInterestModalOpen(true)}
                        disabled={applied || applyMutation.isPending}
                      >
                        {applied
                          ? "Candidatura enviada"
                          : "Tenho interesse"}
                      </Button>
                    )}

                    {!isExternal && !canShowInterest && !isOwnerRecruiter && (
                      <Button
                        render={<Link to={`/login?returnTo=${encodeURIComponent(`/opportunities/${opportunity.id}`)}`} />}
                        variant="outline"
                        className="w-full"
                      >
                        Entrar para me candidatar
                      </Button>
                    )}

                    {user?.role === "WORKER" && (
                      <Button
                        variant="outline"
                        className="w-full"
                        disabled={downloadResume.isPending}
                        onClick={handleTargetedResume}
                      >
                        {downloadResume.isPending
                          ? "Gerando..."
                          : "Baixar currículo para esta vaga"}
                      </Button>
                    )}

                    {isOwnerRecruiter && (
                      <div className="border-t border-border/60 pt-3">
                        <MyOpportunityActions
                          opportunity={opportunity}
                          showApplications={user?.role === "RECRUITER"}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card size="sm">
                  <CardContent className="space-y-2 py-4 font-body text-body-md text-muted-foreground">
                    <p>
                      <strong className="font-label font-semibold text-foreground">
                        Origem:
                      </strong>{" "}
                      {isExternal
                        ? (opportunity.sourceName ?? "Fonte externa")
                        : "Publicada no LIA"}
                    </p>
                    <p>
                      <strong className="font-label font-semibold text-foreground">
                        Contato:
                      </strong>{" "}
                      {whatsappHref
                        ? "Somente com consentimento do contratante"
                        : "Somente pelo LIA"}
                    </p>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </>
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
    </div>
  );
}
