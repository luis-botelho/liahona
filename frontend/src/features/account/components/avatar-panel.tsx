import { useState } from "react";
import { Check, ImagePlus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { safeHttpUrl } from "@/lib/safe-url";

import { useUpdateAvatarMutation } from "../hooks/use-avatar";

interface AvatarPanelProps {
  avatarUrl?: string | null;
  onUpdated: () => Promise<void>;
  name?: string;
  company?: boolean;
}

function getInitials(name?: string) {
  return (
    name
      ?.split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "LIA"
  );
}

export function AvatarPanel({
  avatarUrl,
  onUpdated,
  name,
  company = false,
}: AvatarPanelProps) {
  const mutation = useUpdateAvatarMutation();
  const [draft, setDraft] = useState<string>();
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const value = draft ?? avatarUrl ?? "";
  const changed = draft !== undefined && draft.trim() !== (avatarUrl ?? "");
  const previewUrl = safeHttpUrl(value);

  async function handleSave() {
    if (!changed || mutation.isPending) return;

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
    <div>
      <div className="profile-identity">
        <div
          className={`profile-avatar-large${company ? " avatar-company" : ""}`}
        >
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Prévia da foto de perfil"
              style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
            />
          ) : (
            <span aria-hidden="true">{getInitials(name)}</span>
          )}
        </div>
        <div>
          <strong>{company ? "Identidade da empresa" : "Sua identidade"}</strong>
          <span>
            {company
              ? "A imagem aparece ao lado das informações do seu negócio."
              : "Seu nome e sua foto aparecem para contratantes quando você demonstra interesse."}
          </span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="avatarUrl">
          Foto de perfil <small>opcional</small>
        </label>
        <div className="auth-input">
          <ImagePlus size={16} aria-hidden="true" />
          <Input
            id="avatarUrl"
            type="url"
            placeholder="https://exemplo.com/minha-foto.jpg"
            value={value}
            aria-invalid={feedback?.type === "error"}
            aria-describedby={feedback ? "avatarUrl-feedback" : "avatarUrl-hint"}
            onChange={(event) => {
              setDraft(event.target.value);
              if (feedback) setFeedback(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                void handleSave();
              }
            }}
          />
        </div>
        <small id="avatarUrl-hint">
          Informe a URL de uma imagem http(s). Deixe em branco para remover.
        </small>
      </div>

      {feedback && (
        <div
          id="avatarUrl-feedback"
          role={feedback.type === "success" ? "status" : "alert"}
          aria-live={feedback.type === "success" ? "polite" : "assertive"}
          className={feedback.type === "success" ? "form-feedback" : "text-sm text-destructive"}
        >
          {feedback.type === "success" && <Check size={15} aria-hidden="true" />}
          {feedback.message}
        </div>
      )}

      <div className="form-submit-row">
        <span>
          {mutation.isPending
            ? "Atualizando imagem..."
            : changed
              ? "Revise a URL antes de salvar."
              : "Nenhuma alteração pendente."}
        </span>
        <Button
          type="button"
          disabled={mutation.isPending || !changed}
          onClick={() => void handleSave()}
        >
          {mutation.isPending ? "Salvando..." : "Salvar foto"}
        </Button>
      </div>
    </div>
  );
}
