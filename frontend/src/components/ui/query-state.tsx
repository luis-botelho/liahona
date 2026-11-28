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
    <div
      role="status"
      className={cn(
        "rounded-lg border border-border/70 bg-card p-8 text-center font-body text-body-md text-muted-foreground",
        className,
      )}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="mx-auto mb-3 block size-6 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
      {children}
    </div>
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
        "rounded-lg border border-destructive/30 bg-destructive/5 p-8 text-center",
        className,
      )}
    >
      <p className="font-title font-semibold text-destructive">
        {children}
      </p>
      <p className="mt-1 font-body text-body-md text-muted-foreground">
        Sua conexão oscilou ou o servidor demorou para responder. Seus dados
        continuam salvos.
      </p>
      <Button className="mt-4" variant="outline" onClick={onRetry}>
        Tentar novamente
      </Button>
    </div>
  );
}

/** Estado vazio com uma ação clara para seguir em frente. */
export function EmptyState({
  title,
  children,
  action,
  className,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={cn(
        "rounded-lg border border-dashed border-border bg-accent/40 p-8 text-center",
        className,
      )}
    >
      <p className="font-title font-semibold text-foreground">{title}</p>
      {children && (
        <p className="mt-1 font-body text-body-md text-muted-foreground">
          {children}
        </p>
      )}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}
