"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { Check, Close } from "./icons";

type Toast = { id: number; title: string; body?: string };
const Ctx = createContext<((t: Omit<Toast, "id">) => void) | null>(null);

/** Minimal toast stack, bottom-centre, auto-dismisses after 4.5s. */
export function Toaster({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const next = useRef(0);

  const dismiss = useCallback((id: number) => setToasts((ts) => ts.filter((t) => t.id !== id)), []);
  const show = useCallback(
    (t: Omit<Toast, "id">) => {
      const id = ++next.current;
      setToasts((ts) => [...ts, { ...t, id }]);
      setTimeout(() => dismiss(id), 4500);
    },
    [dismiss],
  );

  return (
    <Ctx.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex flex-col items-center gap-2 px-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl bg-ink px-5 py-4 text-white shadow-[0_20px_40px_-12px_rgba(0,0,0,0.5)]"
          >
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-ink"><Check size={11} /></span>
            <div className="flex-1">
              <p className="text-[13px] md:text-sm font-semibold uppercase tracking-[0.16em]">{t.title}</p>
              {t.body && <p className="mt-1 text-[13px] md:text-sm text-white/70">{t.body}</p>}
            </div>
            <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="text-xs text-white/50 hover:text-white">
              <Close />
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useToast outside Toaster");
  return c;
}
