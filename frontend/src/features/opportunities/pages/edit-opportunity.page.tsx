import { Navigate, useNavigate, useParams } from "react-router-dom";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingState } from "@/components/ui/query-state";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { OpportunityForm } from "../components/opportunity-form";
import { useOpportunityQuery } from "../hooks/use-opportunity-query";

export function EditOpportunityPage() {
  const { id } = useParams<{ id: string }>();
  const query = useOpportunityQuery(id);
  const navigate = useNavigate();
  const { user } = useAuth();

  if (query.isPending) {
    return (
      <LoadingState className="px-4 py-10 text-center">
        Carregando oportunidade...
      </LoadingState>
    );
  }

  if (query.isError || !query.data) {
    return (
      <div className="px-4 py-10 text-center">
        <p role="alert" className="text-destructive">
          Oportunidade não encontrada.
        </p>
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="mt-4 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Voltar ao início
        </button>
      </div>
    );
  }

  if (query.data.author.id !== user?.id) {
    return <Navigate to={`/opportunities/${query.data.id}`} replace />;
  }

  return (
    <div className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="my-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Editar oportunidade
        </h1>
        <p className="mb-8 text-muted-foreground">
          Atualize os detalhes da sua publicação.
        </p>
        <Card>
          <CardHeader>
            <CardTitle as="h2">Detalhes da oportunidade</CardTitle>
          </CardHeader>
          <CardContent>
            <OpportunityForm opportunity={query.data} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
