export interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  author: { id: string; name: string };
  opportunity: { id: string; title: string };
}

export interface ReviewSummary {
  count: number;
  average: number;
}

export interface ReviewListResponse {
  data: Review[];
  summary: ReviewSummary;
}

export interface CreateReviewInput {
  targetId: string;
  opportunityId: string;
  rating: number;
  comment: string;
}

export interface PublicUser {
  id: string;
  name: string;
  role: "WORKER" | "RECRUITER";
  createdAt: string;
  workerProfile: {
    professionalTitle: string | null;
    city: string | null;
    skills: string[];
  } | null;
  recruiterProfile: {
    organizationName: string;
    city: string | null;
  } | null;
}
