import { ChevronRight, MapPin, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { opportunityMark, opportunityTone } from "../lib/visual-marks";
import type { RecommendedOpportunity } from "../types/opportunity";

interface RecommendedOpportunityCardProps {
  item: RecommendedOpportunity;
}

export function RecommendedOpportunityCard({
  item,
}: RecommendedOpportunityCardProps) {
  const { opportunity, matchScore, matchReasons } = item;
  const detailHref = `/opportunities/${opportunity.id}`;

  return (
    <article className="mini-opportunity">
      <span
        aria-hidden="true"
        className={`company-mark ${opportunityTone(opportunity)}`}
      >
        {opportunityMark(opportunity)}
      </span>

      <div className="mini-opportunity-copy">
        <div className="mini-card-meta">
          <span>{opportunity.type === "JOB" ? "Emprego" : "Serviço"}</span>
          {opportunity.category && <span>· {opportunity.category}</span>}
          {matchScore > 0 && (
            <span className="match-label">
              <Sparkles size={11} aria-hidden="true" />
              {matchScore}% compatível
            </span>
          )}
        </div>

        <Link className="mini-opportunity-title" to={detailHref}>
          {opportunity.title}
        </Link>
        <span className="mini-company">{opportunity.author.name}</span>
        {opportunity.location && (
          <span className="mini-location">
            <MapPin size={13} aria-hidden="true" />
            {opportunity.location}
          </span>
        )}
        {matchReasons.length > 0 && (
          <div className="tag-list">
            {matchReasons.map((reason) => (
              <span className="skill-tag" key={reason}>
                {reason}
              </span>
            ))}
          </div>
        )}
      </div>

      <Link
        className="mini-arrow"
        to={detailHref}
        aria-label={`Ver ${opportunity.title}`}
      >
        <ChevronRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
