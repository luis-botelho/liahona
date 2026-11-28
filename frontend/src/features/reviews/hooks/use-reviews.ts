import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createReview,
  listMyReviews,
  listReviews,
} from "../services/reviews.service";
import type { CreateReviewInput } from "../types/review";

export const myReviewsQueryKey = ["reviews", "mine"] as const;

export function useMyReviewsQuery() {
  return useQuery({
    queryKey: myReviewsQueryKey,
    queryFn: listMyReviews,
  });
}

export function useReviewsQuery(userId: string | undefined) {
  return useQuery({
    queryKey: ["reviews", userId],
    queryFn: () => listReviews(userId as string),
    enabled: Boolean(userId),
  });
}

export function useCreateReviewMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateReviewInput) => createReview(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["reviews"] });
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
