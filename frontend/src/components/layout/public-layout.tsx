import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Cancel01Icon, Menu01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BrandMark } from "@/components/layout/brand-mark";
import { SiteFooter } from "@/components/layout/site-footer";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";
import { cn } from "@/lib/utils";

function NavItem({
  to,
  label,
  end = false,
  ariaLabel,
  onClick,
}: {
  to: string;
  label: string;
  end?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      aria-label={ariaLabel}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          "inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 font-label font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring",
          isActive
            ? "bg-primary text-primary-foreground"
            : "text-foreground hover:bg-accent",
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
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const unread = useUnreadCountQuery(Boolean(user));
  const unreadCount = unread.data ?? 0;

  useEffect(() => {
    mainRef.current?.focus();
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = searchTerm.trim();
    navigate(term ? `/search?q=${encodeURIComponent(term)}` : "/search");
    setMenuOpen(false);
  }

  async function handleLogout() {
    await logout();
    navigate("/", { replace: true });
  }

  const unreadLabel =
    unreadCount > 0
      ? `, ${unreadCount} ${unreadCount === 1 ? "não lida" : "não lidas"}`
      : "";
  const closeMenu = () => setMenuOpen(false);

  const sessionLinks: ReactNode = user ? (
    <>
      <NavItem to="/dashboard" label="Para você" onClick={closeMenu} />
      <NavItem to="/profile" label="Meu perfil" onClick={closeMenu} />
      {user.role !== "ADMIN" && (
        <NavItem
          to="/opportunities/new"
          label={
            user.role === "WORKER"
              ? "Publicar serviço"
              : "Publicar oportunidade"
          }
          onClick={closeMenu}
        />
      )}
      {user.role === "ADMIN" && (
        <NavItem to="/admin" label="Administração" onClick={closeMenu} />
      )}
      <NavItem
        to="/notifications"
        label={`Notificações${unreadLabel}`}
        ariaLabel={`Notificações${unreadLabel}`}
        onClick={closeMenu}
      />
    </>
  ) : null;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <BrandMark
            to={user ? "/dashboard" : "/"}
            subtitle="Oportunidades que transformam"
            onClick={closeMenu}
          />

          <form onSubmit={handleSearch} role="search" className="ml-auto hidden sm:block">
            <div className="relative">
              <HugeiconsIcon
                icon={Search01Icon}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-[#70787C]"
              />
              <Input
                type="search"
                aria-label="Buscar oportunidades"
                placeholder="Buscar oportunidades"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-56 pl-10 lg:w-72"
              />
            </div>
          </form>

          <nav
            aria-label="Navegação principal"
            className="ml-auto hidden items-center gap-1 lg:flex"
          >
            <NavItem to="/" label="Explorar oportunidades" end onClick={closeMenu} />
            <NavItem to="/#como-funciona" label="Como funciona" onClick={closeMenu} />
            {sessionLinks}
            {user ? (
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Sair
              </Button>
            ) : (
              <>
                <NavItem to="/login" label="Entrar" onClick={closeMenu} />
                <Button render={<Link to="/register" />} size="sm">
                  Criar conta
                </Button>
              </>
            )}
          </nav>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="public-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 font-label font-semibold text-foreground hover:bg-accent lg:hidden"
          >
            <HugeiconsIcon
              icon={menuOpen ? Cancel01Icon : Menu01Icon}
              aria-hidden="true"
              className="size-5"
            />
            {menuOpen ? "Fechar" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="public-mobile-menu"
            aria-label="Navegação principal (mobile)"
            className="flex flex-col gap-1 border-t border-border/70 bg-card px-4 py-3 lg:hidden"
          >
            <form onSubmit={handleSearch} role="search" className="mb-2 sm:hidden">
              <div className="relative">
                <HugeiconsIcon
                  icon={Search01Icon}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-[#70787C]"
                />
                <Input
                  type="search"
                  aria-label="Buscar oportunidades"
                  placeholder="Buscar oportunidades"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  className="pl-10"
                />
              </div>
            </form>
            <NavItem to="/" label="Explorar oportunidades" end onClick={closeMenu} />
            <NavItem to="/#como-funciona" label="Como funciona" onClick={closeMenu} />
            {sessionLinks}
            {user ? (
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={handleLogout}
              >
                Sair
              </Button>
            ) : (
              <>
                <NavItem to="/login" label="Entrar" onClick={closeMenu} />
                <Button
                  render={<Link to="/register" className="w-full" />}
                  className="w-full"
                  onClick={closeMenu}
                >
                  Criar conta
                </Button>
              </>
            )}
          </nav>
        )}
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1">
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  );
}
