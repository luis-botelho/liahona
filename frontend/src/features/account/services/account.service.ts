import { downloadBlob } from "@/lib/download";
import { api } from "@/services/api";

interface ApiResponse<T> {
  success: true;
  data: T;
}

export async function exportMyData(): Promise<void> {
  const response = await api.get<ApiResponse<Record<string, unknown>>>(
    "/account/data",
  );

  const blob = new Blob([JSON.stringify(response.data.data, null, 2)], {
    type: "application/json",
  });

  downloadBlob(blob, "meus-dados-lia.json");
}

export async function deleteMyAccount(): Promise<void> {
  await api.post("/account/delete");
}