import type { Opportunity } from "../types/opportunity";

const tones = ["peach", "sage", "blue", "lilac", "rose"] as const;

/** Iniciais e tom da marca derivados dos dados reais — nada é inventado. */
export function opportunityMark(opportunity: Opportunity): string {
  const source = opportunity.author.name.trim() || opportunity.title.trim();
  const parts = source.split(/\s+/).slice(0, 2);
  return parts.map((part) => part[0]?.toUpperCase() ?? "").join("") || "LI";
}

export function opportunityTone(opportunity: Opportunity): string {
  const sum = Array.from(opportunity.id).reduce(
    (total, char) => total + char.charCodeAt(0),
    0,
  );
  return tones[sum % tones.length];
}
