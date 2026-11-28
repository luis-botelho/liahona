import { Compass01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

/** Marca LIA: uma bússola discreta, sem conotação religiosa. */
export function BrandMark({
  to = "/",
  subtitle,
  className,
  onClick,
}: {
  to?: string;
  subtitle?: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-md px-1 focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground"
      >
        <HugeiconsIcon icon={Compass01Icon} className="size-5" strokeWidth={2} />
      </span>
      <span className="flex flex-col leading-tight">
        <strong className="font-title text-title-lg font-bold tracking-tight text-primary">
          LIA
        </strong>
        {subtitle && (
          <span className="hidden font-body text-label-sm text-muted-foreground sm:block">
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
