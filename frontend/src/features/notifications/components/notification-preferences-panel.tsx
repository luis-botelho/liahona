import { useState } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";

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
    <label className="toggle-setting">
      <span>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <i aria-hidden="true" />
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

  if (preferences.isPending) {
    return (
      <div className="empty-screen" role="status">
        Carregando preferências de notificação...
      </div>
    );
  }

  if (preferences.isError) {
    return (
      <div className="empty-screen" role="alert">
        <h3>Não foi possível carregar suas preferências.</h3>
        <p>Sua conexão oscilou ou o servidor demorou para responder.</p>
        <button
          type="button"
          className="button button-outline"
          onClick={() => preferences.refetch()}
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <section className="screen-panel">
      <div className="panel-heading">
        <div>
          <h2>Preferências de notificação</h2>
          <p>Escolha como você quer receber os avisos do LIA.</p>
        </div>
      </div>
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
      <div className="profile-save-row">
        <span aria-live="polite">
          {update.isPending
            ? "Salvando preferências..."
            : changed
              ? "Você tem alterações não salvas."
              : "Preferências salvas."}
        </span>
        <button
          type="button"
          className="button button-dark"
          disabled={update.isPending || !changed}
          onClick={handleSave}
        >
          {update.isPending ? "Salvando..." : "Salvar preferências"}
          <Check size={14} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
