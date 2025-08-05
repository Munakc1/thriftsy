"use client";

import { useToast } from "@/hooks/use-toast";

export function ClientToaster() {
  const { toasts } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="bg-white shadow-lg rounded px-4 py-2 border"
        >
          <div className="font-bold">{toast.title}</div>
          {toast.description && (
            <div className="text-sm">{toast.description}</div>
          )}
        </div>
      ))}
    </div>
  );
}