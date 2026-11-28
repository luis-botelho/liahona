import { Navigate, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { OpportunityForm } from "../components/opportunity-form";
import { useOpportunityQuery } from "../hooks/use-opportunity-query";

export function EditOpportunityPage() {
  const { id } = useParams<{ id: string }>();
  const query = useOpportunityQuery(id);
  const { user } = useAuth();

  if (query.isPending) {
    return (
      <main className="px-4 py-10 text-center text-muted-foreground">
        Carregando oportunidade...
      </main>
    );
  }

  if (query.isError || !query.data) {
    return (
      <main className="px-4 py-10 text-center">
        <p className="text-destructive">Oportunidade não encontrada.</p>
        <Button className="mt-4" variant="outline" onClick={() => window.history.back()}>
          Voltar
        </Button>
      </main>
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
            <CardTitle>Detalhes da oportunidade</CardTitle>
          </CardHeader>
          <CardContent>
            <OpportunityForm opportunity={query.data} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
