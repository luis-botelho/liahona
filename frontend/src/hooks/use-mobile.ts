import { useEffect, useState } from "react";

import { isMobileWidth, MOBILE_BREAKPOINT } from "@/lib/mobile";

/** Indica se a viewport atual usa o formato mobile do site. */
export function useMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === "undefined" ? false : isMobileWidth(window.innerWidth),
  );

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const update = () => setIsMobile(isMobileWidth(window.innerWidth));

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  return isMobile;
}
