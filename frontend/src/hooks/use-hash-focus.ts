import { useEffect, type RefObject } from "react";
import { useLocation } from "react-router-dom";

/** Leva foco e rolagem à âncora da rota; sem hash, foca o conteúdo principal. */
export function useHashFocus(mainRef: RefObject<HTMLElement | null>): void {
  const location = useLocation();

  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    let observer: MutationObserver | undefined;
    let timeout: number | undefined;
    let finished = false;

    function focusTarget(): boolean {
      const target = id ? document.getElementById(id) : null;

      if (!target) {
        if (!id) {
          finished = true;
          mainRef.current?.focus();
        }
        return false;
      }

      finished = true;
      observer?.disconnect();
      if (timeout) window.clearTimeout(timeout);

      target.setAttribute("tabindex", "-1");
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
      target.focus({ preventScroll: true });
      return true;
    }

    focusTarget();

    // O painel LGPD só entra no DOM depois que a sessão é validada.
    if (!finished && id) {
      observer = new MutationObserver(() => {
        focusTarget();
      });
      observer.observe(document.body, { childList: true, subtree: true });
      timeout = window.setTimeout(() => observer?.disconnect(), 3000);
    }

    return () => {
      observer?.disconnect();
      if (timeout) window.clearTimeout(timeout);
    };
  }, [location.pathname, location.hash, mainRef]);
}
