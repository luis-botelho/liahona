export interface RecruiterProfile {
  id: string;
  userId: string;
  organizationName: string;
  whatsapp: string | null;
  whatsappOptIn: boolean;
  city: string | null;
  neighborhood: string | null;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RecruiterProfileInput {
  organizationName?: string;
  whatsapp?: string;
  whatsappOptIn?: boolean;
  city?: string;
  neighborhood?: string;
  description?: string;
}