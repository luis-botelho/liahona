import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

export interface MobileTab {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

/** Navegação inferior do site novo, visível apenas no celular. */
export function MobileTabBar({
  tabs,
  className,
}: {
  tabs: MobileTab[];
  className?: string;
}) {
  return (
    <nav
      className={className ? `mobile-bottom-nav ${className}` : "mobile-bottom-nav"}
      aria-label="Navegação inferior"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              isActive ? "workspace-nav-active" : undefined
            }
          >
            <Icon size={17} aria-hidden="true" />
            <span>{tab.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
