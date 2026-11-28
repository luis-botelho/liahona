import type { ReactNode } from "react";
import { ArrowRight, Check, Compass, UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";
import { AvatarPanel } from "@/features/account/components/avatar-panel";
import { PrivacyPanel } from "@/features/account/components/privacy-panel";
import { NotificationPreferencesPanel } from "@/features/notifications/components/notification-preferences-panel";

import { RecruiterProfileForm } from "../components/recruiter-profile-form";
import { WorkerProfileForm } from "../components/worker-profile-form";
import { useRecruiterProfileQuery } from "../hooks/use-recruiter-profile";
import { useWorkerProfileQuery } from "../hooks/use-worker-profile";

interface WorkerProfileData {
  professionalTitle?: string | null;
  city?: string | null;
  skills?: string[];
  desiredRoles?: string[];
  whatsapp?: string | null;
}

interface RecruiterProfileData {
  organizationName?: string | null;
  city?: string | null;
  neighborhood?: string | null;
  description?: string | null;
  whatsapp?: string | null;
}

const WORKER_LABELS: Record<string, string> = {
  professionalTitle: "cargo ou área de atuação",
  city: "cidade",
  skills: "habilidades",
  desiredRoles: "cargos desejados",
  whatsapp: "WhatsApp",
};

const RECRUITER_LABELS: Record<string, string> = {
  organizationName: "nome da empresa",
  city: "cidade",
  neighborhood: "bairro",
  description: "apresentação do negócio",
  whatsapp: "WhatsApp",
};

function workerChecks(profile: WorkerProfileData | null) {
  return {
    professionalTitle: Boolean(profile?.professionalTitle?.trim()),
    city: Boolean(profile?.city?.trim()),
    skills: Boolean(profile?.skills?.length),
    desiredRoles: Boolean(profile?.desiredRoles?.length),
    whatsapp: Boolean(profile?.whatsapp?.trim()),
  };
}

function recruiterChecks(profile: RecruiterProfileData | null) {
  return {
    organizationName: Boolean(profile?.organizationName?.trim()),
    city: Boolean(profile?.city?.trim()),
    neighborhood: Boolean(profile?.neighborhood?.trim()),
    description: Boolean(profile?.description?.trim()),
    whatsapp: Boolean(profile?.whatsapp?.trim()),
  };
}

function getCompletion(
  checks: Record<string, boolean>,
  labels: Record<string, string>,
) {
  const fields = Object.keys(checks);
  const missing = fields.filter((field) => !checks[field]);

  return {
    percentage: Math.round(((fields.length - missing.length) / fields.length) * 100),
    missing: missing.map((field) => labels[field] ?? field),
  };
}

function CompletionCard({
  percentage,
  missing,
}: {
  percentage: number;
  missing: string[];
}) {
  const value = Math.max(0, Math.min(100, Math.round(percentage)));
  const complete = value === 100 && missing.length === 0;

  return (
    <section className="profile-completion" aria-live="polite">
      <div className="completion-label">
        <span>COMPLETUDE DO PERFIL</span>
        <strong>{value}%</strong>
      </div>
      <div className="completion-bar">
        <i style={{ width: `${value}%` }} />
      </div>
      <h3>
        {complete ? "Seu perfil está completo." : "Seu perfil está tomando forma."}
      </h3>
      <p>
        {complete
          ? "Todas as informações essenciais estão preenchidas."
          : missing.length === 1
            ? `Falta: ${missing[0]}.`
            : `Faltam: ${missing.join(", ")}.`}
      </p>
      <span className="completion-note">
        <Check size={14} aria-hidden="true" />
        {complete
          ? "Informações essenciais preenchidas"
          : `${100 - value}% para concluir`}
      </span>
    </section>
  );
}

function NotificationsPanel({ step }: { step: string }) {
  return (
    <section className="screen-panel">
      <div className="panel-heading">
        <div>
          <h2>Preferências de notificação</h2>
          <p>Escolha como você prefere receber os avisos do LIA.</p>
        </div>
        <span className="panel-step">{step}</span>
      </div>
      <NotificationPreferencesPanel />
    </section>
  );
}

function PrivacyAside() {
  return (
    <section className="privacy-card">
      <span className="privacy-icon"><UserRound size={17} aria-hidden="true" /></span>
      <h3>Você no controle</h3>
      <p>
        Você escolhe o que mostrar no perfil. Seu WhatsApp só aparece com sua
        autorização, e você pode exportar ou excluir seus dados quando quiser.
      </p>
      <a href="#privacy-lgpd">
        Entenda seus dados <ArrowRight size={13} aria-hidden="true" />
      </a>
    </section>
  );
}

export function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const location = useLocation();
  const isRecruiterArea = location.pathname.startsWith("/recruiter");

  usePageMeta({
    title: isRecruiterArea ? "Perfil da empresa" : "Meu perfil profissional",
    description: isRecruiterArea
      ? "Apresente sua organização e ajuste suas preferências de contato."
      : "Conte sua trajetória e escolha o que mostrar às pessoas da comunidade.",
    path: location.pathname,
    indexable: false,
  });

  if (!user) return null;

  const isWorker = user.role === "WORKER";

  const identitySlot = (
    <AvatarPanel
      avatarUrl={user.avatarUrl}
      name={user.name}
      company={!isWorker}
      onUpdated={() => refreshUser()}
    />
  );

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">
            {isWorker ? "MEU ESPAÇO" : "ESPAÇO DA EMPRESA"}
          </span>
          <h1>{isWorker ? "Meu perfil profissional" : "Perfil da empresa"}</h1>
          <p>
            {isWorker
              ? "Conte sua história profissional. Você decide o que compartilhar com contratantes."
              : "Apresente seu negócio e ajude a comunidade a conhecer as oportunidades."}
          </p>
        </div>
        <Link className="button button-outline" to={isWorker ? "/" : "/opportunities/new"}>
          {isWorker ? "Ver oportunidades" : "Publicar oportunidade"}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {isWorker ? (
        <WorkerProfileSection identitySlot={identitySlot} />
      ) : (
        <RecruiterProfileSection identitySlot={identitySlot} />
      )}
    </>
  );
}

function WorkerProfileSection({ identitySlot }: { identitySlot: ReactNode }) {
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

  const profile = query.data?.profile ?? null;
  const apiCompletion = query.data?.completion;
  const localCompletion = getCompletion(workerChecks(profile), WORKER_LABELS);
  const percentage = apiCompletion
    ? apiCompletion.completionPercentage
    : localCompletion.percentage;
  const missing = apiCompletion
    ? apiCompletion.missingFields.map((field) => WORKER_LABELS[field] ?? field)
    : localCompletion.missing;

  return (
    <div className="profile-layout">
      <div className="profile-form-column">
        <WorkerProfileForm profile={profile} identitySlot={identitySlot} />
        <NotificationsPanel step="04" />
        <PrivacyPanel />
      </div>
      <aside className="profile-aside">
        <CompletionCard percentage={percentage} missing={missing} />
        <PrivacyAside />
      </aside>
    </div>
  );
}

function RecruiterProfileSection({ identitySlot }: { identitySlot: ReactNode }) {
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

  const profile = query.data ?? null;
  const completion = getCompletion(recruiterChecks(profile), RECRUITER_LABELS);

  return (
    <div className="profile-layout">
      <div className="profile-form-column">
        <RecruiterProfileForm profile={profile} identitySlot={identitySlot} />
        <NotificationsPanel step="03" />
        <PrivacyPanel />
      </div>
      <aside className="profile-aside">
        <CompletionCard
          percentage={completion.percentage}
          missing={completion.missing}
        />
        <section className="privacy-card">
          <span className="privacy-icon"><Compass size={17} aria-hidden="true" /></span>
          <h3>Um perfil claro cria confiança.</h3>
          <p>
            Use uma descrição simples e formas seguras de contato. Seu WhatsApp
            só aparece em oportunidades públicas se você autorizar.
          </p>
          <a href="#privacy-lgpd">
            Entenda seus dados <ArrowRight size={13} aria-hidden="true" />
          </a>
        </section>
      </aside>
    </div>
  );
}
