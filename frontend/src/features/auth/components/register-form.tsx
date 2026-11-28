import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  registerSchema,
  type RegisterSchema,
} from "../schemas/register.schema";
import { useRegisterMutation } from "../hooks/use-register-mutation";
import { useLoginMutation } from "../hooks/use-login-mutation";
import { useAuth } from "../hooks/use-auth";

interface RegisterFormProps {
  returnTo?: string | null;
}

export function RegisterForm({ returnTo }: RegisterFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "WORKER" },
  });

  const mutation = useRegisterMutation(() => reset());
  const loginMutation = useLoginMutation();
  const { login } = useAuth();
  const navigate = useNavigate();

  async function onSubmit(data: RegisterSchema) {
    try {
      await mutation.mutateAsync({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      });

      // A conta recém-criada já entra na plataforma. Quando veio de uma
      // oportunidade, volta para ela; caso contrário, vai ao dashboard.
      const session = await loginMutation.mutateAsync({
        email: data.email,
        password: data.password,
      });

      login(session);
      navigate(returnTo ?? "/dashboard", { replace: true });
    } catch {
      // O hook de registro já exibe a mensagem de erro da API.
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle as="h1">Criar conta</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Nome</Label>

            <Input
              id="name"
              autoComplete="name"
              placeholder="Seu nome"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />

            {errors.name && (
              <p id="name-error" role="alert" className="mt-1 text-sm text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="email">E-mail</Label>

            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="voce@email.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />

            {errors.email && (
              <p id="email-error" role="alert" className="mt-1 text-sm text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <fieldset>
              <legend className="mb-2 text-sm font-medium text-foreground">
                O que você quer fazer no LIA?
              </legend>
              <div className="grid gap-3">
                <label className="flex cursor-pointer gap-3 rounded-2xl border p-4 text-left has-checked:border-primary has-checked:bg-secondary/60">
                  <input
                    type="radio"
                    value="WORKER"
                    className="mt-1"
                    aria-invalid={Boolean(errors.role)}
                    aria-describedby={errors.role ? "role-error" : undefined}
                    {...register("role")}
                  />
                  <span>
                    <strong className="block text-sm text-foreground">
                      🔎 Encontrar trabalho e oportunidades
                    </strong>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      Quero encontrar vagas, bicos e oportunidades na região.
                    </span>
                  </span>
                </label>
                <label className="flex cursor-pointer gap-3 rounded-2xl border p-4 text-left has-checked:border-primary has-checked:bg-secondary/60">
                  <input
                    type="radio"
                    value="RECRUITER"
                    className="mt-1"
                    aria-invalid={Boolean(errors.role)}
                    aria-describedby={errors.role ? "role-error" : undefined}
                    {...register("role")}
                  />
                  <span>
                    <strong className="block text-sm text-foreground">
                      🏢 Contratar pessoas
                    </strong>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      Quero publicar oportunidades e encontrar pessoas para
                      trabalhar.
                    </span>
                  </span>
                </label>
              </div>
              {errors.role && (
                <p id="role-error" role="alert" className="mt-1 text-sm text-destructive">
                  {errors.role.message}
                </p>
              )}
            </fieldset>
          </div>

          <div>
            <Label htmlFor="password">Senha</Label>

            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="********"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              {...register("password")}
            />

            {errors.password && (
              <p id="password-error" role="alert" className="mt-1 text-sm text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="confirmPassword">Confirmar senha</Label>

            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="********"
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "confirmPassword-error" : undefined
              }
              {...register("confirmPassword")}
            />

            {errors.confirmPassword && (
              <p id="confirmPassword-error" role="alert" className="mt-1 text-sm text-destructive">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <Button
            className="w-full"
            type="submit"
            disabled={mutation.isPending || loginMutation.isPending}
          >
            {mutation.isPending || loginMutation.isPending
              ? "Criando conta..."
              : "Criar conta"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}