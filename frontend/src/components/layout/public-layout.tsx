import { useState, type FormEvent } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";
import { cn } from "@/lib/utils";

function NavItem({
  to,
  label,
  end = false,
}: {
  to: string;
  label: string;
  end?: boolean;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
          isActive
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )
      }
    >
      {label}
    </NavLink>
  );
}

export function PublicLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const unread = useUnreadCountQuery(Boolean(user));

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = searchTerm.trim();

    navigate(term ? `/search?q=${encodeURIComponent(term)}` : "/search");
  }

  async function handleLogout() {
    await logout();
    navigate("/", { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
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
                <NavItem to="/notifications" label="Notificações" />
                {(unread.data ?? 0) > 0 && (
                  <span className="rounded-full bg-destructive px-1.5 py-0.5 text-[10px] font-semibold text-destructive-foreground">
                    {unread.data}
                  </span>
                )}
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Sair
                </Button>
              </>
            ) : (
              <>
                <NavItem to="/login" label="Entrar" />
                <NavLink to="/register">
                  <Button size="sm">Criar perfil</Button>
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}