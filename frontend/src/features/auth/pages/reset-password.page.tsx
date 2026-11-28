import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePageMeta } from "@/hooks/use-page-meta";
import { getApiErrorMessage } from "@/lib/api-error";

import { resetPassword } from "../services/auth.service";

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPending, setIsPending] = useState(false);

  usePageMeta({
    title: "Definir nova senha",
    description: "Escolha uma nova senha para acessar sua conta LIA.",
    path: "/reset-password",
    indexable: false,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password !== confirmPassword) {
      toast.error("As senhas não coincidem.");
      return;
    }

    setIsPending(true);

    try {
      const response = await resetPassword(token, password);
      toast.success(response.message);
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Não foi possível redefinir a senha."));
    } finally {
      setIsPending(false);
    }
  }

  return (
    <AuthShell
      eyebrow="NOVA SENHA"
      title="Nova senha"
      description="Escolha uma senha forte para voltar a acompanhar suas oportunidades."
    >
      {!token ? (
        <p className="font-body text-body-md text-muted-foreground">
          Link inválido. Solicite uma nova recuperação em{" "}
          <Link
            to="/forgot-password"
            className="font-label font-semibold text-primary underline-offset-4 hover:underline"
          >
            esqueci minha senha
          </Link>
          .
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="password">Nova senha</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <p className="mt-1 font-body text-body-md text-muted-foreground">
              Mínimo de 8 caracteres, com letras e números.
            </p>
          </div>

          <div>
            <Label htmlFor="confirmPassword">Confirmar nova senha</Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
          </div>

          <Button className="w-full" type="submit" disabled={isPending}>
            {isPending ? "Salvando..." : "Salvar nova senha"}
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
