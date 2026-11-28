import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer
      className={cn(
        "border-t border-border/70 bg-accent/50 font-body text-body-md text-muted-foreground",
        className,
      )}
    >
      <div className="page-shell flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <strong className="font-title font-semibold text-primary">LIA</strong>{" "}
          — oportunidades que transformam. Parque Mambucaba, Angra dos Reis.
        </p>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link
            to="/#como-funciona"
            className="rounded-sm underline-offset-4 hover:text-foreground hover:underline"
          >
            Como funciona
          </Link>
          <Link
            to="/search"
            className="rounded-sm underline-offset-4 hover:text-foreground hover:underline"
          >
            Explorar oportunidades
          </Link>
        </nav>
      </div>
    </footer>
  );
}
