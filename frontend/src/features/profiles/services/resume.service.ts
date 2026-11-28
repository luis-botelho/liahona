import { downloadBlob } from "@/lib/download";
import { api } from "@/services/api";

function extractFilename(contentDisposition: string | undefined): string | null {
  if (!contentDisposition) return null;

  const match = /filename="?([^";]+)"?/.exec(contentDisposition);

  return match?.[1] ?? null;
}

export async function downloadResumePdf(opportunityId?: string): Promise<void> {
  const response = await api.get("/resume", {
    params: opportunityId ? { opportunityId } : undefined,
    responseType: "blob",
  });

  const filename =
    extractFilename(response.headers["content-disposition"]) ??
    "curriculo-lia.pdf";

  downloadBlob(response.data as Blob, filename);
}