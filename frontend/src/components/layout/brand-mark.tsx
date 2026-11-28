import { Compass } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

/** Marca LIA: bússola em azul-petróleo, conforme o site novo. */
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
      aria-label={subtitle ? `LIA — ${subtitle}` : "LIA, início"}
      className={cn("brand", className)}
    >
      <span className="brand-symbol" aria-hidden="true">
        <Compass size={19} strokeWidth={2.4} />
      </span>
      <span className="brand-word" aria-hidden="true">
        lia<span>.</span>
      </span>
    </Link>
  );
}
