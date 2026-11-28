import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ErrorState, LoadingState } from "@/components/ui/query-state";

import {
  useDeleteNotificationMutation,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
  useNotificationsQuery,
} from "../hooks/use-notifications";

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

export function NotificationsPage() {
  const [page, setPage] = useState(1);
  const notifications = useNotificationsQuery(page);
  const markRead = useMarkNotificationReadMutation();
  const markAll = useMarkAllNotificationsReadMutation();
  const remove = useDeleteNotificationMutation();

  async function runAction(action: () => Promise<unknown>, error: string) {
    try {
      await action();
    } catch {
      toast.error(error);
    }
  }

  const meta = notifications.data?.meta;
  const unreadCount = meta?.unread ?? 0;

  return (
    <div className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="my-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Notificações
            </h1>
            <p className="text-muted-foreground">
              {unreadCount === 1
                ? "1 não lida"
                : `${unreadCount} não lidas`}
            </p>
          </div>
          <Button
            variant="outline"
            disabled={markAll.isPending || unreadCount === 0}
            onClick={() =>
              runAction(
                () => markAll.mutateAsync(),
                "Não foi possível marcar todas como lidas.",
              )
            }
          >
            Marcar todas como lidas
          </Button>
        </div>

        {notifications.isPending && (
          <LoadingState>Carregando notificações...</LoadingState>
        )}

        {notifications.isError && (
          <ErrorState onRetry={() => notifications.refetch()}>
            Não foi possível carregar as notificações.
          </ErrorState>
        )}

        {notifications.isSuccess && notifications.data.data.length === 0 && (
          <p className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
            Você ainda não tem notificações.
          </p>
        )}

        <div className="space-y-3">
          {notifications.data?.data.map((notification) => (
            <Card
              key={notification.id}
              className={notification.readAt ? "" : "border-primary/40"}
            >
              <CardContent className="flex flex-wrap items-start justify-between gap-3 pt-6">
                <div>
                  <p className="font-medium">{notification.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {notification.body}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {formatDate(notification.createdAt)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!notification.readAt && (
                    <Button
                      size="xs"
                      variant="outline"
                      disabled={markRead.isPending}
                      onClick={() =>
                        runAction(
                          () => markRead.mutateAsync(notification.id),
                          "Não foi possível marcar como lida.",
                        )
                      }
                    >
                      Marcar como lida
                    </Button>
                  )}
                  <Button
                    size="xs"
                    variant="ghost"
                    disabled={remove.isPending}
                    onClick={() => {
                      if (
                        !window.confirm(
                          `Excluir a notificação "${notification.title}"?`,
                        )
                      ) {
                        return;
                      }

                      void runAction(
                        () => remove.mutateAsync(notification.id),
                        "Não foi possível excluir a notificação.",
                      );
                    }}
                  >
                    Excluir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {meta && meta.totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Anterior
            </Button>
            <span className="text-sm text-muted-foreground">
              {page} / {meta.totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= meta.totalPages}
              onClick={() => setPage((current) => current + 1)}
            >
              Próxima
            </Button>
          </div>
        )}

        <div className="mt-8">
          <Link
            to="/profile"
            className="text-sm text-primary underline-offset-4 hover:underline"
          >
            ← Voltar para o perfil
          </Link>
        </div>
      </div>
    </div>
  );
}
