import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useUpdateAvatarMutation } from "../hooks/use-avatar";

interface AvatarPanelProps {
  avatarUrl?: string | null;
  onUpdated: () => Promise<void>;
}

export function AvatarPanel({ avatarUrl, onUpdated }: AvatarPanelProps) {
  const mutation = useUpdateAvatarMutation();
  const [draft, setDraft] = useState<string>();
  const value = draft ?? avatarUrl ?? "";
  const changed = draft !== undefined && draft.trim() !== (avatarUrl ?? "");

  async function handleSave() {
    const normalized = value.trim();

    try {
      await mutation.mutateAsync(normalized || null);
      setDraft(undefined);
      await onUpdated();
      toast.success(normalized ? "Foto de perfil atualizada." : "Foto removida.");
    } catch {
      toast.error(
        "Não foi possível salvar. Informe uma URL http(s) válida.",
      );
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border bg-secondary/40 p-4">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-xl font-semibold text-primary">
        {value ? (
          <img src={value} alt="Prévia da foto de perfil" className="h-full w-full object-cover" />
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
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button
            size="sm"
            disabled={mutation.isPending || !changed}
            onClick={handleSave}
          >
            {mutation.isPending ? "Salvando..." : "Salvar"}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Informe a URL de uma imagem http(s). Deixe em branco para remover.
        </p>
      </div>
    </div>
  );
}
