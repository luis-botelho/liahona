import { useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Search } from "lucide-react";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  APPLICATION_STATUS_LABELS,
  type ApplicationStatus,
} from "../types/application";
import { useMyApplicationsQuery } from "../hooks/use-applications";
import { WorkerApplicationsCard } from "../components/worker-applications-card";

type StatusFilter = ApplicationStatus | "Todas";

const NO_APPLICATIONS: never[] = [];

export function MyApplicationsPage() {
  const { user } = useAuth();
  const applications = useMyApplicationsQuery();
  const [filter, setFilter] = useState<StatusFilter>("Todas");

  usePageMeta({
    title: "Minhas candidaturas",
    description: "Acompanhe o andamento das oportunidades que você procurou.",
    path: "/applications",
    indexable: false,
  });

  const items = applications.data ?? NO_APPLICATIONS;

  const availableStatuses = useMemo(() => {
    const present = new Set(items.map((application) => application.status));

    return (Object.keys(APPLICATION_STATUS_LABELS) as ApplicationStatus[]).filter(
      (status) => present.has(status),
    );
  }, [items]);

  const filtered = useMemo(
    () =>
      filter === "Todas"
        ? items
        : items.filter((application) => application.status === filter),
    [filter, items],
  );

  const total = items.length;
  const reviewing = items.filter(
    (application) =>
      application.status === "REVIEWING" ||
      application.status === "INTERVIEW",
  ).length;
  const applied = items.filter(
    (application) => application.status === "APPLIED",
  ).length;

  if (!user) return null;

  if (user.role !== "WORKER") {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">ACOMPANHAMENTO</span>
          <h1>Minhas candidaturas</h1>
          <p>Acompanhe por aqui os caminhos que você começou.</p>
        </div>
        <Link className="button button-dark" to="/search">
          Explorar oportunidades <Search size={15} aria-hidden="true" />
        </Link>
      </div>

      {applications.isPending && (
        <div className="empty-screen" role="status">
          <BriefcaseBusiness size={21} aria-hidden="true" />
          <h3>Carregando candidaturas...</h3>
          <p>Buscando o histórico das suas candidaturas.</p>
        </div>
      )}

      {applications.isError && (
        <div className="empty-screen" role="alert">
          <BriefcaseBusiness size={21} aria-hidden="true" />
          <h3>Não foi possível carregar suas candidaturas.</h3>
          <p>Sua conexão oscilou ou o servidor demorou para responder.</p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => applications.refetch()}
          >
            Tentar novamente
          </button>
        </div>
      )}

      {applications.isSuccess && (
        <>
          <div className="application-summary">
            <div>
              <span className="summary-dot summary-dot-blue" aria-hidden="true" />
              <strong>{total}</strong>
              <span>no total</span>
            </div>
            <div>
              <span className="summary-dot summary-dot-gold" aria-hidden="true" />
              <strong>{reviewing}</strong>
              <span>em análise</span>
            </div>
            <div>
              <span className="summary-dot summary-dot-green" aria-hidden="true" />
              <strong>{applied}</strong>
              <span>interesse enviado</span>
            </div>
          </div>

          {total === 0 ? (
            <div className="empty-screen">
              <BriefcaseBusiness size={21} aria-hidden="true" />
              <h3>Você ainda não se candidatou a nenhuma oportunidade.</h3>
              <p>
                Explore o Radar de oportunidades e demonstre interesse naquelas
                que combinam com você.
              </p>
              <Link className="button button-dark" to="/search">
                Explorar oportunidades{" "}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <>
              <div className="application-filter-row">
                <div className="type-tabs" role="group" aria-label="Filtrar candidaturas">
                  {(["Todas", ...availableStatuses] as StatusFilter[]).map(
                    (status) => (
                      <button
                        key={status}
                        type="button"
                        className={`type-tab ${filter === status ? "type-tab-active" : ""}`}
                        aria-pressed={filter === status}
                        onClick={() => setFilter(status)}
                      >
                        {status === "Todas" ? "Todas" : APPLICATION_STATUS_LABELS[status]}
                      </button>
                    ),
                  )}
                </div>
                <span className="results-count" aria-live="polite">
                  {filtered.length} {filtered.length === 1 ? "registro" : "registros"}
                </span>
              </div>

              {filtered.length === 0 ? (
                <div className="empty-screen">
                  <Search size={21} aria-hidden="true" />
                  <h3>Nenhuma candidatura com esse filtro.</h3>
                  <p>Escolha outro status para ver suas candidaturas.</p>
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() => setFilter("Todas")}
                  >
                    Ver todas
                  </button>
                </div>
              ) : (
                <WorkerApplicationsCard applications={filtered} />
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
