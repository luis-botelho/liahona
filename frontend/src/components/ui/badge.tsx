import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BadgeTone =
  | "neutral"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "external";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-accent text-foreground ring-border/70",
  primary: "bg-[#0F4C5C] text-white ring-[#0F4C5C]/20",
  secondary: "bg-[#FE997A] text-[#772F18] ring-[#97472E]/15",
  success: "bg-tertiary-container text-on-tertiary-container ring-[#004F46]/20",
  warning: "bg-warning-container text-[#772F18] ring-[#B45309]/20",
  external: "bg-accent text-muted-foreground ring-border/70",
};

/** Badge curto e legível em listas densas: nunca substitui um heading. */
export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-label font-semibold ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
