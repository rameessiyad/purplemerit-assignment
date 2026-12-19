"use client";

import { Button } from "@/components/ui/Button";
import { useAuthModal } from "@/components/auth/AuthModalProvider";

export function NavbarActions() {
  const { openSignIn } = useAuthModal();

  return (
    <div className="ml-auto flex items-center gap-4 sm:gap-6">
      <button
        type="button"
        onClick={openSignIn}
        className="cursor-pointer whitespace-nowrap text-[14px] leading-none text-[#111] hover:opacity-70"
      >
        Sign In
      </button>
      <Button variant="dark" onClick={openSignIn}>
        Join as a Creator
      </Button>
    </div>
  );
}
