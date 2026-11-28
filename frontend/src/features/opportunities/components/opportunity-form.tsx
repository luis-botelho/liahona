import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Clock3,
  FileText,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth";

import { useCreateOpportunityMutation } from "../hooks/use-create-opportunity-mutation";
import { useUpdateOpportunityMutation } from "../hooks/use-opportunity-lifecycle";
import {
  opportunitySchema,
  type OpportunityFormData,
} from "../schemas/opportunity.schema";
import type { Opportunity } from "../types/opportunity";

interface OpportunityFormProps {
  opportunity?: Opportunity;
}

interface CompletedState {
  id: string;
  title: string;
  editing: boolean;
}

export function OpportunityForm({ opportunity }: OpportunityFormProps) {
  const { user } = useAuth();
  const isWorker = user?.role === "WORKER";
  const isEditing = Boolean(opportunity);
  const createMutation = useCreateOpportunityMutation();
  const updateMutation = useUpdateOpportunityMutation(opportunity?.id ?? "");
  const mutation = isEditing ? updateMutation : createMutation;
  const [confirmed, setConfirmed] = useState(false);
  const [completed, setCompleted] = useState<CompletedState | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<OpportunityFormData>({
    resolver: zodResolver(opportunitySchema),
    defaultValues: opportunity
      ? {
          title: opportunity.title,
          description: opportunity.description,
          type: opportunity.type,
          category: opportunity.category ?? "",
          tagsText: opportunity.tags.join(", "),
          location: opportunity.location ?? "",
        }
      : {
          type: isWorker ? "SERVICE" : "JOB",
          category: "",
          tagsText: "",
          location: "",
        },
  });

  const selectedType = watch("type");

  function errorProps(field: keyof OpportunityFormData) {
    return {
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
    };
  }

  function fieldError(field: keyof OpportunityFormData) {
    return errors[field] ? (
      <p id={`${field}-error`} role="alert" className="text-destructive">
        {errors[field]?.message}
      </p>
    ) : null;
  }

  async function onSubmit(data: OpportunityFormData) {
    const input = {
      title: data.title,
      description: data.description,
      type: data.type,
      category: data.category,
      tags: data.tagsText
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      location: data.location || undefined,
    };

    try {
      const saved = opportunity
        ? await updateMutation.mutateAsync(input)
        : await createMutation.mutateAsync(input);

      setCompleted({
        id: saved.id,
        title: saved.title,
        editing: Boolean(opportunity),
      });

      if (!opportunity) {
        toast.success("Oportunidade publicada com sucesso!");
      }
    } catch {
      toast.error(
        isEditing
          ? "Não foi possível salvar as alterações."
          : "Não foi possível publicar. Tente novamente.",
      );
    }
  }

  if (completed) {
    return (
      <section className="form-success" aria-live="polite">
        <span className="success-icon">
          <Check size={22} aria-hidden="true" />
        </span>
        <span className="screen-eyebrow">
          {completed.editing ? "ALTERAÇÕES SALVAS" : "PUBLICAÇÃO CONCLUÍDA"}
        </span>
        <h2>
          {completed.editing
            ? "Alterações salvas."
            : "Oportunidade publicada no mural."}
        </h2>
        <p>
          {completed.title} {completed.editing ? "foi atualizada" : "já está disponível"}{" "}
          para a comunidade. Acompanhe os interessados pelo seu painel.
        </p>
        <div>
          <Button variant="outline" render={<Link to="/dashboard" />}>
            Voltar ao painel
          </Button>
          <Button render={<Link to={`/opportunities/${completed.id}`} />}>
            Ver oportunidade
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="opportunity-form" noValidate>
      <section className="screen-panel">
        <div className="panel-heading">
          <div>
            <h2>O que você precisa?</h2>
            <p>Escolha o tipo de oportunidade que quer apresentar.</p>
          </div>
          <span className="panel-step" aria-hidden="true">
            <BriefcaseBusiness size={14} />
          </span>
        </div>

        <div className="choice-cards" role="radiogroup" aria-label="Tipo de oportunidade">
          <label
            className={`choice-card ${selectedType === "JOB" ? "choice-card-selected" : ""}`}
            aria-disabled={isWorker || undefined}
          >
            <input
              type="radio"
              value="JOB"
              disabled={isWorker}
              {...errorProps("type")}
              {...register("type")}
            />
            <BriefcaseBusiness size={18} aria-hidden="true" />
            <strong>Vaga de emprego</strong>
            <small>
              {isWorker
                ? "Disponível para empresas cadastradas."
                : "Oportunidade de trabalho com processo seletivo."}
            </small>
          </label>
          <label
            className={`choice-card ${selectedType === "SERVICE" ? "choice-card-selected" : ""}`}
          >
            <input type="radio" value="SERVICE" {...register("type")} />
            <Clock3 size={18} aria-hidden="true" />
            <strong>Serviço pontual</strong>
            <small>Uma atividade ou trabalho com escopo definido.</small>
          </label>
        </div>
        {fieldError("type")}

        <div className="form-grid">
          <label className="field field-full">
            <span>Título da oportunidade</span>
            <Input
              placeholder="Ex.: Auxiliar de estoque"
              {...errorProps("title")}
              {...register("title")}
            />
            {fieldError("title")}
          </label>

          <label className="field">
            <span>Categoria</span>
            <Input
              placeholder="Ex.: Comércio, Alimentação, Serviços gerais"
              {...errorProps("category")}
              {...register("category")}
            />
            {fieldError("category")}
          </label>

          <label className="field">
            <span>Local de realização</span>
            <Input
              placeholder="Bairro, região ou remoto"
              {...errorProps("location")}
              {...register("location")}
            />
            {fieldError("location")}
          </label>

          <label className="field field-full">
            <span>
              Habilidades desejadas <small>separe por vírgulas</small>
            </span>
            <Input
              placeholder="Ex.: atendimento, organização"
              {...errorProps("tagsText")}
              {...register("tagsText")}
            />
            {fieldError("tagsText")}
          </label>
        </div>
      </section>

      <section className="screen-panel">
        <div className="panel-heading">
          <div>
            <h2>Descrição e requisitos</h2>
            <p>Seja específico sobre as atividades e o que é necessário.</p>
          </div>
          <span className="panel-step" aria-hidden="true">
            <FileText size={14} />
          </span>
        </div>
        <label className="field field-full">
          <span>Sobre a oportunidade</span>
          <textarea
            rows={6}
            placeholder="Conte sobre as atividades, a rotina e o que é importante para esta oportunidade."
            {...errorProps("description")}
            {...register("description")}
          />
          <small>
            Não inclua telefone, documentos, informações sensíveis ou critérios
            discriminatórios.
          </small>
          {fieldError("description")}
        </label>
      </section>

      <section className="screen-panel">
        <div className="panel-heading">
          <div>
            <h2>Contato e revisão</h2>
            <p>Confira as informações antes de continuar.</p>
          </div>
          <span className="panel-step" aria-hidden="true">
            <Check size={14} />
          </span>
        </div>
        <label className="consent-check">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
            required
          />
          <span>
            Confirmo que as informações são corretas e que esta oportunidade
            respeita a legislação aplicável.
          </span>
        </label>
      </section>

      <div className="form-submit-row">
        <span>
          {isEditing
            ? "As alterações serão aplicadas à publicação existente."
            : "A publicação ficará visível para a comunidade."}
        </span>
        <Button type="submit" disabled={mutation.isPending || !confirmed}>
          {mutation.isPending
            ? isEditing
              ? "Salvando..."
              : "Publicando..."
            : isEditing
              ? "Salvar alterações"
              : "Publicar oportunidade"}
          <ArrowRight size={15} aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
