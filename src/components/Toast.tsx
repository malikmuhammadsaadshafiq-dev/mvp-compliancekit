"use client";

import { CheckCircle2, XCircle, X } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 flex items-center gap-3 px-4 py-3 rounded-8 shadow-lg border animate-in slide-in-from-bottom-4",
        type === "success"
          ? "bg-bg-raised border-semantic-success/30 text-semantic-success"
          : "bg-bg-raised border-semantic-error/30 text-semantic-error"
      )}
    >
      {type === "success" ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
      <span className="text-sm font-medium text-text-primary">{message}</span>
      <button onClick={onClose} className="ml-2 text-text-tertiary hover:text-text-primary">
        <X size={16} />
      </button>
    </div>
  );
}
