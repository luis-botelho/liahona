import { Link } from "react-router-dom";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { AvatarPanel } from "@/features/account/components/avatar-panel";
import { PrivacyPanel } from "@/features/account/components/privacy-panel";
import { NotificationPreferencesPanel } from "@/features/notifications/components/notification-preferences-panel";

import { RecruiterProfileForm } from "../components/recruiter-profile-form";
import { WorkerProfileForm } from "../components/worker-profile-form";
import { useRecruiterProfileQuery } from "../hooks/use-recruiter-profile";
import { useWorkerProfileQuery } from "../hooks/use-worker-profile";

export function ProfilePage() {
  const { user, refreshUser } = useAuth();

  if (!user) return null;

  const isWorker = user.role === "WORKER";

  return (
    <div className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="my-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Meu perfil
        </h1>
        <p className="mb-8 text-muted-foreground">
          {isWorker
            ? "Conte onde você mora, o que sabe fazer e o que procura. Assim o LIA encontra as oportunidades certas para você."
            : "Cadastre os dados do seu comércio para publicar oportunidades e receber interessados."}
        </p>
        <div className="mb-6">
          <AvatarPanel
            avatarUrl={user.avatarUrl}
            onUpdated={() => refreshUser()}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle as="h2">
              {isWorker ? "Perfil de trabalhador" : "Perfil de recrutador"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isWorker ? (
              <WorkerProfileFormShell />
            ) : (
              <RecruiterProfileFormShell />
            )}
          </CardContent>
        </Card>

        <div className="mt-6">
          <Link
            to={`/users/${user.id}/reviews`}
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Ver minhas avaliações →
          </Link>
        </div>

        <div className="mt-8 space-y-2">
          <p className="text-sm font-medium">Preferências de notificação</p>
          <NotificationPreferencesPanel />
        </div>

        <div className="mt-8">
          <PrivacyPanel />
        </div>
      </div>
    </div>
  );
}

function WorkerProfileFormShell() {
  const query = useWorkerProfileQuery();

  if (query.isPending) {
    return <LoadingState>Carregando seu perfil...</LoadingState>;
  }

  if (query.isError) {
    return (
      <ErrorState className="py-6" onRetry={() => query.refetch()}>
        Não foi possível carregar seu perfil.
      </ErrorState>
    );
  }

  return <WorkerProfileForm profile={query.data?.profile} />;
}

function RecruiterProfileFormShell() {
  const query = useRecruiterProfileQuery();

  if (query.isPending) {
    return <LoadingState>Carregando seu perfil...</LoadingState>;
  }

  if (query.isError) {
    return (
      <ErrorState className="py-6" onRetry={() => query.refetch()}>
        Não foi possível carregar seu perfil.
      </ErrorState>
    );
  }

  return <RecruiterProfileForm profile={query.data} />;
}