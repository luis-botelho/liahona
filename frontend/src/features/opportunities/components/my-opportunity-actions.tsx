import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  useDeleteOpportunityMutation,
  useUpdateOpportunityStatusMutation,
} from "../hooks/use-opportunity-lifecycle";
import type { Opportunity } from "../types/opportunity";

interface MyOpportunityActionsProps {
  opportunity: Opportunity;
  showApplications?: boolean;
}

export function MyOpportunityActions({
  opportunity,
  showApplications = false,
}: MyOpportunityActionsProps) {
  const navigate = useNavigate();
  const statusMutation = useUpdateOpportunityStatusMutation();
  const deleteMutation = useDeleteOpportunityMutation();

  async function handleDelete() {
    if (
      !window.confirm(
        `Remover "${opportunity.title}" do mural? As candidaturas serão preservadas.`,
      )
    ) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(opportunity.id);
    } catch {
      // O hook já exibe o erro.
    }
  }

  async function handleToggleStatus() {
    try {
      await statusMutation.mutateAsync({
        id: opportunity.id,
        status: opportunity.status === "ACTIVE" ? "CLOSED" : "ACTIVE",
      });
    } catch {
      // O hook já exibe o erro.
    }
  }

  return (
    <div
      className="candidate-actions"
      role="group"
      aria-label="Ações da sua oportunidade"
    >
      {showApplications && opportunity.status === "ACTIVE" && (
        <Button
          size="xs"
          variant="outline"
          onClick={() =>
            navigate(`/opportunities/${opportunity.id}/applications`)
          }
        >
          Interessados
          <ArrowRight size={13} aria-hidden="true" />
        </Button>
      )}
      <Button
        size="xs"
        variant="outline"
        onClick={() => navigate(`/opportunities/${opportunity.id}/edit`)}
      >
        Editar
      </Button>
      <Button
        size="xs"
        variant="ghost"
        disabled={statusMutation.isPending}
        onClick={handleToggleStatus}
      >
        {opportunity.status === "ACTIVE" ? "Encerrar" : "Reabrir"}
      </Button>
      <Button
        size="xs"
        variant="ghost"
        disabled={deleteMutation.isPending}
        onClick={handleDelete}
      >
        Remover
      </Button>
    </div>
  );
}
