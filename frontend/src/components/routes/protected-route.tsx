import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { buildReturnToHref } from "@/lib/return-to";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">
          Validando sessão...
        </p>
      </main>
    );
  }

  if (!isAuthenticated) {
    const returnTo = `${location.pathname}${location.search}`;
    return (
      <Navigate
        to={buildReturnToHref("/login", returnTo)}
        replace
      />
    );
  }

  return children;
}
