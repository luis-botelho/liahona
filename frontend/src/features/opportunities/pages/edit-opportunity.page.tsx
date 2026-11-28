import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/ui/query-state";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";

import { OpportunityForm } from "../components/opportunity-form";
import { useOpportunityQuery } from "../hooks/use-opportunity-query";

export function EditOpportunityPage() {
  const { id } = useParams<{ id: string }>();
  const query = useOpportunityQuery(id);
  const navigate = useNavigate();
  const { user } = useAuth();

  usePageMeta({
    title: query.data ? `Editar ${query.data.title}` : "Editar oportunidade",
    path: `/opportunities/${id ?? ""}/edit`,
    indexable: false,
  });

  if (query.isPending) {
    return <LoadingState>Carregando oportunidade...</LoadingState>;
  }

  if (query.isError || !query.data) {
    return (
      <div className="empty-screen" role="alert">
        <h3>Oportunidade não encontrada.</h3>
        <p>Não foi possível carregar os detalhes para edição.</p>
        <div>
          <Button onClick={() => query.refetch()}>Tentar novamente</Button>
          <Button variant="outline" onClick={() => navigate("/dashboard")}>
            Voltar ao início
          </Button>
        </div>
      </div>
    );
  }

  if (query.data.author.id !== user?.id) {
    return <Navigate to={`/opportunities/${query.data.id}`} replace />;
  }

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">EDIÇÃO</span>
          <h1>Editar oportunidade</h1>
          <p>Atualize os detalhes da sua publicação.</p>
        </div>
        <Button
          variant="outline"
          render={<Link to={`/opportunities/${query.data.id}`} />}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Cancelar
        </Button>
      </div>

      <OpportunityForm opportunity={query.data} />
    </>
  );
}
