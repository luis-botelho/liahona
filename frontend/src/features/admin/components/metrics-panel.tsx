import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useAdminMetricsQuery } from "../hooks/use-admin";
import type { MonthlyPoint } from "../types/metrics";

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-2xl font-semibold">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}

function GrowthChart({ title, points }: { title: string; points: MonthlyPoint[] }) {
  const max = Math.max(1, ...points.map((point) => point.count));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-40 items-end gap-2">
          {points.map((point) => (
            <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-xs text-muted-foreground">{point.count}</span>
              <div
                className="w-full rounded-t-md bg-primary/80"
                style={{ height: `${Math.max(2, (point.count / max) * 100)}%` }}
                title={`${point.label}: ${point.count}`}
              />
              <span className="text-[10px] text-muted-foreground">
                {point.label.slice(5)}/{point.label.slice(2, 4)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function MetricsPanel() {
  const metrics = useAdminMetricsQuery();

  if (metrics.isPending) {
    return (
      <p className="text-sm text-muted-foreground">Carregando indicadores...</p>
    );
  }

  if (metrics.isError || !metrics.data) {
    return (
      <div className="rounded-2xl border border-destructive/30 p-8 text-center">
        <p className="text-destructive">
          Não foi possível carregar os indicadores.
        </p>
        <Button
          className="mt-4"
          variant="outline"
          onClick={() => metrics.refetch()}
        >
          Tentar novamente
        </Button>
      </div>
    );
  }

  const data = metrics.data;

  return (
    <div className="space-y-6">
      <p className="text-xs text-muted-foreground">
        Atualizado em{" "}
        {new Intl.DateTimeFormat("pt-BR", {
          dateStyle: "short",
          timeStyle: "short",
        }).format(new Date(data.generatedAt))}
        . Atualização automática a cada 60 segundos.
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Usuários" value={data.users.total} />
        <StatCard label="Novos usuários (30d)" value={data.users.newLast30Days} />
        <StatCard label="Publicações ativas" value={data.opportunities.active} />
        <StatCard label="Candidaturas" value={data.applications.total} />
        <StatCard
          label="Taxa de aprovação"
          value={`${data.applications.approvalRate}%`}
        />
        <StatCard label="Avaliações" value={data.reviews.total} />
        <StatCard label="Nota média" value={data.reviews.average.toFixed(1)} />
        <StatCard label="Notificações não lidas" value={data.notifications.unread} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <GrowthChart title="Usuários por mês" points={data.growth.users} />
        <GrowthChart
          title="Publicações por mês"
          points={data.growth.opportunities}
        />
        <GrowthChart
          title="Candidaturas por mês"
          points={data.growth.applications}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Composição da comunidade</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            {data.users.workers} trabalhadores · {data.users.recruiters}{" "}
            recrutadores · {data.users.admins} administradores
          </p>
          <p className="text-muted-foreground">
            {data.opportunities.jobs} vagas · {data.opportunities.services}{" "}
            serviços · {data.opportunities.closed} publicações encerradas
          </p>
          <p className="text-muted-foreground">
            {data.applications.byStatus.APPLIED} candidaturas iniciais ·{" "}
            {data.applications.byStatus.REVIEWING} em análise ·{" "}
            {data.applications.byStatus.INTERVIEW} em entrevista ·{" "}
            {data.applications.byStatus.APPROVED} aprovadas
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
