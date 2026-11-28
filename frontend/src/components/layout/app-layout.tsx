import { useEffect, useRef, useState } from "react";
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Add01Icon,
  Briefcase01Icon,
  Cancel01Icon,
  Compass01Icon,
  Home01Icon,
  Menu01Icon,
  Notification01Icon,
  Search01Icon,
  Shield01Icon,
  User02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/layout/brand-mark";
import { MobileTabBar, type MobileTab } from "@/components/layout/mobile-tab-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";
import { cn } from "@/lib/utils";

export function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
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
          { to: "/admin", label: "Governança", end: true },
          { to: "/profile", label: "Meu perfil", end: true },
        ]
      : user.role === "RECRUITER"
        ? [
            { to: "/dashboard", label: "Início", end: true },
            { to: "/opportunities/new", label: "Publicar oportunidade", end: true },
            { to: "/search", label: "Buscar profissionais", end: false },
            { to: "/profile", label: "Meu perfil", end: true },
          ]
        : [
            { to: "/dashboard", label: "Início", end: true },
            { to: "/", label: "Explorar oportunidades", end: true },
            { to: "/applications", label: "Candidaturas", end: true },
            { to: "/learning", label: "Aprender", end: true },
            { to: "/profile", label: "Meu perfil", end: true },
          ];

  const tabs: MobileTab[] =
    user.role === "ADMIN"
      ? [
          { to: "/dashboard", label: "Início", icon: Home01Icon, end: true },
          { to: "/admin", label: "Governança", icon: Shield01Icon, end: true },
          { to: "/notifications", label: "Avisos", icon: Notification01Icon, end: true },
          { to: "/profile", label: "Perfil", icon: User02Icon, end: true },
        ]
      : user.role === "RECRUITER"
        ? [
            { to: "/dashboard", label: "Início", icon: Home01Icon, end: true },
            { to: "/opportunities/new", label: "Publicar", icon: Add01Icon, end: true },
            { to: "/search", label: "Buscar", icon: Search01Icon },
            { to: "/notifications", label: "Avisos", icon: Notification01Icon, end: true },
            { to: "/profile", label: "Perfil", icon: User02Icon, end: true },
          ]
        : [
            { to: "/dashboard", label: "Início", icon: Home01Icon, end: true },
            { to: "/", label: "Explorar", icon: Compass01Icon, end: true },
            { to: "/applications", label: "Candidaturas", icon: Briefcase01Icon, end: true },
            { to: "/notifications", label: "Avisos", icon: Notification01Icon, end: true },
            { to: "/profile", label: "Perfil", icon: User02Icon, end: true },
          ];

  const unreadLabel =
    unreadCount > 0
      ? `, ${unreadCount} ${unreadCount === 1 ? "não lida" : "não lidas"}`
      : "";
  const closeMenu = () => setMenuOpen(false);

  function linkClass(isActive: boolean) {
    return cn(
      "inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 font-label font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring",
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-foreground hover:bg-accent",
    );
  }

  const links = (
    <>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={closeMenu}
          className={({ isActive }) => linkClass(isActive)}
        >
          {item.label}
        </NavLink>
      ))}
      <NavLink
        to="/notifications"
        end
        aria-label={`Notificações${unreadLabel}`}
        onClick={closeMenu}
        className={({ isActive }) => linkClass(isActive)}
      >
        Notificações
        {unreadCount > 0 && (
          <span className="ml-1 rounded-full bg-destructive px-1.5 py-0.5 font-label font-bold text-destructive-foreground">
            {unreadCount}
          </span>
        )}
      </NavLink>
    </>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background pb-16 lg:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <BrandMark
            to="/dashboard"
            subtitle="Seu espaço no LIA"
            onClick={closeMenu}
          />

          <nav
            aria-label="Navegação principal"
            className="ml-auto hidden flex-wrap items-center gap-1 lg:flex"
          >
            {links}
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Sair
            </Button>
          </nav>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="app-mobile-menu"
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
            id="app-mobile-menu"
            aria-label="Navegação principal (mobile)"
            className="flex flex-col gap-1 border-t border-border/70 bg-card px-4 py-3 lg:hidden"
          >
            {links}
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={handleLogout}
            >
              Sair
            </Button>
          </nav>
        )}
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1">
        <Outlet />
      </main>

      <SiteFooter className="mt-auto" />
      <MobileTabBar tabs={tabs} />
    </div>
  );
}
