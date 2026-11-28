import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Download, ShieldCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useRecruiterProfileQuery } from "@/features/profiles/hooks/use-recruiter-profile";
import { useWorkerProfileQuery } from "@/features/profiles/hooks/use-worker-profile";

import {
  useDeleteMyAccountMutation,
  useExportMyDataMutation,
} from "../hooks/use-account";

function ConsentRow({
  label,
  hint,
  enabled,
}: {
  label: string;
  hint: string;
  enabled: boolean;
}) {
  return (
    <div className="toggle-setting">
      <span>
        <strong>{label}</strong>
        <small>{hint}</small>
      </span>
      <input
        type="checkbox"
        checked={enabled}
        readOnly
        disabled
        aria-label={`${label}: ${enabled ? "ativo" : "desativado"}`}
      />
      <i aria-hidden="true" />
    </div>
  );
}

export function PrivacyPanel() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const exportData = useExportMyDataMutation();
  const deleteAccount = useDeleteMyAccountMutation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [confirmError, setConfirmError] = useState<string | null>(null);

  const isWorker = user?.role === "WORKER";
  const isRecruiter = user?.role === "RECRUITER";
  const canDeleteAccount = user?.role !== "ADMIN";
  const workerProfile = useWorkerProfileQuery(isWorker);
  const recruiterProfile = useRecruiterProfileQuery(isRecruiter);

  const workerConsents =
    isWorker && workerProfile.isSuccess ? workerProfile.data.profile : null;
  const recruiterConsents =
    isRecruiter && recruiterProfile.isSuccess ? recruiterProfile.data : null;

  async function handleExport() {
    try {
      await exportData.mutateAsync();
      toast.success("Seus dados estão sendo baixados.");
    } catch {
      toast.error("Não foi possível exportar seus dados.");
    }
  }

  async function handleDelete() {
    if (confirmText.trim() !== "EXCLUIR") {
      const message = "Digite EXCLUIR para confirmar a exclusão.";
      setConfirmError(message);
      toast.error(message);
      return;
    }

    setConfirmError(null);

    try {
      await deleteAccount.mutateAsync();
      toast.success("Sua conta e seus dados foram removidos.");
      await logout();
      navigate("/");
    } catch {
      toast.error("Não foi possível excluir sua conta.");
    }
  }

  return (
    <section className="screen-panel" id="privacy-lgpd">
      <div className="panel-heading">
        <div>
          <h2>Seus dados (LGPD)</h2>
          <p>Você controla os seus dados, sem pedir para terceiros.</p>
        </div>
        <span className="privacy-icon"><ShieldCheck size={17} aria-hidden="true" /></span>
      </div>

      <div className="inline-information">
        <span><ShieldCheck size={15} aria-hidden="true" /></span>
        <p>
          Consulte, exporte ou apague tudo de forma direta. Suas permissões
          podem ser alteradas a qualquer momento no seu perfil.
        </p>
      </div>

      {(workerConsents || recruiterConsents) && (
        <div style={{ marginTop: 13 }}>
          <h3 style={{ margin: "0 0 6px", color: "#365652", fontSize: 12 }}>Consentimentos</h3>
          <ConsentRow
            label="Compartilhar meu WhatsApp"
            hint="O contato só aparece com sua autorização no perfil."
            enabled={Boolean(
              workerConsents?.whatsappOptIn ?? recruiterConsents?.whatsappOptIn,
            )}
          />
          {workerConsents && (
            <ConsentRow
              label="Permitir que recrutadores encontrem meu perfil"
              hint="Seus dados só aparecem conforme a sua escolha."
              enabled={Boolean(workerConsents.discoverableByRecruiters)}
            />
          )}
        </div>
      )}

      <div style={{ marginTop: 13 }}>
        <h3 style={{ margin: "0 0 6px", color: "#365652", fontSize: 12 }}>
          Consulta e portabilidade
        </h3>
        <p className="privacy-panel-hint">
          Baixe uma cópia em JSON com o seu perfil, suas candidaturas e, se
          houver, seus cursos e certificados.
        </p>
        <div className="form-submit-row">
          <span aria-live="polite">
            {exportData.isPending ? "Preparando download..." : "Download em JSON."}
          </span>
          <Button variant="outline" disabled={exportData.isPending} onClick={handleExport}>
            <Download size={14} aria-hidden="true" />
            {exportData.isPending ? "Preparando..." : "Exportar meus dados"}
          </Button>
        </div>
      </div>

      {canDeleteAccount && (
        <div style={{ marginTop: 13 }}>
          <h3 style={{ margin: "0 0 6px", color: "#ba1a1a", fontSize: 12 }}>
            Excluir minha conta
          </h3>
          <p className="privacy-panel-hint">
            Remove definitivamente sua conta, perfil, candidaturas e, se você for
            recrutador, as oportunidades publicadas. Fora do sistema, eliminamos
            o que pudermos dos seus registros segundo a LGPD.
          </p>

          {!confirmOpen ? (
            <Button variant="outline" onClick={() => setConfirmOpen(true)}>
              <Trash2 size={14} aria-hidden="true" />
              Solicitar exclusão da conta
            </Button>
          ) : (
            <div className="field">
              <label htmlFor="deleteConfirm">Confirme digitando EXCLUIR</label>
              <Input
                id="deleteConfirm"
                value={confirmText}
                aria-invalid={Boolean(confirmError)}
                aria-describedby={
                  confirmError ? "deleteConfirm-error" : "deleteConfirm-hint"
                }
                onChange={(event) => {
                  setConfirmText(event.target.value);
                  if (confirmError) setConfirmError(null);
                }}
                placeholder="Digite EXCLUIR para confirmar"
              />
              <small id="deleteConfirm-hint">Esta ação é permanente e não pode ser desfeita.</small>
              {confirmError && (
                <p id="deleteConfirm-error" role="alert" className="text-sm text-destructive">
                  {confirmError}
                </p>
              )}
              <div className="form-submit-row">
                <span aria-live="polite">
                  {deleteAccount.isPending ? "Excluindo seus dados..." : "Confirme para continuar."}
                </span>
                <div style={{ display: "flex", gap: 9 }}>
                  <Button
                    variant="destructive"
                    disabled={deleteAccount.isPending}
                    onClick={handleDelete}
                  >
                    {deleteAccount.isPending ? "Excluindo..." : "Excluir definitivamente"}
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setConfirmOpen(false);
                      setConfirmText("");
                      setConfirmError(null);
                    }}
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {!canDeleteAccount && (
        <p className="inline-information" style={{ marginTop: 13 }}>
          Contas de administração são removidas apenas pelo fluxo de governança,
          para preservar o acesso responsável à plataforma.
        </p>
      )}
    </section>
  );
}
