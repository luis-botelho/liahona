import { Link, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";

import { useReviewsQuery } from "../hooks/use-reviews";
import { getPublicUser } from "../services/reviews.service";

function Stars({ rating }: { rating: number }) {
  return (
    <span aria-label={`${rating} de 5 estrelas`} className="text-amber-500">
      {"★".repeat(Math.round(rating))}
      <span className="text-muted-foreground/30">
        {"★".repeat(5 - Math.round(rating))}
      </span>
    </span>
  );
}

export function PublicReviewsPage() {
  const { userId } = useParams<{ userId: string }>();
  const reviews = useReviewsQuery(userId);
  const user = useQuery({
    queryKey: ["users", userId],
    queryFn: () => getPublicUser(userId as string),
    enabled: Boolean(userId),
  });

  return (
    <div className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="my-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Avaliações de {user.data?.name ?? "usuário"}
        </h1>
        <p className="mb-6 text-muted-foreground">
          Histórico de experiências registradas após conexões no LIA.
        </p>

        <Card className="mb-8">
          <CardContent className="pt-6">
            {reviews.isPending ? (
              <p className="text-sm text-muted-foreground">
                Carregando avaliações...
              </p>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-4xl font-semibold">
                  {reviews.data?.summary.average.toFixed(1) ?? "0.0"}
                </span>
                <div>
                  <Stars rating={reviews.data?.summary.average ?? 0} />
                  <p className="text-sm text-muted-foreground">
                    {reviews.data?.summary.count ?? 0} avaliação(ões)
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {reviews.isError && (
          <div className="rounded-2xl border border-destructive/30 p-8 text-center">
            <p className="text-destructive">
              Não foi possível carregar as avaliações.
            </p>
            <Button
              className="mt-4"
              variant="outline"
              onClick={() => reviews.refetch()}
            >
              Tentar novamente
            </Button>
          </div>
        )}

        {reviews.isSuccess && reviews.data.data.length === 0 && (
          <p className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
            Este usuário ainda não possui avaliações.
          </p>
        )}

        <div className="space-y-4">
          {reviews.data?.data.map((review) => (
            <Card key={review.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="text-base">{review.author.name}</CardTitle>
                  <Stars rating={review.rating} />
                </div>
                <p className="text-xs text-muted-foreground">
                  {review.opportunity.title} ·{" "}
                  {new Intl.DateTimeFormat("pt-BR").format(
                    new Date(review.createdAt),
                  )}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-foreground/80">
                  {review.comment}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8">
          <Link to="/" className="text-sm text-primary underline-offset-4 hover:underline">
            ← Voltar para oportunidades
          </Link>
        </div>
      </div>
    </div>
  );
}
