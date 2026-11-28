import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";

import { useLoginMutation } from "../hooks/use-login-mutation";

import { toast } from "sonner";

import {
    loginSchema,
    type LoginSchema,
} from "../schemas/login.schema";

import { useAuth } from "../hooks/use-auth";
import { getApiErrorMessage } from "@/lib/api-error";

interface LoginFormProps {
    returnTo?: string | null;
}

export function LoginForm({ returnTo }: LoginFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
    });
    const loginMutation = useLoginMutation();
    const { login } = useAuth();
    const navigate = useNavigate();
    async function onSubmit(data: LoginSchema) {
        try {
            const response = await loginMutation.mutateAsync(data);

            login(response)
            toast.success("Login realizado com sucesso!");
            navigate(returnTo ?? "/dashboard", { replace: true });
        } catch (error) {
            toast.error(getApiErrorMessage(error, "E-mail ou senha inválidos."));
        }
    }
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6" noValidate
        >
            <div className="space-y-2">
                <Label htmlFor="email">
                    E-mail
                </Label>

                <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="voce@exemplo.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                />
                {
                    errors.email && (
                        <p id="email-error" role="alert" className="text-sm text-destructive">
                            {errors.email.message}
                        </p>
                    )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="password">
                    Senha
                </Label>

                <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    {...register("password")}

                />
                {errors.password && (
                    <p id="password-error" role="alert" className="text-sm text-destructive">
                        {errors.password.message}
                    </p>
                )}
            </div>

            <Button
                type="submit"
                className="w-full"
                disabled={loginMutation.isPending}
            >
                {loginMutation.isPending ? "Entrando..." : "Entrar"}
            </Button>

            <Link
                to="/forgot-password"
                className="block text-center text-sm text-muted-foreground underline-offset-4 hover:underline"
            >
                Esqueci minha senha
            </Link>
        </form>

    );
}
