import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { usePageMeta } from "@/hooks/use-page-meta";

import {
  useDeleteNotificationMutation,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
  useNotificationsQuery,
} from "../hooks/use-notifications";
import type { NotificationType } from "../types/notification";

const NOTIFICATION_ICONS: Record<NotificationType, LucideIcon> = {
  REVIEW_RECEIVED: Star,
  APPLICATION_STATUS: BriefcaseBusiness,
  NEW_OPPORTUNITY: Sparkles,
  SYSTEM: Bell,
};

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

export function NotificationsPage() {
  const [page, setPage] = useState(1);
  const notifications = useNotificationsQuery(page);

  usePageMeta({
    title: "Notificações",
    description: "Seus avisos sobre oportunidades, candidaturas e avaliações.",
    path: "/notifications",
    indexable: false,
  });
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
  const items = notifications.data?.data ?? [];

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">CENTRAL DE AVISOS</span>
          <h1>Notificações</h1>
          <p aria-live="polite">
            {unreadCount === 1
              ? "1 não lida"
              : `${unreadCount} não lidas`}
          </p>
        </div>
        <button
          type="button"
          className="button button-outline"
          disabled={markAll.isPending || unreadCount === 0}
          onClick={() =>
            runAction(
              () => markAll.mutateAsync(),
              "Não foi possível marcar todas como lidas.",
            )
          }
        >
          Marcar todas como lidas <Check size={14} aria-hidden="true" />
        </button>
      </div>

      {notifications.isPending && (
        <div className="empty-screen" role="status">
          <Bell size={21} aria-hidden="true" />
          <h3>Carregando notificações...</h3>
          <p>Buscando seus avisos mais recentes.</p>
        </div>
      )}

      {notifications.isError && (
        <div className="empty-screen" role="alert">
          <Bell size={21} aria-hidden="true" />
          <h3>Não foi possível carregar as notificações.</h3>
          <p>Sua conexão oscilou ou o servidor demorou para responder.</p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => notifications.refetch()}
          >
            Tentar novamente
          </button>
        </div>
      )}

      {notifications.isSuccess && items.length === 0 && (
        <div className="empty-screen">
          <Bell size={21} aria-hidden="true" />
          <h3>Você ainda não tem notificações.</h3>
          <p>Novidades sobre suas candidaturas aparecem aqui.</p>
        </div>
      )}

      {items.length > 0 && (
        <div className="notification-list">
          {items.map((notification) => {
            const Icon = NOTIFICATION_ICONS[notification.type];
            const isUnread = !notification.readAt;

            return (
              <article
                className={`notification-card ${isUnread ? "notification-unread" : ""}`}
                key={notification.id}
              >
                <span className="notification-icon" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <div>
                  <strong>{notification.title}</strong>
                  <p>{notification.body}</p>
                  <small>{formatDate(notification.createdAt)}</small>
                  <div className="mini-card-meta">
                    {isUnread && (
                      <button
                        type="button"
                        className="text-action"
                        disabled={markRead.isPending}
                        onClick={() =>
                          runAction(
                            () => markRead.mutateAsync(notification.id),
                            "Não foi possível marcar como lida.",
                          )
                        }
                      >
                        Marcar como lida <Check size={13} aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      className="text-action"
                      style={{ color: "var(--terra)" }}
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
                    </button>
                  </div>
                </div>
                {isUnread && <span className="notification-dot" aria-label="Não lida" role="img" />}
              </article>
            );
          })}
        </div>
      )}

      {meta && meta.totalPages > 1 && (
        <div
          className="mini-card-meta"
          role="group"
          aria-label="Paginação de notificações"
        >
          <button
            type="button"
            className="button button-outline button-small"
            disabled={page <= 1}
            onClick={() => setPage((current) => current - 1)}
          >
            <ChevronLeft size={14} aria-hidden="true" /> Anterior
          </button>
          <span className="results-count" aria-live="polite">
            {page} / {meta.totalPages}
          </span>
          <button
            type="button"
            className="button button-outline button-small"
            disabled={page >= meta.totalPages}
            onClick={() => setPage((current) => current + 1)}
          >
            Próxima <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="inline-information">
        <span aria-hidden="true">
          <Bell size={15} />
        </span>
        <p>
          Ajuste seus avisos no perfil.{" "}
          <Link className="section-link" to="/profile">
            <ArrowLeft size={13} aria-hidden="true" /> Voltar para o perfil
          </Link>
        </p>
      </div>
    </>
  );
}
