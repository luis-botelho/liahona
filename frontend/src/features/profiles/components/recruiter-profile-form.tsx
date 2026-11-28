import { useEffect, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useUpsertRecruiterProfileMutation } from "../hooks/use-recruiter-profile";
import {
  recruiterProfileSchema,
  type RecruiterProfileFormData,
} from "../schemas/recruiter-profile.schema";

interface RecruiterProfileFormProps {
  profile:
    | {
        organizationName?: string | null;
        whatsapp?: string | null;
        whatsappOptIn?: boolean | null;
        city?: string | null;
        neighborhood?: string | null;
        description?: string | null;
      }
    | null
    | undefined;
  identitySlot?: ReactNode;
}

export function RecruiterProfileForm({
  profile,
  identitySlot,
}: RecruiterProfileFormProps) {
  const mutation = useUpsertRecruiterProfileMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<RecruiterProfileFormData>({
    resolver: zodResolver(recruiterProfileSchema),
    defaultValues: {
      organizationName: "",
      whatsapp: "",
      whatsappOptIn: false,
      city: "",
      neighborhood: "",
      description: "",
    },
  });

  useEffect(() => {
    if (!profile) return;

    reset({
      organizationName: profile.organizationName ?? "",
      whatsapp: profile.whatsapp ?? "",
      whatsappOptIn: Boolean(profile.whatsappOptIn),
      city: profile.city ?? "",
      neighborhood: profile.neighborhood ?? "",
      description: profile.description ?? "",
    });
  }, [profile, reset]);

  async function onSubmit(data: RecruiterProfileFormData) {
    try {
      await mutation.mutateAsync({
        organizationName: data.organizationName,
        whatsapp: data.whatsapp || undefined,
        whatsappOptIn: data.whatsappOptIn,
        city: data.city || undefined,
        neighborhood: data.neighborhood || undefined,
        description: data.description || undefined,
      });

      toast.success("Perfil atualizado com sucesso!");
    } catch {
      toast.error("Não foi possível salvar o perfil. Tente novamente.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <section className="screen-panel">
        <div className="panel-heading">
          <div>
            <h2>Sobre o negócio</h2>
            <p>Informações básicas visíveis para quem explora as oportunidades.</p>
          </div>
          <span className="panel-step">01</span>
        </div>

        {identitySlot}

        {!profile && (
          <div className="inline-information" role="status">
            <span><Sparkles size={15} aria-hidden="true" /></span>
            <p>Seu perfil de empresa ainda não tem informações salvas. Comece pelo nome do negócio.</p>
          </div>
        )}

        <div className="form-grid">
          <label className="field field-full" htmlFor="organizationName">
            <span>Nome da empresa</span>
            <Input
              id="organizationName"
              placeholder="Ex.: Padaria XYZ"
              aria-invalid={Boolean(errors.organizationName)}
              aria-describedby={errors.organizationName ? "organizationName-error" : undefined}
              {...register("organizationName")}
            />
            {errors.organizationName && (
              <p id="organizationName-error" role="alert" className="text-sm text-destructive">
                {errors.organizationName.message}
              </p>
            )}
          </label>

          <label className="field" htmlFor="city">
            <span>Cidade</span>
            <Input
              id="city"
              placeholder="Ex.: Mambucaba"
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "city-error" : undefined}
              {...register("city")}
            />
            {errors.city && (
              <p id="city-error" role="alert" className="text-sm text-destructive">
                {errors.city.message}
              </p>
            )}
          </label>

          <label className="field" htmlFor="neighborhood">
            <span>Bairro <small>opcional</small></span>
            <Input
              id="neighborhood"
              placeholder="Ex.: Centro"
              aria-invalid={Boolean(errors.neighborhood)}
              aria-describedby={errors.neighborhood ? "neighborhood-error" : undefined}
              {...register("neighborhood")}
            />
            {errors.neighborhood && (
              <p id="neighborhood-error" role="alert" className="text-sm text-destructive">
                {errors.neighborhood.message}
              </p>
            )}
          </label>

          <label className="field field-full" htmlFor="description">
            <span>Apresentação <small>opcional</small></span>
            <textarea
              id="description"
              rows={4}
              placeholder="O que sua organização faz?"
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? "description-error" : "description-hint"}
              {...register("description")}
            />
            <small id="description-hint">
              Conte sobre o negócio sem incluir dados pessoais ou informações confidenciais.
            </small>
            {errors.description && (
              <p id="description-error" role="alert" className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </label>
        </div>
      </section>

      <section className="screen-panel">
        <div className="panel-heading">
          <div>
            <h2>Contato e visibilidade</h2>
            <p>Escolha como as pessoas poderão falar com sua empresa.</p>
          </div>
          <span className="panel-step">02</span>
        </div>

        <div className="field">
          <label htmlFor="whatsapp">WhatsApp <small>opcional</small></label>
          <Input
            id="whatsapp"
            placeholder="Ex.: 5511988888888"
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? "whatsapp-error" : "whatsapp-hint"}
            {...register("whatsapp")}
          />
          <small id="whatsapp-hint">
            Só exibiremos seu contato em oportunidades públicas se você autorizar.
          </small>
          {errors.whatsapp && (
            <p id="whatsapp-error" role="alert" className="text-sm text-destructive">
              {errors.whatsapp.message}
            </p>
          )}
        </div>

        <label className="toggle-setting">
          <span>
            <strong>Exibir WhatsApp em oportunidades públicas</strong>
            <small>Você pode retirar a autorização quando quiser.</small>
          </span>
          <input type="checkbox" {...register("whatsappOptIn")} />
          <i aria-hidden="true" />
        </label>
      </section>

      <div className="profile-save-row">
        <span aria-live="polite">
          {mutation.isPending ? (
            "Salvando alterações..."
          ) : mutation.isSuccess && !isDirty ? (
            <><Check size={15} aria-hidden="true" /> Alterações salvas com sucesso.</>
          ) : (
            "Revise as informações do seu negócio antes de salvar."
          )}
        </span>
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Salvando..." : "Salvar perfil"}
          <Check size={15} aria-hidden="true" />
        </Button>
      </div>

      {mutation.isError && (
        <p role="alert" className="text-sm text-destructive">
          Não foi possível salvar o perfil. Tente novamente.
        </p>
      )}
    </form>
  );
}
