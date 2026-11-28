import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Estado de carregamento anunciado por leitores de tela. */
export function LoadingState({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p role="status" className={cn("text-sm text-muted-foreground", className)}>
      {children}
    </p>
  );
}

/** Estado de erro com ação de nova tentativa anunciada por leitores de tela. */
export function ErrorState({
  children,
  onRetry,
  className,
}: {
  children: ReactNode;
  onRetry: () => void;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-2xl border border-destructive/30 p-8 text-center",
        className,
      )}
    >
      <p className="text-destructive">{children}</p>
      <Button className="mt-4" variant="outline" onClick={onRetry}>
        Tentar novamente
      </Button>
    </div>
  );
}
