"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Api = { declined: string[]; setDeclined: React.Dispatch<React.SetStateAction<string[]>> };
const Ctx = createContext<Api | null>(null);

/** Shares which requests were declined between the request list and the right-hand summary. */
export function RequestsProvider({ children }: { children: ReactNode }) {
  const [declined, setDeclined] = useState<string[]>([]);
  return <Ctx.Provider value={{ declined, setDeclined }}>{children}</Ctx.Provider>;
}

export function useRequests() {
  const api = useContext(Ctx);
  if (!api) throw new Error("RequestsProvider is missing");
  return api;
}
