import { api } from "@/services/api";

export async function updateAvatarUrl(avatarUrl: string | null) {
  const response = await api.put<{
    success: true;
    data: { avatarUrl: string | null };
  }>("/account/avatar", { avatarUrl });
  return response.data.data.avatarUrl;
}
