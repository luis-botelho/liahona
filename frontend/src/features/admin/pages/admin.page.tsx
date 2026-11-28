import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";
import type { UserRole } from "@/contexts/auth";

import {
  useAdminOpportunitiesQuery,
  useAdminOverviewQuery,
  useAdminSettingsQuery,
  useAdminUsersQuery,
  useDeleteAdminOpportunityMutation,
  useDeleteAdminUserMutation,
  useUpdateAdminOpportunityStatusMutation,
  useUpdateAdminSettingMutation,
  useUpdateAdminUserRoleMutation,
} from "../hooks/use-admin";
import type { AdminSetting } from "../types/admin";
import { MetricsPanel } from "../components/metrics-panel";

type Tab = "users" | "opportunities" | "settings" | "metrics";

const ROLES: UserRole[] = ["WORKER", "RECRUITER", "ADMIN"];
const ROLE_LABELS: Record<UserRole, string> = {
  WORKER: "Trabalhador",
  RECRUITER: "Recrutador",
  ADMIN: "Administrador",
};

function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 flex items-center justify-center gap-4">
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Anterior
      </Button>
      <span className="text-sm text-muted-foreground">
        {page} / {totalPages}
      </span>
      <Button
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Próxima
      </Button>
    </div>
  );
}

export function AdminPage() {
  const { user: currentUser } = useAuth();
  const [tab, setTab] = useState<Tab>("users");

  usePageMeta({
    title: "Administração",
    description: "Governança de usuários, publicações e configurações do LIA.",
    path: "/admin",
    indexable: false,
  });
  const [userPage, setUserPage] = useState(1);
  const [userSearch, setUserSearch] = useState("");
  const [userRole, setUserRole] = useState<UserRole>();
  const [opportunityPage, setOpportunityPage] = useState(1);
  const [opportunitySearch, setOpportunitySearch] = useState("");
  const [opportunityStatus, setOpportunityStatus] = useState<
    "ACTIVE" | "CLOSED"
  >();

  const overview = useAdminOverviewQuery();
  const users = useAdminUsersQuery(userPage, userSearch, userRole);
  const opportunities = useAdminOpportunitiesQuery(
    opportunityPage,
    opportunitySearch,
    opportunityStatus,
  );
  const settings = useAdminSettingsQuery();

  const updateRole = useUpdateAdminUserRoleMutation();
  const deleteUser = useDeleteAdminUserMutation();
  const updateStatus = useUpdateAdminOpportunityStatusMutation();
  const deleteOpportunity = useDeleteAdminOpportunityMutation();
  const updateSetting = useUpdateAdminSettingMutation();

  async function mutate(action: () => Promise<unknown>, success: string, error: string) {
    try {
      await action();
      toast.success(success);
    } catch {
      toast.error(error);
    }
  }

  return (
    <>
      <div className="mx-auto max-w-5xl">
        <div className="screen-heading">
          <div>
            <span className="screen-eyebrow">GOVERNANÇA</span>
            <h1>Administração</h1>
            <p>
              Gerencie usuários, publicações e configurações da plataforma.
            </p>
          </div>
        </div>

        {overview.data && (
          <div className="employer-stats" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
            {[
              ["Usuários", overview.data.users],
              ["Publicações", overview.data.opportunities],
              ["Ativas", overview.data.activeOpportunities],
              ["Candidaturas", overview.data.applications],
              ["Avaliações", overview.data.reviews],
            ].map(([label, value]) => (
              <div className="side-stat-card" key={label}>
                <p className="stat-number">{value}</p>
                <p>{label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="filter-row type-tabs" role="group" aria-label="Seções da administração">
          {(
            [
              ["users", "Usuários"],
              ["opportunities", "Publicações"],
              ["settings", "Configurações"],
              ["metrics", "Indicadores"],
            ] as const
          ).map(([key, label]) => (
            <Button
              key={key}
              variant={tab === key ? "default" : "ghost"}
              size="sm"
              className={tab === key ? "type-tab-active" : "type-tab"}
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
            >
              {label}
            </Button>
          ))}
        </div>

        {tab === "users" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Input
                aria-label="Buscar usuários"
                placeholder="Buscar por nome ou e-mail"
                value={userSearch}
                onChange={(event) => {
                  setUserSearch(event.target.value);
                  setUserPage(1);
                }}
                className="sm:max-w-xs"
              />
              <select
                aria-label="Filtrar por papel"
                value={userRole ?? ""}
                onChange={(event) => {
                  setUserRole(event.target.value as UserRole | undefined);
                  setUserPage(1);
                }}
                className="h-9 rounded-xl border border-input bg-background px-3 text-sm"
              >
                <option value="">Todos os papéis</option>
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {ROLE_LABELS[role]}
                  </option>
                ))}
              </select>
            </div>

            {users.isPending && <LoadingState>Carregando usuários...</LoadingState>}

            {users.isError && (
              <ErrorState onRetry={() => users.refetch()}>
                Não foi possível carregar os usuários.
              </ErrorState>
            )}

            {users.data?.data.map((user) => {
              const isSelf = user.id === currentUser?.id;

              return (
                <Card key={user.id}>
                  <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-6">
                    <div>
                      <p className="font-medium">
                        {user.name}
                        {isSelf && " (você)"}
                      </p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {user._count.opportunities} publicações ·{" "}
                        {user._count.applications} candidaturas ·{" "}
                        {user._count.reviewsReceived} avaliações
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        aria-label={`Papel de ${user.name}`}
                        value={user.role}
                        disabled={updateRole.isPending || isSelf}
                        onChange={(event) =>
                          mutate(
                            () =>
                              updateRole.mutateAsync({
                                id: user.id,
                                role: event.target.value as UserRole,
                              }),
                            "Papel atualizado.",
                            "Não foi possível alterar o papel.",
                          )
                        }
                        className="h-9 rounded-xl border border-input bg-background px-3 text-sm"
                      >
                        {ROLES.map((role) => (
                          <option key={role} value={role}>
                            {ROLE_LABELS[role]}
                          </option>
                        ))}
                      </select>
                      <Button
                        size="xs"
                        variant="ghost"
                        disabled={deleteUser.isPending || isSelf}
                        onClick={() => {
                          if (
                            !window.confirm(
                              `Excluir o usuário "${user.name}"? Esta ação não pode ser desfeita.`,
                            )
                          ) {
                            return;
                          }

                          void mutate(
                            () => deleteUser.mutateAsync(user.id),
                            "Usuário excluído.",
                            "Não foi possível excluir o usuário.",
                          );
                        }}
                      >
                        Excluir
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <Pagination
              page={userPage}
              totalPages={users.data?.meta.totalPages ?? 1}
              onPageChange={setUserPage}
            />
          </div>
        )}

        {tab === "opportunities" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Input
                aria-label="Buscar publicações"
                placeholder="Buscar por título ou descrição"
                value={opportunitySearch}
                onChange={(event) => {
                  setOpportunitySearch(event.target.value);
                  setOpportunityPage(1);
                }}
                className="sm:max-w-xs"
              />
              <select
                aria-label="Filtrar por status"
                value={opportunityStatus ?? ""}
                onChange={(event) => {
                  setOpportunityStatus(
                    event.target.value as "ACTIVE" | "CLOSED" | undefined,
                  );
                  setOpportunityPage(1);
                }}
                className="h-9 rounded-xl border border-input bg-background px-3 text-sm"
              >
                <option value="">Todos os status</option>
                <option value="ACTIVE">Ativas</option>
                <option value="CLOSED">Encerradas</option>
              </select>
            </div>

            {opportunities.isPending && (
              <LoadingState>Carregando publicações...</LoadingState>
            )}

            {opportunities.isError && (
              <ErrorState onRetry={() => opportunities.refetch()}>
                Não foi possível carregar as publicações.
              </ErrorState>
            )}

            {opportunities.data?.data.map((opportunity) => (
              <Card key={opportunity.id}>
                <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-6">
                  <div>
                    <p className="font-medium">{opportunity.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {opportunity.author.name} ·{" "}
                      {opportunity.status === "ACTIVE" ? "Ativa" : "Encerrada"} ·{" "}
                      {opportunity._count.applications} interessado(s)
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="xs"
                      variant="outline"
                      disabled={updateStatus.isPending}
                      onClick={() =>
                        mutate(
                          () =>
                            updateStatus.mutateAsync({
                              id: opportunity.id,
                              status:
                                opportunity.status === "ACTIVE"
                                  ? "CLOSED"
                                  : "ACTIVE",
                            }),
                          "Status atualizado.",
                          "Não foi possível atualizar o status.",
                        )
                      }
                    >
                      {opportunity.status === "ACTIVE"
                        ? "Encerrar"
                        : "Reabrir"}
                    </Button>
                    <Button
                      size="xs"
                      variant="ghost"
                      disabled={deleteOpportunity.isPending}
                      onClick={() => {
                        if (
                          !window.confirm(
                            `Excluir a publicação "${opportunity.title}"? Esta ação não pode ser desfeita.`,
                          )
                        ) {
                          return;
                        }

                        void mutate(
                          () => deleteOpportunity.mutateAsync(opportunity.id),
                          "Publicação excluída.",
                          "Não foi possível excluir a publicação.",
                        );
                      }}
                    >
                      Excluir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Pagination
              page={opportunityPage}
              totalPages={opportunities.data?.meta.totalPages ?? 1}
              onPageChange={setOpportunityPage}
            />
          </div>
        )}

        {tab === "settings" && (
          <SettingsPanel settings={settings.data ?? []} mutation={updateSetting} />
        )}

        {tab === "metrics" && <MetricsPanel />}
      </div>
    </>
  );
}

type SettingMutation = ReturnType<typeof useUpdateAdminSettingMutation>;

function SettingsPanel({
  settings,
  mutation,
}: {
  settings: AdminSetting[];
  mutation: SettingMutation;
}) {
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  async function handleSave(setting: AdminSetting) {
    const value = drafts[setting.key] ?? setting.value;

    try {
      await mutation.mutateAsync({ key: setting.key, value });
      setDrafts((current) => ({ ...current, [setting.key]: value }));
      toast.success("Configuração salva.");
    } catch {
      toast.error("Não foi possível salvar a configuração.");
    }
  }

  return (
    <Card>
      <CardContent className="space-y-5 pt-6">
        {settings.map((setting) => (
          <div key={setting.key} className="space-y-2">
            <label htmlFor={setting.key} className="text-sm font-medium">
              {setting.key === "platformName"
                ? "Nome da plataforma"
                : setting.key === "supportEmail"
                  ? "E-mail de contato"
                  : "Modo de manutenção (true/false)"}
            </label>
            <div className="flex gap-2">
              <Input
                id={setting.key}
                value={drafts[setting.key] ?? setting.value}
                onChange={(event) =>
                  setDrafts((current) => ({
                    ...current,
                    [setting.key]: event.target.value,
                  }))
                }
              />
              <Button
                size="sm"
                disabled={mutation.isPending}
                onClick={() => handleSave(setting)}
              >
                Salvar
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
