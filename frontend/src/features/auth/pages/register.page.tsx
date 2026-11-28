import { Link, Navigate, useSearchParams } from "react-router-dom";

import { AuthShell } from "@/components/layout/auth-shell";
import { getSafeReturnTo, buildReturnToHref } from "@/lib/return-to";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { RegisterForm } from "../components/register-form";

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const returnTo = getSafeReturnTo(searchParams.get("returnTo"));
  const loginHref = buildReturnToHref("/login", returnTo);
  const { isAuthenticated, isLoading } = useAuth();

  if (!isLoading && isAuthenticated) {
    return <Navigate to={returnTo ?? "/dashboard"} replace />;
  }

  return (
    <AuthShell
      eyebrow="CRIE SUA CONTA"
      title="Criar sua conta"
      description="Escolha como você quer usar o LIA. Você pode explorar oportunidades sem conta; ela serve para acompanhar e se candidatar."
    >
      <RegisterForm returnTo={returnTo} />

      <p className="mt-5 text-center font-body text-body-md text-muted-foreground">
        Já tem conta?{" "}
        <Link
          to={loginHref}
          className="font-label font-semibold text-primary underline-offset-4 hover:underline"
        >
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
