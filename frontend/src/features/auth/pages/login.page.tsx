import { Navigate, useSearchParams } from "react-router-dom";

import { AuthShell } from "@/components/layout/auth-shell";
import { getSafeReturnTo } from "@/lib/return-to";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { LoginForm } from "../components/login-form";

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const returnTo = getSafeReturnTo(searchParams.get("returnTo"));
  const { isAuthenticated, isLoading } = useAuth();

  if (!isLoading && isAuthenticated) {
    return <Navigate to={returnTo ?? "/dashboard"} replace />;
  }

  return (
    <AuthShell
      eyebrow="ACESSO À COMUNIDADE"
      title="Entrar no LIA"
      description="Sua conta deixa o LIA trabalhar por você: candidaturas, perfil e avisos de oportunidades."
    >
      <LoginForm returnTo={returnTo} />
    </AuthShell>
  );
}
