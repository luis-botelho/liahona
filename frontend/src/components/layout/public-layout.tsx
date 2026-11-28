import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";
import { cn } from "@/lib/utils";

function NavItem({
  to,
  label,
  end = false,
  ariaLabel,
  children,
}: {
  to: string;
  label: string;
  end?: boolean;
  ariaLabel?: string;
  children?: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      aria-label={ariaLabel}
      className={({ isActive }) =>
        cn(
          "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
          isActive
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )
      }
    >
      {children ?? label}
    </NavLink>
  );
}

export function PublicLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const unread = useUnreadCountQuery(Boolean(user));
  const unreadCount = unread.data ?? 0;

  useEffect(() => {
    mainRef.current?.focus();
  }, [location.pathname]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = searchTerm.trim();

    navigate(term ? `/search?q=${encodeURIComponent(term)}` : "/search");
  }

  async function handleLogout() {
    await logout();
    navigate("/", { replace: true });
  }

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
          <NavLink to="/" className="text-lg font-bold tracking-tight">
            LIA
          </NavLink>

          <form onSubmit={handleSearch} className="flex w-full gap-2 sm:max-w-xs">
            <Input
              type="search"
              aria-label="Buscar oportunidades"
              placeholder="Buscar oportunidades"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <Button type="submit" size="sm" variant="outline">
              Buscar
            </Button>
          </form>

          <nav className="flex flex-wrap items-center gap-2">
            <NavItem to="/" label="Oportunidades" end />
            <NavItem to="/search" label="Busca avançada" />

            {user ? (
              <>
                <NavItem to="/dashboard" label="Início" />
                <NavItem to="/profile" label="Meu perfil" />
                <NavItem to="/opportunities/new" label="Publicar" />
                {user.role === "ADMIN" && (
                  <NavItem to="/admin" label="Administração" />
                )}
                <NavItem
                  to="/notifications"
                  label="Notificações"
                  ariaLabel={`Notificações${unreadLabel}`}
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
                </NavItem>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Sair
                </Button>
              </>
            ) : (
              <>
                <NavItem to="/login" label="Entrar" />
                <Button render={<Link to="/register" />} size="sm">
                  Criar perfil
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
