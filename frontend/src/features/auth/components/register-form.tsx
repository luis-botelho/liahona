import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowRight,
    BriefcaseBusiness,
    Check,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    Search,
    UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getApiErrorMessage } from "@/lib/api-error";
import { buildReturnToHref } from "@/lib/return-to";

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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "WORKER" },
  });

  const selectedRole = watch("role");
  const mutation = useRegisterMutation(() => reset());
  const loginMutation = useLoginMutation();
  const { login } = useAuth();
  const navigate = useNavigate();

  async function onSubmit(data: RegisterSchema) {
    setConfirmation(null);
    setApiError(null);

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
      setConfirmation("Conta criada. Entrando no LIA...");
      navigate(returnTo ?? "/dashboard", { replace: true });
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Não foi possível criar sua conta com esses dados.",
        [409],
      );
      setApiError(message);
      // O hook de registro já exibe a mensagem de erro da API.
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

        <label className="field" htmlFor="name">
          <span>Seu nome</span>
          <div className="auth-input">
            <UserRound size={16} aria-hidden="true" />
            <Input
              id="name"
              autoComplete="name"
              placeholder="Como podemos chamar você?"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />
          </div>
          {errors.name && (
            <p id="name-error" role="alert" className="text-sm text-destructive">
              {errors.name.message}
            </p>
          )}
        </label>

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

        <fieldset>
          <legend className="screen-eyebrow">O que você quer fazer no LIA?</legend>
          <div className="choice-cards">
            <label
              className={`choice-card${selectedRole === "WORKER" ? " choice-card-selected" : ""}`}
            >
              <input
                type="radio"
                value="WORKER"
                aria-invalid={Boolean(errors.role)}
                aria-describedby={errors.role ? "role-error" : undefined}
                {...register("role")}
              />
              <Search size={18} aria-hidden="true" />
              <strong>Encontrar trabalho</strong>
              <small>Vagas, bicos e oportunidades perto de você.</small>
            </label>
            <label
              className={`choice-card${selectedRole === "RECRUITER" ? " choice-card-selected" : ""}`}
            >
              <input
                type="radio"
                value="RECRUITER"
                aria-invalid={Boolean(errors.role)}
                aria-describedby={errors.role ? "role-error" : undefined}
                {...register("role")}
              />
              <BriefcaseBusiness size={18} aria-hidden="true" />
              <strong>Contratar pessoas</strong>
              <small>Publique oportunidades e encontre pessoas para trabalhar.</small>
            </label>
          </div>
          {errors.role && (
            <p id="role-error" role="alert" className="text-sm text-destructive">
              {errors.role.message}
            </p>
          )}
        </fieldset>

        <label className="field" htmlFor="password">
          <span>Crie uma senha</span>
          <div className="auth-input">
            <LockKeyhole size={16} aria-hidden="true" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Pelo menos 8 caracteres"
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

        <label className="field" htmlFor="confirmPassword">
          <span>Confirmar senha</span>
          <div className="auth-input">
            <LockKeyhole size={16} aria-hidden="true" />
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Repita sua senha"
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "confirmPassword-error" : undefined
              }
              {...register("confirmPassword")}
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showConfirmPassword ? "Ocultar confirmação" : "Mostrar confirmação"}
              onClick={() => setShowConfirmPassword((current) => !current)}
            >
              {showConfirmPassword ? (
                <EyeOff size={16} aria-hidden="true" />
              ) : (
                <Eye size={16} aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p id="confirmPassword-error" role="alert" className="text-sm text-destructive">
              {errors.confirmPassword.message}
            </p>
          )}
        </label>

        <p className="remember-option consent-auth">
          Ao criar sua conta, você concorda com a{" "}
          <Link to="/privacy">política de privacidade</Link> do LIA.
        </p>

        <Button
          className="auth-submit"
          type="submit"
          disabled={mutation.isPending || loginMutation.isPending}
        >
          {mutation.isPending || loginMutation.isPending
            ? "Criando conta..."
            : "Criar minha conta"}
          <ArrowRight size={15} aria-hidden="true" />
        </Button>
      </form>

      <div className="auth-separator"><span>ou</span></div>
      <p className="auth-switch">
        Já tem uma conta?{" "}
        <Link to={buildReturnToHref("/login", returnTo)}>Entrar</Link>
      </p>
    </>
  );
}
