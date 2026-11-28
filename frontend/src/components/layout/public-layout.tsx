import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Compass,
  LayoutDashboard,
  LogIn,
  Menu,
  Plus,
  Search,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

import { BrandMark } from "@/components/layout/brand-mark";
import { MobileTabBar, type MobileTab } from "@/components/layout/mobile-tab-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { useHashFocus } from "@/hooks/use-hash-focus";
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
      className={({ isActive }) => cn("nav-link", isActive && "nav-active")}
    >
      {label}
    </NavLink>
  );
}

export function PublicLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const unread = useUnreadCountQuery(Boolean(user));
  const unreadCount = unread.data ?? 0;

  useHashFocus(mainRef);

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

  const unreadLabel =
    unreadCount > 0
      ? `, ${unreadCount} ${unreadCount === 1 ? "não lida" : "não lidas"}`
      : "";
  const closeMenu = () => setMenuOpen(false);

  const tabs: MobileTab[] = user
    ? user.role === "ADMIN"
      ? [
          { to: "/", label: "Início", icon: Compass, end: true },
          { to: "/search", label: "Buscar", icon: Search },
          { to: "/dashboard", label: "Para você", icon: LayoutDashboard, end: true },
          { to: "/profile", label: "Perfil", icon: UserRound, end: true },
        ]
      : [
          { to: "/", label: "Início", icon: Compass, end: true },
          { to: "/search", label: "Buscar", icon: Search },
          { to: "/opportunities/new", label: "Publicar", icon: Plus, end: true },
          { to: "/dashboard", label: "Para você", icon: LayoutDashboard, end: true },
          { to: "/profile", label: "Perfil", icon: UserRound, end: true },
        ]
    : [
        { to: "/", label: "Início", icon: Compass, end: true },
        { to: "/search", label: "Buscar", icon: Search },
        { to: "/privacy", label: "Privacidade", icon: ShieldCheck, end: true },
        { to: "/login?returnTo=%2F", label: "Entrar", icon: LogIn, end: true },
      ];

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
    <div className="lia-app">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>

      <header className="topbar">
        <BrandMark
          to={user ? "/dashboard" : "/"}
          subtitle="Oportunidades que movem a gente"
          onClick={closeMenu}
        />

        <nav
          className={cn("topnav", menuOpen && "topnav-open")}
          aria-label="Navegação principal"
        >
          <NavItem to="/" label="Explorar" end onClick={closeMenu} />
          <NavItem to="/search" label="Buscar" onClick={closeMenu} />
          <Link to="/#como-funciona" className="nav-link" onClick={closeMenu}>
            Como funciona
          </Link>
          <Link to="/recruiter" className="nav-link" onClick={closeMenu}>
            Para empresas
          </Link>
          {sessionLinks}
        </nav>

        <div className="top-actions">
          {user ? (
            <button type="button" className="login-link" onClick={handleLogout}>
              Sair
            </button>
          ) : (
            <>
              <Link to="/login" className="login-link" onClick={closeMenu}>
                Entrar
              </Link>
              <Link
                to="/register"
                className="button button-dark button-small"
                onClick={closeMenu}
              >
                Criar conta grátis <ArrowRight size={15} />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>

      <SiteFooter />
      <MobileTabBar tabs={tabs} className="public-bottom-nav" />
    </div>
  );
}
