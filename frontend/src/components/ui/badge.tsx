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
  neutral: "bg-[#f4f3ee] text-[#788482] ring-[#e9e7e1]",
  primary: "bg-[#003441] text-white ring-[#003441]/15",
  secondary: "bg-[#f6eee4] text-[#9b6547] ring-[#e8d9c9]",
  success: "bg-[#e8f1eb] text-[#3f756d] ring-[#d9e8dc]",
  warning: "bg-[#f6eee4] text-[#a06b40] ring-[#e8d9c9]",
  external: "bg-[#edf4f0] text-[#174b45] ring-[#d9e8dc]",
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
