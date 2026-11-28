import { useEffect, useRef, useState } from "react";
import {
  Bell,
  BriefcaseBusiness,
  Compass,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
  Shield,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";

import { BrandMark } from "@/components/layout/brand-mark";
import { MobileTabBar, type MobileTab } from "@/components/layout/mobile-tab-bar";
import { useHashFocus } from "@/hooks/use-hash-focus";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

export function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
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

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const navItems: NavItem[] =
    user.role === "ADMIN"
      ? [
          { to: "/dashboard", label: "Visão geral", icon: LayoutDashboard, end: true },
          { to: "/admin", label: "Governança", icon: Shield, end: true },
          { to: "/profile", label: "Meu perfil", icon: UserRound, end: true },
        ]
      : user.role === "RECRUITER"
        ? [
            { to: "/recruiter", label: "Visão geral", icon: LayoutDashboard, end: true },
            { to: "/opportunities/new", label: "Publicar oportunidade", icon: Plus, end: true },
            { to: "/search", label: "Buscar profissionais", icon: Search },
            { to: "/recruiter/profile", label: "Perfil da empresa", icon: Settings, end: true },
          ]
        : [
            { to: "/dashboard", label: "Visão geral", icon: LayoutDashboard, end: true },
            { to: "/opportunities/new", label: "Publicar serviço", icon: Plus, end: true },
            { to: "/", label: "Explorar oportunidades", icon: Compass, end: true },
            { to: "/search", label: "Buscar oportunidades", icon: Search },
            { to: "/applications", label: "Minhas candidaturas", icon: FileText, end: true },
            { to: "/learning", label: "Aprender", icon: GraduationCap, end: true },
            { to: "/profile", label: "Meu perfil", icon: UserRound, end: true },
          ];

  const tabs: MobileTab[] =
    user.role === "ADMIN"
      ? [
          { to: "/dashboard", label: "Início", icon: LayoutDashboard, end: true },
          { to: "/admin", label: "Governança", icon: Shield, end: true },
          { to: "/notifications", label: "Avisos", icon: Bell, end: true },
          { to: "/profile", label: "Perfil", icon: UserRound, end: true },
        ]
      : user.role === "RECRUITER"
        ? [
            { to: "/recruiter", label: "Início", icon: LayoutDashboard, end: true },
            { to: "/opportunities/new", label: "Publicar", icon: Plus, end: true },
            { to: "/search", label: "Buscar", icon: Search },
            { to: "/notifications", label: "Avisos", icon: Bell, end: true },
            { to: "/recruiter/profile", label: "Perfil", icon: UserRound, end: true },
          ]
        : [
            { to: "/dashboard", label: "Início", icon: LayoutDashboard, end: true },
            { to: "/", label: "Explorar", icon: Compass, end: true },
            { to: "/applications", label: "Candidaturas", icon: BriefcaseBusiness, end: true },
            { to: "/notifications", label: "Avisos", icon: Bell, end: true },
            { to: "/profile", label: "Perfil", icon: UserRound, end: true },
          ];

  const unreadLabel =
    unreadCount > 0
      ? `, ${unreadCount} ${unreadCount === 1 ? "não lida" : "não lidas"}`
      : "";
  const closeMenu = () => setMenuOpen(false);
  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  const currentLabel =
    navItems.find((item) =>
      item.end
        ? location.pathname === item.to
        : location.pathname.startsWith(item.to),
    )?.label ?? (location.pathname.startsWith("/notifications") ? "Notificações" : "LIA");

  const sidebarLinks = (
    <>
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.label}
            to={item.to}
            onClick={closeMenu}
            className={({ isActive }) =>
              cn("workspace-nav-link", isActive && "workspace-nav-active")
            }
          >
            <Icon size={16} aria-hidden="true" />
            {item.label}
          </NavLink>
        );
      })}
      <NavLink
        to="/notifications"
        end
        aria-label={`Notificações${unreadLabel}`}
        onClick={closeMenu}
        className={({ isActive }) =>
          cn("workspace-nav-link", isActive && "workspace-nav-active")
        }
      >
        <Bell size={16} aria-hidden="true" />
        Notificações
        {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
      </NavLink>
    </>
  );

  return (
    <div className="lia-workspace">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>

      {menuOpen && (
        <button
          type="button"
          className="sidebar-scrim"
          aria-label="Fechar menu"
          onClick={closeMenu}
        />
      )}

      <aside
        className={cn("lia-sidebar", menuOpen && "lia-sidebar-open")}
        aria-label="Navegação do espaço"
      >
        <div className="workspace-brand">
          <BrandMark to="/dashboard" subtitle="Seu espaço no LIA" onClick={closeMenu} />
        </div>
        <div className="workspace-label">SEU ESPAÇO</div>
        <nav className="workspace-nav" aria-label="Navegação principal">
          {sidebarLinks}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-help">
          <span aria-hidden="true">✳</span>
          <strong>Precisa de uma mão?</strong>
          <p>Veja como o LIA cuida dos seus dados e das suas oportunidades.</p>
          <Link to="/privacy" onClick={closeMenu}>
            Entender a privacidade <span aria-hidden="true">→</span>
          </Link>
        </div>
        <button type="button" className="button button-outline sidebar-logout" onClick={handleLogout}>
          <LogOut size={14} aria-hidden="true" /> Sair
        </button>
        <div className="sidebar-user">
          <span className="user-avatar" aria-hidden="true">{initials}</span>
          <span>
            <strong>{user.name}</strong>
            <small>{user.email}</small>
          </span>
          <span aria-hidden="true">✳</span>
        </div>
      </aside>

      <div className="lia-main-area">
        <header className="workspace-topbar">
          <button
            type="button"
            className="workspace-menu-button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
          <div className="breadcrumb" aria-label="Localização atual">
            <Link to="/dashboard" onClick={closeMenu}>LIA</Link>
            <span aria-hidden="true">/</span>
            <span>{currentLabel}</span>
          </div>
          <div className="workspace-top-actions">
            <span className="demo-pill">
              <span aria-hidden="true" /> Área da comunidade
            </span>
            {user.role !== "ADMIN" && (
              <Link
                to="/opportunities/new"
                className="top-notification"
                aria-label={
                  user.role === "WORKER"
                    ? "Publicar serviço"
                    : "Publicar oportunidade"
                }
              >
                <Plus size={17} aria-hidden="true" />
              </Link>
            )}
            <Link
              to="/notifications"
              className="top-notification"
              aria-label={`Notificações${unreadLabel}`}
            >
              <Bell size={17} aria-hidden="true" />
              {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
            </Link>
            <span className="top-user">
              <span className="user-avatar" aria-hidden="true">{initials}</span>
            </span>
          </div>
        </header>

        <main id="main-content" ref={mainRef} tabIndex={-1} className="workspace-content">
          <Outlet />
        </main>
      </div>

      <MobileTabBar tabs={tabs} />
    </div>
  );
}
