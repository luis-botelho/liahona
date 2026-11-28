import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { safeHttpUrl } from "@/lib/safe-url";

import { useUpdateAvatarMutation } from "../hooks/use-avatar";

interface AvatarPanelProps {
  avatarUrl?: string | null;
  onUpdated: () => Promise<void>;
}

export function AvatarPanel({ avatarUrl, onUpdated }: AvatarPanelProps) {
  const mutation = useUpdateAvatarMutation();
  const [draft, setDraft] = useState<string>();
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const value = draft ?? avatarUrl ?? "";
  const changed = draft !== undefined && draft.trim() !== (avatarUrl ?? "");
  const previewUrl = safeHttpUrl(value);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = value.trim();

    if (normalized && !safeHttpUrl(normalized)) {
      setFeedback({
        type: "error",
        message: "Informe uma URL de imagem http(s) válida, sem credenciais.",
      });
      return;
    }

    setFeedback(null);

    try {
      await mutation.mutateAsync(normalized || null);
      setDraft(undefined);
      await onUpdated();
      const message = normalized
        ? "Foto de perfil atualizada."
        : "Foto removida.";
      setFeedback({ type: "success", message });
      toast.success(message);
    } catch {
      const message = "Não foi possível salvar. Informe uma URL http(s) válida.";
      setFeedback({ type: "error", message });
      toast.error(message);
    }
  }

  return (
    <form
      onSubmit={handleSave}
      className="flex flex-wrap items-center gap-4 rounded-2xl border bg-secondary/40 p-4"
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-xl font-semibold text-primary">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Prévia da foto de perfil"
            className="h-full w-full object-cover"
          />
        ) : (
          "LIA"
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <label htmlFor="avatarUrl" className="text-sm font-medium">
          Foto de perfil
        </label>
        <div className="flex gap-2">
          <Input
            id="avatarUrl"
            type="url"
            placeholder="https://exemplo.com/minha-foto.jpg"
            value={value}
            aria-invalid={feedback?.type === "error"}
            aria-describedby="avatarUrl-hint"
            onChange={(event) => {
              setDraft(event.target.value);
              if (feedback) setFeedback(null);
            }}
          />
          <Button
            type="submit"
            size="sm"
            disabled={mutation.isPending || !changed}
          >
            {mutation.isPending ? "Salvando..." : "Salvar"}
          </Button>
        </div>
        <p id="avatarUrl-hint" className="text-xs text-muted-foreground">
          Informe a URL de uma imagem http(s). Deixe em branco para remover.
        </p>
        {feedback && (
          <p
            role={feedback.type === "success" ? "status" : "alert"}
            className={
              feedback.type === "success"
                ? "text-sm text-emerald-600 dark:text-emerald-400"
                : "text-sm text-destructive"
            }
          >
            {feedback.message}
          </p>
        )}
      </div>
    </form>
  );
}
