"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { SignInModal } from "@/components/auth/SignInModal";

type AuthModalContextValue = {
  openSignIn: () => void;
  closeSignIn: () => void;
};

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) throw new Error("useAuthModal must be used within AuthModalProvider");
  return ctx;
}

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openSignIn = useCallback(() => setOpen(true), []);
  const closeSignIn = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ openSignIn, closeSignIn }), [openSignIn, closeSignIn]);

  return (
    <AuthModalContext.Provider value={value}>
      {children}
      {open && <SignInModal onClose={closeSignIn} />}
    </AuthModalContext.Provider>
  );
}
