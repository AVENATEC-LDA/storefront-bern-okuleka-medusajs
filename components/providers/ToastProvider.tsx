"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CheckCircle2, Info, X } from "lucide-react";

type ToastTone = "success" | "info";

type Toast = {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
};

type ToastContextValue = {
  showToast: (toast: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

function createToastId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((items) => items.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: Omit<Toast, "id">) => {
      const id = createToastId();
      setToasts((items) => [...items, { ...toast, id }].slice(-3));
      window.setTimeout(() => dismiss(id), 3600);
    },
    [dismiss]
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[90] grid w-[calc(100vw-32px)] max-w-sm gap-3 md:top-6">
        {toasts.map((toast) => {
          const Icon = toast.tone === "success" ? CheckCircle2 : Info;
          return (
            <div key={toast.id} className="animate-[toast-in_0.2s_ease-out] rounded-[10px] border border-brand-line bg-white p-4 shadow-soft">
              <div className="flex gap-3">
                <Icon className={toast.tone === "success" ? "text-[#31966a]" : "text-brand-pink"} size={22} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-brand-ink">{toast.title}</p>
                  {toast.description ? <p className="mt-1 text-sm leading-5 text-brand-muted">{toast.description}</p> : null}
                </div>
                <button type="button" onClick={() => dismiss(toast.id)} className="grid size-7 place-items-center text-brand-muted hover:text-brand-hover">
                  <X size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}
