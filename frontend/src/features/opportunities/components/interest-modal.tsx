import { useEffect, useId, useRef } from "react";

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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center"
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
        className="w-full max-w-md rounded-lg bg-card p-6 shadow-lg"
      >
        <h2 id={titleId} className="font-headline">
          Como você quer continuar?
        </h2>
        <p id={descriptionId} className="mt-1 font-body text-body-md text-muted-foreground">
          {opportunityTitle}
        </p>

        <div className="mt-6 grid gap-3">
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsApp}
              className="min-h-16 rounded-md border border-border p-4 text-left transition-colors hover:bg-accent"
            >
              <strong className="block font-title text-title-md font-semibold text-foreground">
                Chamar no WhatsApp
              </strong>
              <span className="mt-1 block font-body text-body-md text-muted-foreground">
                Fale diretamente com o contratante. Você não precisa criar uma
                conta.
              </span>
            </a>
          ) : (
            <p className="rounded-md border border-border p-4 font-body text-body-md text-muted-foreground">
              Contato pelo WhatsApp não disponível para esta oportunidade.
            </p>
          )}

          <button
            type="button"
            onClick={onLia}
            className="min-h-16 rounded-md border border-border p-4 text-left transition-colors hover:bg-accent"
          >
            <strong className="block font-title text-title-md font-semibold text-foreground">
              {isAuthenticated ? "Candidatar-se pelo LIA" : "Entrar ou criar conta"}
            </strong>
            <span className="mt-1 block font-body text-body-md text-muted-foreground">
              Use seu perfil profissional, acompanhe sua candidatura e receba
              oportunidades compatíveis.
            </span>
          </button>
        </div>

        <div className="mt-6 flex justify-end">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Fechar
          </Button>
        </div>
      </div>
    </div>
  );
}
