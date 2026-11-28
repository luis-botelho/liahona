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
  avatarUrl: string | null;
  role: "WORKER" | "RECRUITER" | "ADMIN";
  createdAt: string;
  workerProfile: {
    professionalTitle: string | null;
    city: string | null;
    neighborhood: string | null;
    bio: string | null;
    skills: string[];
    interests: string[];
    availability: string | null;
    whatsapp: string | null;
    whatsappOptIn?: boolean;
  } | null;
  recruiterProfile: {
    organizationName: string;
    city: string | null;
    neighborhood: string | null;
    description: string | null;
    whatsapp?: string | null;
    whatsappOptIn?: boolean;
  } | null;
}
