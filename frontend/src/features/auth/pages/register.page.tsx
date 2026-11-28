import { Navigate, useSearchParams } from "react-router-dom";

import { AuthShell } from "@/components/layout/auth-shell";
import { usePageMeta } from "@/hooks/use-page-meta";
import { getSafeReturnTo } from "@/lib/return-to";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { RegisterForm } from "../components/register-form";

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const returnTo = getSafeReturnTo(searchParams.get("returnTo"));
  const { isAuthenticated, isLoading } = useAuth();

  usePageMeta({
    title: "Criar conta no LIA",
    description: "Crie sua conta para encontrar oportunidades perto de você.",
    path: "/register",
    indexable: false,
  });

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
    </AuthShell>
  );
}
