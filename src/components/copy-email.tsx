"use client";

import { useEffect, useState } from "react";
import { useCopySound } from "./home-sounds";

export interface CopyEmailProps {
  email: string;
}

export function useCopyEmail(email: string) {
  const playCopySound = useCopySound();
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (status !== "copied") return;

    const timer = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      setStatus("error");
      return;
    }
    setStatus("copied");
    playCopySound();
  }

  return { status, copyEmail };
}

export default function CopyEmail({ email }: CopyEmailProps) {
  const { status, copyEmail } = useCopyEmail(email);

  return (
    <div className="max-w-full">
      <button
        aria-label={`Copy ${email} to clipboard`}
        className="group max-w-full cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-4"
        onClick={copyEmail}
        type="button"
      >
        <span className="block font-semibold text-2xl text-foreground tracking-tight underline-offset-4 group-hover:underline sm:text-3xl [overflow-wrap:anywhere]">
          {email}
        </span>
        <span aria-live="polite" className="mt-2 block text-sm">
          {status === "idle" && "Press to copy"}
          {status === "copied" && "Email copied!"}
          {status === "error" && "Couldn’t copy the address."}
        </span>
      </button>
      {status === "error" && (
        <a
          className="block w-fit text-sm underline underline-offset-4"
          href={`mailto:${email}`}
        >
          Open email app
        </a>
      )}
    </div>
  );
}
