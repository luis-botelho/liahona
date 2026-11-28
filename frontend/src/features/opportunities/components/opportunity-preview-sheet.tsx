import { useEffect, useId, useRef } from "react";
import { ArrowRight, Clock3, MapPin, X } from "lucide-react";
import { Link } from "react-router-dom";

import { ErrorState, LoadingState } from "@/components/ui/query-state";

import { useOpportunityQuery } from "../hooks/use-opportunity-query";
import {
  opportunityMark,
  opportunityTone,
} from "../lib/visual-marks";
import { relativeDay } from "../lib/relative-time";

interface OpportunityPreviewSheetProps {
  opportunityId: string;
  onClose: () => void;
}

/**
 * Prévia em bottom sheet usada no mural mobile.
 * Os dados vêm de `GET /opportunities/:id`; a ação de interesse continua
 * exclusivamente na página de detalhe.
 */
export function OpportunityPreviewSheet({
  opportunityId,
  onClose,
}: OpportunityPreviewSheetProps) {
  const query = useOpportunityQuery(opportunityId);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, []);

  const opportunity = query.data;
  const detailHref = `/opportunities/${opportunityId}`;

  return (
    <div
      className="preview-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="preview-sheet"
      >
        <span className="preview-handle" aria-hidden="true" />
        <button
          ref={closeRef}
          type="button"
          className="preview-close"
          aria-label="Fechar prévia"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>

        {query.isPending && (
          <LoadingState>Carregando a oportunidade...</LoadingState>
        )}

        {query.isError && (
          <ErrorState onRetry={() => query.refetch()}>
            Não foi possível carregar esta oportunidade.
          </ErrorState>
        )}

        {query.isSuccess && opportunity && (
          <>
            <span className="eyebrow section-eyebrow">PRÉVIA DA OPORTUNIDADE</span>

            <div className="preview-heading">
              <span
                aria-hidden="true"
                className={`company-mark ${opportunityTone(opportunity)}`}
              >
                {opportunityMark(opportunity)}
              </span>
              <div className="preview-meta">
                <span className="card-meta">
                  <span
                    className={
                      opportunity.type === "JOB"
                        ? "type-label type-job"
                        : "type-label type-service"
                    }
                  >
                    {opportunity.type === "JOB" ? "Emprego" : "Serviço"}
                  </span>
                  <span className="source-label">
                    {opportunity.source === "EXTERNAL"
                      ? (opportunity.sourceName ?? "Fonte externa")
                      : "Publicada no LIA"}
                  </span>
                </span>
                <strong>{opportunity.author.name}</strong>
                <span className="preview-date">
                  <Clock3 size={13} aria-hidden="true" />
                  <time dateTime={opportunity.createdAt}>
                    {relativeDay(opportunity.createdAt)}
                  </time>
                </span>
              </div>
            </div>

            <h2 id={titleId}>{opportunity.title}</h2>
            <p className="preview-description">{opportunity.description}</p>

            {(opportunity.location || opportunity.category) && (
              <div className="preview-facts">
                {opportunity.location && (
                  <span>
                    <MapPin size={14} aria-hidden="true" />
                    {opportunity.location}
                  </span>
                )}
                {opportunity.category && (
                  <span>{opportunity.category}</span>
                )}
              </div>
            )}

            {opportunity.tags.length > 0 && (
              <div className="tag-list">
                {opportunity.tags.slice(0, 4).map((tag) => (
                  <span className="skill-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <Link className="button button-dark preview-action" to={detailHref}>
              Ver oportunidade completa <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <p className="preview-note">
              Tenho interesse, WhatsApp e candidatura ficam na página de detalhes.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
