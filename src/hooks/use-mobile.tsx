/**
 * useIsMobile — Hook to detect mobile viewport.
 *
 * Listens to window resize via matchMedia and returns true when
 * viewport width is below the mobile breakpoint (768px).
 *
 * Consumed by:
 *   - Components needing responsive behavior (currently unused,
 *     but available for future responsive layouts)
 */
import * as React from "react";

/** Breakpoint below which the app is considered "mobile" */
const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
