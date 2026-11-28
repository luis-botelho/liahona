import { useEffect, useState, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, Sparkles, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useUpsertWorkerProfileMutation } from "../hooks/use-worker-profile";
import {
  workerProfileSchema,
  type WorkerProfileFormData,
} from "../schemas/worker-profile.schema";

interface WorkerProfileFormProps {
  profile:
    | {
        whatsapp?: string | null;
        city?: string | null;
        neighborhood?: string | null;
        bio?: string | null;
        skills?: string[];
        interests?: string[];
        professionalTitle?: string | null;
        availability?: string | null;
        desiredRoles?: string[];
        workPreferences?: string[];
        discoverableByRecruiters?: boolean;
        whatsappOptIn?: boolean;
      }
    | null
    | undefined;
  identitySlot?: ReactNode;
}

type TextField =
  | "skillsText"
  | "interestsText"
  | "desiredRolesText"
  | "workPreferencesText";

function parseTags(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function TagEditor({
  id,
  label,
  hint,
  placeholder,
  tags,
  draft,
  error,
  onDraftChange,
  onAdd,
  onRemove,
}: {
  id: string;
  label: string;
  hint: string;
  placeholder: string;
  tags: string[];
  draft: string;
  error?: string;
  onDraftChange: (value: string) => void;
  onAdd: (value: string) => void;
  onRemove: (value: string) => void;
}) {
  function commit() {
    onAdd(draft);
    onDraftChange("");
  }

  return (
    <div className="field">
      <span>{label} <small>opcional</small></span>
      <div className="editable-tags" aria-live="polite">
        {tags.length === 0 ? (
          <small>Nenhum item adicionado ainda.</small>
        ) : (
          tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className="editable-tag"
              onClick={() => onRemove(tag)}
            >
              {tag}
              <X size={12} aria-label={`Remover ${tag}`} />
            </button>
          ))
        )}
      </div>
      <div className="add-skill">
        <input
          id={id}
          aria-label={`Adicionar ${label}`}
          value={draft}
          placeholder={placeholder}
          onChange={(event) => onDraftChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              commit();
            }
          }}
        />
        <button type="button" onClick={commit}>Adicionar</button>
      </div>
      <small>{hint}</small>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function WorkerProfileForm({ profile, identitySlot }: WorkerProfileFormProps) {
  const mutation = useUpsertWorkerProfileMutation();
  const [newSkill, setNewSkill] = useState("");
  const [newInterest, setNewInterest] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<WorkerProfileFormData>({
    resolver: zodResolver(workerProfileSchema),
    defaultValues: {
      professionalTitle: "",
      whatsapp: "",
      city: "",
      neighborhood: "",
      skillsText: "",
      interestsText: "",
      desiredRolesText: "",
      workPreferencesText: "",
      bio: "",
      availability: "",
      discoverableByRecruiters: false,
      whatsappOptIn: false,
    },
  });

  useEffect(() => {
    if (!profile) return;

    reset({
      professionalTitle: profile.professionalTitle ?? "",
      whatsapp: profile.whatsapp ?? "",
      city: profile.city ?? "",
      neighborhood: profile.neighborhood ?? "",
      skillsText: (profile.skills ?? []).join(", "),
      interestsText: (profile.interests ?? []).join(", "),
      desiredRolesText: (profile.desiredRoles ?? []).join(", "),
      workPreferencesText: (profile.workPreferences ?? []).join(", "),
      bio: profile.bio ?? "",
      availability: profile.availability ?? "",
      discoverableByRecruiters: profile.discoverableByRecruiters ?? false,
      whatsappOptIn: profile.whatsappOptIn ?? false,
    });
  }, [profile, reset]);

  const skills = parseTags(watch("skillsText") ?? "");
  const interests = parseTags(watch("interestsText") ?? "");
  const desiredRoles = parseTags(watch("desiredRolesText") ?? "");
  const workPreferences = parseTags(watch("workPreferencesText") ?? "");
  const availability = watch("availability") ?? "";
  const suggestions = Array.from(
    new Set([...desiredRoles, ...workPreferences, availability].filter(Boolean)),
  )
    .filter(
      (item) =>
        !skills.some((skill) => skill.toLowerCase() === item.toLowerCase()),
    )
    .slice(0, 4);

  function setTags(field: TextField, next: string[]) {
    setValue(field, next.join(", "), {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  }

  function addTag(field: TextField, value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;

    const current = parseTags(watch(field) ?? "");
    if (current.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      return;
    }

    setTags(field, [...current, trimmed]);
  }

  function removeTag(field: TextField, value: string) {
    setTags(
      field,
      parseTags(watch(field) ?? "").filter((item) => item !== value),
    );
  }

  async function onSubmit(data: WorkerProfileFormData) {
    try {
      await mutation.mutateAsync({
        professionalTitle: data.professionalTitle || undefined,
        whatsapp: data.whatsapp || undefined,
        city: data.city || undefined,
        neighborhood: data.neighborhood || undefined,
        bio: data.bio || undefined,
        skills: parseTags(data.skillsText),
        interests: parseTags(data.interestsText),
        desiredRoles: parseTags(data.desiredRolesText),
        workPreferences: parseTags(data.workPreferencesText),
        availability: data.availability || undefined,
        discoverableByRecruiters: data.discoverableByRecruiters,
        whatsappOptIn: data.whatsappOptIn,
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
            <h2>Informações básicas</h2>
            <p>O essencial para que as pessoas saibam quem você é.</p>
          </div>
          <span className="panel-step">01</span>
        </div>

        {identitySlot}

        {!profile && (
          <div className="inline-information" role="status">
            <span><Sparkles size={15} aria-hidden="true" /></span>
            <p>Seu perfil ainda não tem informações salvas. Preencha os campos abaixo para começar.</p>
          </div>
        )}

        <div className="form-grid">
          <label className="field field-full" htmlFor="professionalTitle">
            <span>O que você faz / seu cargo</span>
            <Input
              id="professionalTitle"
              placeholder="Ex.: Vendedor, Auxiliar de cozinha, Eletricista"
              aria-invalid={Boolean(errors.professionalTitle)}
              aria-describedby={errors.professionalTitle ? "professionalTitle-error" : undefined}
              {...register("professionalTitle")}
            />
            <small>Uma frase curta que resume sua área de atuação.</small>
            {errors.professionalTitle && (
              <p id="professionalTitle-error" role="alert" className="text-sm text-destructive">
                {errors.professionalTitle.message}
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

          <label className="field" htmlFor="whatsapp">
            <span>WhatsApp <small>opcional</small></span>
            <Input
              id="whatsapp"
              placeholder="Ex.: 5511999999999"
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
              {...register("whatsapp")}
            />
            {errors.whatsapp && (
              <p id="whatsapp-error" role="alert" className="text-sm text-destructive">
                {errors.whatsapp.message}
              </p>
            )}
          </label>

          <label className="field" htmlFor="availability">
            <span>Disponibilidade <small>opcional</small></span>
            <Input
              id="availability"
              placeholder="Ex.: período integral, fins de semana"
              aria-invalid={Boolean(errors.availability)}
              aria-describedby={errors.availability ? "availability-error" : undefined}
              {...register("availability")}
            />
            {errors.availability && (
              <p id="availability-error" role="alert" className="text-sm text-destructive">
                {errors.availability.message}
              </p>
            )}
          </label>

          <label className="field field-full" htmlFor="bio">
            <span>Apresentação profissional <small>opcional</small></span>
            <textarea
              id="bio"
              rows={4}
              placeholder="Conte um pouco sobre você"
              aria-invalid={Boolean(errors.bio)}
              aria-describedby={errors.bio ? "bio-error" : "bio-hint"}
              {...register("bio")}
            />
            <small id="bio-hint">Evite incluir dados pessoais sensíveis ou documentos.</small>
            {errors.bio && (
              <p id="bio-error" role="alert" className="text-sm text-destructive">
                {errors.bio.message}
              </p>
            )}
          </label>
        </div>
      </section>

      <section className="screen-panel">
        <div className="panel-heading">
          <div>
            <h2>Habilidades e interesses</h2>
            <p>Inclua competências que ajudam a encontrar oportunidades compatíveis.</p>
          </div>
          <span className="panel-step">02</span>
        </div>

        <input type="hidden" {...register("skillsText")} />
        <input type="hidden" {...register("interestsText")} />

        <TagEditor
          id="newSkill"
          label="Habilidades"
          hint="Separe por vírgulas. Ex.: atendimento, caixa, vendas"
          placeholder="Adicionar uma habilidade"
          tags={skills}
          draft={newSkill}
          error={errors.skillsText?.message}
          onDraftChange={setNewSkill}
          onAdd={(value) => addTag("skillsText", value)}
          onRemove={(value) => removeTag("skillsText", value)}
        />

        <TagEditor
          id="newInterest"
          label="Áreas de interesse"
          hint="Separe por vírgulas. Ex.: vendas, atendimento, logística"
          placeholder="Adicionar uma área de interesse"
          tags={interests}
          draft={newInterest}
          error={errors.interestsText?.message}
          onDraftChange={setNewInterest}
          onAdd={(value) => addTag("interestsText", value)}
          onRemove={(value) => removeTag("interestsText", value)}
        />

        {suggestions.length > 0 && (
          <div className="suggested-skills">
            Sugestões a partir dos seus dados:{" "}
            {suggestions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => addTag("skillsText", item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        <div className="form-grid" style={{ marginTop: 13 }}>
          <label className="field" htmlFor="desiredRolesText">
            <span>Cargos que você procura</span>
            <Input
              id="desiredRolesText"
              placeholder="Ex.: vendedor, operador de caixa"
              aria-invalid={Boolean(errors.desiredRolesText)}
              aria-describedby={errors.desiredRolesText ? "desiredRolesText-error" : "desiredRolesText-hint"}
              {...register("desiredRolesText")}
            />
            <small id="desiredRolesText-hint">Separe por vírgulas. Ex.: vendedor, auxiliar de estoque</small>
            {errors.desiredRolesText && (
              <p id="desiredRolesText-error" role="alert" className="text-sm text-destructive">
                {errors.desiredRolesText.message}
              </p>
            )}
          </label>

          <label className="field" htmlFor="workPreferencesText">
            <span>Como prefere trabalhar</span>
            <Input
              id="workPreferencesText"
              placeholder="Ex.: meio período, regime CLT, freelance"
              aria-invalid={Boolean(errors.workPreferencesText)}
              aria-describedby={errors.workPreferencesText ? "workPreferencesText-error" : "workPreferencesText-hint"}
              {...register("workPreferencesText")}
            />
            <small id="workPreferencesText-hint">Separe por vírgulas. Ex.: meio período, freelas, CLT</small>
            {errors.workPreferencesText && (
              <p id="workPreferencesText-error" role="alert" className="text-sm text-destructive">
                {errors.workPreferencesText.message}
              </p>
            )}
          </label>
        </div>
      </section>

      <section className="screen-panel">
        <div className="panel-heading">
          <div>
            <h2>WhatsApp e privacidade</h2>
            <p>Seu contato só é compartilhado quando você escolhe usar essas opções.</p>
          </div>
          <span className="panel-step">03</span>
        </div>

        <label className="toggle-setting">
          <span>
            <strong>Permitir contato por WhatsApp</strong>
            <small>O número não fica público no seu perfil; autorize para receber oportunidades.</small>
          </span>
          <input type="checkbox" {...register("whatsappOptIn")} />
          <i aria-hidden="true" />
        </label>

        <label className="toggle-setting">
          <span>
            <strong>Ser encontrado por recrutadores</strong>
            <small>Você pode alterar essa escolha a qualquer momento.</small>
          </span>
          <input type="checkbox" {...register("discoverableByRecruiters")} />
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
            "Revise suas informações antes de salvar."
          )}
        </span>
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Salvando..." : "Salvar alterações"}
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
