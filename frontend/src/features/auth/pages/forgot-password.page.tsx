import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePageMeta } from "@/hooks/use-page-meta";
import { getApiErrorMessage } from "@/lib/api-error";

import { forgotPassword } from "../services/auth.service";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [devToken, setDevToken] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  usePageMeta({
    title: "Recuperar senha",
    description: "Solicite um link para redefinir o acesso à sua conta LIA.",
    path: "/forgot-password",
    indexable: false,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);

    try {
      const response = await forgotPassword(email);
      setSent(true);
      setDevToken(response.devToken ?? null);
      toast.success(response.message);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Não foi possível enviar as instruções."));
    } finally {
      setIsPending(false);
    }
  }

  return (
    <AuthShell
      eyebrow="RECUPERE SEU ACESSO"
      title="Recuperar senha"
      description="Informe seu e-mail para receber um link de redefinição. A resposta não revela se a conta existe."
    >
      {sent ? (
        <div className="space-y-4 font-body text-body-md text-muted-foreground">
          <p>
            Confira sua caixa de entrada para redefinir a senha. O link expira em
            30 minutos.
          </p>
          {devToken && (
            <p className="break-all rounded-md bg-accent p-3 font-mono text-mono-sm text-foreground">
              Link de desenvolvimento:
              /reset-password?token={devToken}
            </p>
          )}
          <Link
            to="/login"
            className="inline-block font-label font-semibold text-primary underline-offset-4 hover:underline"
          >
            Voltar para o login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">E-mail cadastrado</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="voce@exemplo.com"
            />
          </div>

          <Button className="w-full" type="submit" disabled={isPending}>
            {isPending ? "Enviando..." : "Enviar instruções"}
          </Button>

          <Link
            to="/login"
            className="block text-center font-body text-body-md text-muted-foreground underline-offset-4 hover:underline"
          >
            Voltar para o login
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
