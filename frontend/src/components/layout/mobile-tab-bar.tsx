import { NavLink } from "react-router-dom";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import { cn } from "@/lib/utils";

export interface MobileTab {
  to: string;
  label: string;
  icon: IconSvgElement;
  end?: boolean;
}

/** Navegação inferior dos mockups: 3–5 destinos, sempre com alvo de 44 px. */
export function MobileTabBar({ tabs }: { tabs: MobileTab[] }) {
  return (
    <nav
      aria-label="Navegação inferior"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border/70 bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-none lg:hidden"
    >
      <ul className="mx-auto flex max-w-2xl items-stretch justify-around px-2">
        {tabs.map((tab) => (
          <li key={tab.to} className="flex-1">
            <NavLink
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                cn(
                  "flex min-h-16 flex-col items-center justify-center gap-1 rounded-md px-2 py-2 font-label text-label-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <HugeiconsIcon
                    icon={tab.icon}
                    aria-hidden="true"
                    className={cn("size-5", isActive && "text-[#97472E]")}
                  />
                  <span className="text-center leading-tight">{tab.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
