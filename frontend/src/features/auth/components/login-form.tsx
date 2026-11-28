import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
    ArrowRight,
    Check,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getApiErrorMessage } from "@/lib/api-error";
import { buildReturnToHref } from "@/lib/return-to";

import {
    loginSchema,
    type LoginSchema,
} from "../schemas/login.schema";

import { useLoginMutation } from "../hooks/use-login-mutation";
import { useAuth } from "../hooks/use-auth";

import { toast } from "sonner";

interface LoginFormProps {
    returnTo?: string | null;
}

export function LoginForm({ returnTo }: LoginFormProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [confirmation, setConfirmation] = useState<string | null>(null);
    const [apiError, setApiError] = useState<string | null>(null);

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
        setConfirmation(null);
        setApiError(null);

        try {
            const response = await loginMutation.mutateAsync(data);

            login(response);
            setConfirmation("Sessão iniciada. Redirecionando...");
            toast.success("Login realizado com sucesso!");
            navigate(returnTo ?? "/dashboard", { replace: true });
        } catch (error) {
            const message = getApiErrorMessage(error, "E-mail ou senha inválidos.");
            setApiError(message);
            toast.error(message);
        }
    }

    return (
        <>
            {confirmation && (
                <div className="form-feedback" role="status" aria-live="polite">
                    <Check size={15} aria-hidden="true" />
                    {confirmation}
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
                {apiError && (
                    <p role="alert" aria-live="assertive" className="text-sm text-destructive">
                        {apiError}
                    </p>
                )}

                <label className="field" htmlFor="email">
                    <span>E-mail</span>
                    <div className="auth-input">
                        <Mail size={16} aria-hidden="true" />
                        <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="voce@email.com"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "email-error" : undefined}
                            {...register("email")}
                        />
                    </div>
                    {errors.email && (
                        <p id="email-error" role="alert" className="text-sm text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </label>

                <label className="field" htmlFor="password">
                    <span>Senha</span>
                    <div className="auth-input">
                        <LockKeyhole size={16} aria-hidden="true" />
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            placeholder="Sua senha"
                            aria-invalid={Boolean(errors.password)}
                            aria-describedby={errors.password ? "password-error" : undefined}
                            {...register("password")}
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                            onClick={() => setShowPassword((current) => !current)}
                        >
                            {showPassword ? (
                                <EyeOff size={16} aria-hidden="true" />
                            ) : (
                                <Eye size={16} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                    {errors.password && (
                        <p id="password-error" role="alert" className="text-sm text-destructive">
                            {errors.password.message}
                        </p>
                    )}
                </label>

                <div className="auth-options">
                    <label className="remember-option">
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={(event) => setShowPassword(event.target.checked)}
                        />
                        Mostrar senha
                    </label>
                    <Link to="/forgot-password">Esqueci minha senha</Link>
                </div>

                <Button
                    type="submit"
                    className="auth-submit"
                    disabled={loginMutation.isPending}
                >
                    {loginMutation.isPending ? "Entrando..." : "Entrar"}
                    <ArrowRight size={15} aria-hidden="true" />
                </Button>
            </form>

            <div className="auth-separator"><span>ou</span></div>
            <p className="auth-switch">
                Ainda não tem uma conta?{" "}
                <Link to={buildReturnToHref("/register", returnTo)}>Criar conta grátis</Link>
            </p>
        </>
    );
}
