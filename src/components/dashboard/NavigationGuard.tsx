"use client";

import { createContext, useContext, useEffect, useMemo, useRef, type MouseEvent, type ReactNode } from "react";

type Guard = (href: string) => void;
type Api = {
  set: (g: Guard | null) => void;
  /** Call from a link's onClick: stops the navigation and hands it to the active guard. */
  intercept: (e: MouseEvent, href: string) => void;
};

const Ctx = createContext<Api | null>(null);

/** Lets a page hold back in-app navigation (sidebar, back links) while it has unsaved changes. */
export function NavigationGuardProvider({ children }: { children: ReactNode }) {
  const ref = useRef<Guard | null>(null);
  const api = useMemo<Api>(
    () => ({
      set: (g) => {
        ref.current = g;
      },
      intercept: (e, href) => {
        if (!ref.current) return;
        e.preventDefault();
        ref.current(href);
      },
    }),
    [],
  );
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useNavigationGuard() {
  const api = useContext(Ctx);
  if (!api) throw new Error("NavigationGuardProvider is missing");
  return api;
}

/** While `active`, in-app links call `onBlocked(href)` and a browser reload/close asks for confirmation. */
export function useUnsavedChangesGuard(active: boolean, onBlocked: Guard) {
  const { set } = useNavigationGuard();

  useEffect(() => {
    if (!active) return;
    set(onBlocked);
    const beforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", beforeUnload);
    return () => {
      set(null);
      window.removeEventListener("beforeunload", beforeUnload);
    };
  }, [active, onBlocked, set]);
}
