import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  useNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
} from "../hooks/use-notifications";

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl bg-secondary/40 px-4 py-3">
      <span>
        <span className="block text-sm font-medium">{label}</span>
        <span className="mt-1 block text-xs text-muted-foreground">
          {description}
        </span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 h-4 w-4 accent-primary"
      />
    </label>
  );
}

export function NotificationPreferencesPanel() {
  const preferences = useNotificationPreferencesQuery(true);
  const update = useUpdateNotificationPreferencesMutation();
  const [emailOverride, setEmailOverride] = useState<boolean>();
  const [whatsappOverride, setWhatsappOverride] = useState<boolean>();

  const saved = preferences.data;
  const notifyByEmail = emailOverride ?? saved?.notifyByEmail ?? true;
  const notifyByWhatsapp = whatsappOverride ?? saved?.notifyByWhatsapp ?? false;

  async function handleSave() {
    try {
      await update.mutateAsync({ notifyByEmail, notifyByWhatsapp });
      setEmailOverride(undefined);
      setWhatsappOverride(undefined);
      toast.success("Preferências salvas.");
    } catch {
      toast.error("Não foi possível salvar as preferências.");
    }
  }

  const changed = Boolean(
    saved &&
      (saved.notifyByEmail !== notifyByEmail ||
        saved.notifyByWhatsapp !== notifyByWhatsapp),
  );

  return (
    <div className="space-y-3">
      <ToggleRow
        label="Notificações por e-mail"
        description="Receba atualizações importantes no seu e-mail cadastrado."
        checked={notifyByEmail}
        onChange={setEmailOverride}
      />
      <ToggleRow
        label="Avisos pelo WhatsApp"
        description="Permite que o LIA envie vagas compatíveis e avisos pelo WhatsApp."
        checked={notifyByWhatsapp}
        onChange={setWhatsappOverride}
      />
      <Button
        size="sm"
        disabled={update.isPending || !changed || preferences.isPending}
        onClick={handleSave}
      >
        {update.isPending ? "Salvando..." : "Salvar preferências"}
      </Button>
    </div>
  );
}
