import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

export function OpportunityForm({ opportunity }: OpportunityFormProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = Boolean(opportunity);
  const createMutation = useCreateOpportunityMutation();
  const updateMutation = useUpdateOpportunityMutation(opportunity?.id ?? "");
  const mutation = isEditing ? updateMutation : createMutation;

  const {
    register,
    handleSubmit,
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
      : { type: user?.role === "WORKER" ? "SERVICE" : "JOB", category: "", tagsText: "", location: "" },
  });

  function errorProps(field: keyof OpportunityFormData) {
    return {
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
    };
  }

  async function onSubmit(data: OpportunityFormData) {
    const input = {
      title: data.title,
      description: data.description,
      type: data.type,
      category: data.category,
      tags: data.tagsText.split(",").map((tag) => tag.trim()).filter(Boolean),
      location: data.location || undefined,
    };

    try {
      if (opportunity) {
        await updateMutation.mutateAsync(input);
        navigate(`/opportunities/${opportunity.id}`);
      } else {
        await createMutation.mutateAsync(input);
        toast.success("Oportunidade publicada com sucesso!");
        navigate("/dashboard");
      }
    } catch {
      toast.error(
        isEditing
          ? "Não foi possível salvar as alterações."
          : "Não foi possível publicar. Tente novamente.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="space-y-2">
        <Label htmlFor="title">Título</Label>
        <Input
          id="title"
          placeholder="Ex.: Desenvolvedor React"
          {...errorProps("title")}
          {...register("title")}
        />
        {errors.title && (
          <p id="title-error" role="alert" className="text-sm text-destructive">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <textarea
          id="description"
          rows={6}
          placeholder="Conte os detalhes da oportunidade"
          className="w-full rounded-2xl border border-input bg-input/30 px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          {...errorProps("description")}
          {...register("description")}
        />
        {errors.description && (
          <p id="description-error" role="alert" className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Tipo</Label>
        <select
          id="type"
          className="h-9 w-full rounded-4xl border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          {...errorProps("type")}
          {...register("type")}
        >
          <option value="SERVICE">Serviço</option>
          {user?.role !== "WORKER" && <option value="JOB">Trabalho</option>}
        </select>
        {errors.type && (
          <p id="type-error" role="alert" className="text-sm text-destructive">
            {errors.type.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Categoria</Label>
        <Input
          id="category"
          placeholder='Ex.: "Atendimento"'
          {...errorProps("category")}
          {...register("category")}
        />
        {errors.category && (
          <p id="category-error" role="alert" className="text-sm text-destructive">
            {errors.category.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="tagsText">Tags / habilidades desejadas</Label>
        <Input
          id="tagsText"
          placeholder='Ex.: "atendimento, caixa, vendas"'
          aria-invalid={Boolean(errors.tagsText)}
          aria-describedby={errors.tagsText ? "tagsText-error" : "tagsText-hint"}
          {...register("tagsText")}
        />
        <p id="tagsText-hint" className="text-xs text-muted-foreground">
          Separe por vírgulas. Ex.: atendimento, caixa, vendas
        </p>
        {errors.tagsText && (
          <p id="tagsText-error" role="alert" className="text-sm text-destructive">
            {errors.tagsText.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Localização (opcional)</Label>
        <Input
          id="location"
          placeholder="Ex.: São Paulo, SP ou Remoto"
          {...errorProps("location")}
          {...register("location")}
        />
        {errors.location && (
          <p id="location-error" role="alert" className="text-sm text-destructive">
            {errors.location.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate(opportunity ? `/opportunities/${opportunity.id}` : "/dashboard")}
        >
          Cancelar
        </Button>
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending
            ? isEditing ? "Salvando..." : "Publicando..."
            : isEditing ? "Salvar alterações" : "Publicar oportunidade"}
        </Button>
      </div>
    </form>
  );
}
