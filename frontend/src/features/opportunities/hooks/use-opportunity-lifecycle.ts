import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  deleteOpportunity,
  updateOpportunity,
  updateOpportunityStatus,
  type UpdateOpportunityInput,
} from "../services/opportunities.service";
import { myOpportunitiesQueryKey } from "./use-my-opportunities-query";
import { opportunitiesQueryKey } from "./use-opportunities-query";

function invalidateOpportunityViews(
  queryClient: ReturnType<typeof useQueryClient>,
  id: string,
) {
  void queryClient.invalidateQueries({ queryKey: myOpportunitiesQueryKey });
  void queryClient.invalidateQueries({ queryKey: opportunitiesQueryKey });
  void queryClient.invalidateQueries({ queryKey: ["search", "opportunities"] });
  void queryClient.invalidateQueries({ queryKey: ["opportunity", id] });
}

export function useUpdateOpportunityMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateOpportunityInput) => updateOpportunity(id, input),
    onSuccess: () => {
      invalidateOpportunityViews(queryClient, id);
      toast.success("Oportunidade atualizada.");
    },
  });
}

export function useUpdateOpportunityStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "ACTIVE" | "CLOSED";
    }) => updateOpportunityStatus(id, status),
    onSuccess: (_data, variables) => {
      invalidateOpportunityViews(queryClient, variables.id);
      toast.success(
        variables.status === "ACTIVE"
          ? "Oportunidade reaberta."
          : "Oportunidade encerrada.",
      );
    },
  });
}

export function useDeleteOpportunityMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteOpportunity(id),
    onSuccess: (_data, id) => {
      invalidateOpportunityViews(queryClient, id);
      toast.success("Oportunidade removida do mural.");
    },
  });
}
