import type { ReactNode } from "react";
import { Search } from "lucide-react";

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
        "empty-screen",
        className,
      )}
    >
      <span className="sr-only">{children}</span>
      <span
        aria-hidden="true"
        className="mx-auto mb-3 block size-6 animate-spin rounded-full border-2 border-[#d9e8dc] border-t-[#1e7a6e]"
      />
      <p className="font-body text-[11px] text-[#7e8b87]">{children}</p>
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
      className={cn("empty-screen", className)}
    >
      <span className="empty-icon" aria-hidden="true">!</span>
      <h3 className="font-body text-[13px] font-semibold text-[#ba1a1a]">
        {children}
      </h3>
      <p className="mx-auto mt-1 max-w-[280px] font-body text-[9px] leading-relaxed text-[#7e8b87]">
        Sua conexão oscilou ou o servidor demorou para responder. Seus dados
        continuam salvos.
      </p>
      <Button className="mt-4" variant="outline" size="sm" onClick={onRetry}>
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
      className={cn("empty-screen", className)}
    >
      <span className="empty-icon" aria-hidden="true">
        <Search size={20} />
      </span>
      <h3>{title}</h3>
      {children && (
        <p className="mx-auto max-w-[280px] font-body text-[9px] leading-relaxed">
          {children}
        </p>
      )}
      {action && <div className="mt-3 flex justify-center">{action}</div>}
    </div>
  );
}
