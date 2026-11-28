import type { MouseEvent } from "react";
import { ArrowRight, Bookmark, Clock3, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import { opportunityMark, opportunityTone } from "../lib/visual-marks";
import { relativeDay } from "../lib/relative-time";
import type { Opportunity } from "../types/opportunity";

interface PublicOpportunityCardProps {
  opportunity: Opportunity;
  /** No mobile, abre a prévia em bottom sheet em vez de navegar direto. */
  onPreview?: (opportunityId: string) => void;
}

export function PublicOpportunityCard({
  opportunity,
  onPreview,
}: PublicOpportunityCardProps) {
  const isJob = opportunity.type === "JOB";
  const isExternal = opportunity.source === "EXTERNAL";
  const detailHref = `/opportunities/${opportunity.id}`;
  const openPreview = () => onPreview?.(opportunity.id);

  // No mobile o link continua no DOM (rastreável); apenas a navegação é
  // interceptada para abrir a prévia em bottom sheet.
  function handleDetailClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!onPreview) return;
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    openPreview();
  }

  return (
    <article className="opportunity-card">
      <span
        aria-hidden="true"
        className={`company-mark ${opportunityTone(opportunity)}`}
      >
        {opportunityMark(opportunity)}
      </span>

      <div className="opportunity-content">
        <div className="card-meta">
          <span className={isJob ? "type-label type-job" : "type-label type-service"}>
            {isJob ? "Emprego" : "Serviço"}
          </span>
          <span className="source-label">
            {isExternal
              ? (opportunity.sourceName ?? "Fonte externa")
              : "Publicada no LIA"}
          </span>
        </div>

        <Link
          className="opportunity-title"
          to={detailHref}
          onClick={handleDetailClick}
        >
          {opportunity.title}
        </Link>
        <div className="company-name">{opportunity.author.name}</div>

        <div className="card-details">
          {opportunity.location && (
            <>
              <span>
                <MapPin size={14} aria-hidden="true" />
                {opportunity.location}
              </span>
              <i aria-hidden="true" />
            </>
          )}
          <span>
            <Clock3 size={14} aria-hidden="true" />
            <time dateTime={opportunity.createdAt}>
              {relativeDay(opportunity.createdAt)}
            </time>
          </span>
        </div>

        <div className="card-bottom">
          <div className="tag-list">
            {opportunity.tags.slice(0, 3).map((tag) => (
              <span className="skill-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <Link
            className="details-link"
            to={detailHref}
            onClick={handleDetailClick}
          >
            Ver detalhes <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Não há API de salvar; o atalho leva ao fluxo real de interesse na página de detalhe. */}
      {onPreview ? (
        <button
          type="button"
          className="save-button"
          onClick={openPreview}
          aria-label={`Ver detalhes e ter interesse em ${opportunity.title}`}
          title="Ver detalhes"
        >
          <Bookmark size={18} aria-hidden="true" />
        </button>
      ) : (
        <Link
          className="save-button"
          to={detailHref}
          aria-label={`Tenho interesse em ${opportunity.title}`}
          title="Tenho interesse"
        >
          <Bookmark size={18} aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
