import { api } from "@/services/api";

import type {
  CreateReviewInput,
  PublicUser,
  Review,
  ReviewListResponse,
} from "../types/review";

interface ApiResponse<T> {
  success: true;
  data: T;
  summary?: ReviewListResponse["summary"];
}

export async function listReviews(userId: string): Promise<ReviewListResponse> {
  const response = await api.get<ApiResponse<Review[]>>(
    `/reviews?userId=${encodeURIComponent(userId)}`,
  );

  return {
    data: response.data.data,
    summary: response.data.summary ?? { count: 0, average: 0 },
  };
}

export async function listMyReviews(): Promise<ReviewListResponse> {
  const response = await api.get<ApiResponse<Review[]>>("/reviews/mine");

  return {
    data: response.data.data,
    summary: response.data.summary ?? { count: 0, average: 0 },
  };
}

export async function createReview(input: CreateReviewInput) {
  const response = await api.post<ApiResponse<Review>>("/reviews", input);
  return response.data.data;
}

export async function deleteReview(id: string) {
  await api.delete(`/reviews/${id}`);
}

export async function getPublicUser(id: string): Promise<PublicUser> {
  const response = await api.get<ApiResponse<PublicUser>>(
    `/users/${encodeURIComponent(id)}`,
  );
  return response.data.data;
}
