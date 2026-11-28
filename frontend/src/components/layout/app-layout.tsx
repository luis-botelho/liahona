import { useEffect, useRef } from "react";
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";
import { cn } from "@/lib/utils";

export function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const unread = useUnreadCountQuery(Boolean(user));
  const unreadCount = unread.data ?? 0;

  useEffect(() => {
    mainRef.current?.focus();
  }, [location.pathname]);

  async function handleLogout() {
    await logout();
    navigate("/", { replace: true });
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const navItems =
    user.role === "ADMIN"
      ? [
          { to: "/dashboard", label: "Início", end: true },
          { to: "/admin", label: "Administração", end: true },
          { to: "/profile", label: "Meu perfil", end: true },
        ]
      : user.role === "RECRUITER"
        ? [
            { to: "/dashboard", label: "Início", end: true },
            { to: "/opportunities/new", label: "Publicar oportunidade", end: true },
            { to: "/profile", label: "Meu perfil", end: true },
          ]
        : [
            { to: "/dashboard", label: "Início", end: true },
            { to: "/opportunities/new", label: "Publicar serviço", end: true },
            { to: "/applications", label: "Minhas candidaturas", end: true },
            { to: "/learning", label: "Aprender", end: true },
            { to: "/profile", label: "Meu perfil", end: true },
          ];

  const unreadLabel =
    unreadCount > 0
      ? `, ${unreadCount} ${unreadCount === 1 ? "não lida" : "não lidas"}`
      : "";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-10 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <NavLink
            to="/dashboard"
            className="text-lg font-bold tracking-tight"
          >
            LIA
          </NavLink>

          <nav className="flex flex-wrap items-center gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/notifications"
              end
              aria-label={`Notificações${unreadLabel}`}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )
              }
            >
              Notificações
              {unreadCount > 0 && (
                <span
                  aria-live="polite"
                  className="ml-1 rounded-full bg-destructive px-1.5 py-0.5 text-[10px] font-semibold text-destructive-foreground"
                >
                  {unreadCount}
                </span>
              )}
            </NavLink>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Sair
            </Button>
          </nav>
        </div>
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
