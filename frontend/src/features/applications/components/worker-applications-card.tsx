import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock3, MapPin } from "lucide-react";
import { toast } from "sonner";

import { ReviewForm } from "@/features/reviews/components/review-form";

import { useWithdrawApplicationMutation } from "../hooks/use-applications";
import type { WorkerApplication } from "../types/application";
import { ApplicationStatusBadge } from "./application-status-badge";

interface WorkerApplicationsCardProps {
  applications: WorkerApplication[];
}

const MARK_TONES = ["sage", "peach", "blue", "lilac", "rose"];
const CAN_WITHDRAW_STATUSES = new Set(["APPLIED", "REVIEWING", "INTERVIEW"]);

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("pt-BR");
}

function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function WorkerApplicationsCard({
  applications,
}: WorkerApplicationsCardProps) {
  const withdrawMutation = useWithdrawApplicationMutation();
  const [reviewed, setReviewed] = useState<Set<string>>(new Set());

  async function handleWithdraw(id: string) {
    try {
      await withdrawMutation.mutateAsync(id);
      toast.success("Candidatura retirada.");
    } catch {
      toast.error("Não foi possível retirar a candidatura. Tente novamente.");
    }
  }

  return (
    <div className="application-list">
      {withdrawMutation.isPending && (
        <span className="sr-only" role="status">
          Retirando candidatura...
        </span>
      )}

      {applications.map((application, index) => {
        const { opportunity } = application;

        return (
          <article className="application-card" key={application.id}>
            <span
              className={`company-mark ${MARK_TONES[index % MARK_TONES.length]}`}
              aria-hidden="true"
            >
              {initials(opportunity.author.name)}
            </span>
            <div className="application-main">
              <Link
                to={`/opportunities/${opportunity.id}`}
                className="mini-opportunity-title"
              >
                {opportunity.title}
              </Link>
              <span className="mini-company">{opportunity.author.name}</span>
              <span className="mini-location">
                <MapPin size={13} aria-hidden="true" />
                {opportunity.type === "SERVICE" ? "Serviço" : "Vaga"}
                {" · "}
                {opportunity.location ?? "Local não informado"}
                {opportunity.category ? ` · ${opportunity.category}` : ""}
              </span>
              <span className="application-date">
                <Clock3 size={13} aria-hidden="true" />
                Enviada {formatDate(application.createdAt)}
              </span>

              {CAN_WITHDRAW_STATUSES.has(application.status) && (
                <button
                  type="button"
                  className="text-action"
                  disabled={withdrawMutation.isPending}
                  onClick={() => {
                    if (
                      !window.confirm(
                        `Retirar sua candidatura para "${opportunity.title}"?`,
                      )
                    ) {
                      return;
                    }

                    void handleWithdraw(application.id);
                  }}
                >
                  Retirar candidatura
                </button>
              )}

              {application.status === "APPROVED" &&
                !reviewed.has(application.id) && (
                  <ReviewForm
                    targetId={opportunity.author.id}
                    targetName={opportunity.author.name}
                    opportunityId={opportunity.id}
                    opportunityTitle={opportunity.title}
                    onDone={() =>
                      setReviewed((current) => new Set(current).add(application.id))
                    }
                  />
                )}
            </div>
            <ApplicationStatusBadge status={application.status} />
            <Link
              to={`/opportunities/${opportunity.id}`}
              className="mini-arrow"
              aria-label={`Ver ${opportunity.title}`}
            >
              <ChevronRight size={17} aria-hidden="true" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
