import { useEffect, useId, useRef } from "react";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";

interface InterestModalProps {
  opportunityTitle: string;
  whatsappHref: string | null;
  isAuthenticated: boolean;
  onWhatsApp: () => void;
  onLia: () => void;
  onClose: () => void;
}

export function InterestModal({
  opportunityTitle,
  whatsappHref,
  isAuthenticated,
  onWhatsApp,
  onLia,
  onClose,
}: InterestModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    dialogRef.current
      ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
      ?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, []);

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="detail-modal"
      >
        <span className="modal-mark" aria-hidden="true">
          <span className="company-mark peach">
            <Sparkles size={18} />
          </span>
        </span>
        <span className="screen-eyebrow">PRÓXIMO PASSO</span>
        <h2 id={titleId}>Como você quer continuar?</h2>
        <p id={descriptionId} className="modal-company">
          {opportunityTitle}
        </p>

        <div className="modal-rule" />

        <h3>Opções de contato</h3>
        <p className="modal-description">
          Escolha falar diretamente com o contratante, quando houver
          consentimento, ou registrar seu interesse no LIA.
        </p>

        <div className="modal-tags">
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsApp}
              className="button button-outline"
            >
              <MessageCircle size={15} aria-hidden="true" />
              Chamar no WhatsApp
            </a>
          ) : (
            <p className="modal-disclaimer">
              Contato pelo WhatsApp não disponível para esta oportunidade.
            </p>
          )}

          <Button className="modal-cta" onClick={onLia}>
            {isAuthenticated ? "Candidatar-se pelo LIA" : "Entrar ou criar conta"}
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>

        <p className="modal-description">
          {isAuthenticated
            ? "Use seu perfil profissional, acompanhe sua candidatura e receba oportunidades compatíveis."
            : "Entre ou crie sua conta para usar seu perfil profissional e acompanhar sua candidatura."}
        </p>

        <div className="modal-rule" />

        <p className="modal-disclaimer">
          <ShieldCheck size={13} aria-hidden="true" /> O WhatsApp é exibido
          somente quando o contratante autorizou esse contato. Os dados de
          quem se candidata são compartilhados apenas com o contratante desta
          oportunidade.
        </p>

        <button
          type="button"
          className="modal-close"
          aria-label="Fechar"
          onClick={onClose}
        >
          <X size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
