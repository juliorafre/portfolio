"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

interface CopySnippetProps {
  code: string;
}

export default function CopySnippet({ code }: CopySnippetProps) {
  const [status, setStatus] = useState("Copy");

  useEffect(() => {
    if (status === "Copy") return;
    const timeout = window.setTimeout(() => setStatus("Copy"), 2500);
    return () => window.clearTimeout(timeout);
  }, [status]);

  return (
    <button
      aria-live="polite"
      className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md px-2 hover:bg-white/10 hover:text-white"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setStatus("Copied");
        } catch {
          setStatus("Select code manually");
        }
      }}
      type="button"
    >
      {status === "Copied" ? <Check size={14} /> : <Copy size={14} />}
      {status}
    </button>
  );
}
