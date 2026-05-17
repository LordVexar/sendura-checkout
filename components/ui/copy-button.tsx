"use client";

import * as React from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "./toast";

interface CopyButtonProps {
  value: string;
  className?: string;
  label?: string;
  toastMessage?: string;
}

export function CopyButton({
  value,
  className,
  label,
  toastMessage = "Link copiado al portapapeles",
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);
  const toast = useToast();

  function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopied(true);
    toast.success(toastMessage);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50",
        className,
      )}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          Copiado
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          {label ?? "Copiar"}
        </>
      )}
    </button>
  );
}
