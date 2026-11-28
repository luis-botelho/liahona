import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getApiErrorMessage } from "@/lib/api-error";

import { forgotPassword } from "../services/auth.service";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [devToken, setDevToken] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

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
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle as="h1" className="text-center text-2xl">
            Recuperar senha
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {sent ? (
            <div className="space-y-3 text-center text-sm text-muted-foreground">
              <p>
                Confira sua caixa de entrada para redefinir a senha. O link
                expira em 30 minutos.
              </p>
              {devToken && (
                <p className="break-all rounded-lg bg-muted p-3 text-xs">
                  Link de desenvolvimento:
                  /reset-password?token={devToken}
                </p>
              )}
              <Link
                to="/login"
                className="block font-medium text-primary underline-offset-4 hover:underline"
              >
                Voltar para o login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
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
                className="block text-center text-sm text-muted-foreground underline-offset-4 hover:underline"
              >
                Voltar para o login
              </Link>
            </form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
