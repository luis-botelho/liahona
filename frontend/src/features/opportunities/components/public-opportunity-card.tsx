import { Link } from "react-router-dom";
import { ArrowRight02Icon, BoltIcon, Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { relativeDay } from "../lib/relative-time";
import type { Opportunity } from "../types/opportunity";

interface PublicOpportunityCardProps {
  opportunity: Opportunity;
}

export function PublicOpportunityCard({
  opportunity,
}: PublicOpportunityCardProps) {
  const isJob = opportunity.type === "JOB";
  const isExternal = opportunity.source === "EXTERNAL";
  const Icon = isJob ? Store01Icon : BoltIcon;

  return (
    <Card className="h-full justify-between transition-colors hover:ring-primary/40">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={isJob ? "primary" : "success"}>
            {isJob ? "Emprego" : "Serviço"}
          </Badge>
          <Badge tone={isExternal ? "external" : "success"}>
            {isExternal
              ? (opportunity.sourceName ?? "Fonte externa")
              : "Publicada no LIA"}
          </Badge>
          <time
            dateTime={opportunity.createdAt}
            className="ml-auto font-body text-label-md text-muted-foreground tabular-nums"
          >
            {relativeDay(opportunity.createdAt)}
          </time>
        </div>

        <div className="flex items-start gap-3 pt-1">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-md bg-accent text-[#97472E]"
          >
            <HugeiconsIcon icon={Icon} className="size-5" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <CardTitle className="text-title-lg">{opportunity.title}</CardTitle>
            <p className="mt-1 font-body text-body-md text-muted-foreground">
              {opportunity.author.name}
              {opportunity.location ? ` • ${opportunity.location}` : ""}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="line-clamp-3 font-body text-body-md text-muted-foreground">
          {opportunity.description}
        </p>

        <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-3">
          <span className="font-label text-label-md font-semibold text-[#97472E]">
            {opportunity.category ?? (isJob ? "Emprego" : "Serviço")}
          </span>
          <Button
            render={<Link to={`/opportunities/${opportunity.id}`} />}
            variant="link"
            size="sm"
            className="px-2"
          >
            Ver detalhes
            <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
