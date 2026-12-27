"use client";
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { type CopyEmailProps, useCopyEmail } from "./copy-email";

interface PillProps {
  size?: "default" | "large";
  children: React.ReactNode;
}

interface RRSSLinkProps extends PillProps {
  href: string;
}

const pillProps = {
  initial: "initial",
  whileHover: "hover",
  className:
    "cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-4",
};

export function EmailPill({ email }: CopyEmailProps) {
  const { status, copyEmail } = useCopyEmail(email);
  const Icon = status === "copied" ? CheckIcon : CopyIcon;

  return (
    <div className="flex flex-col items-start">
      <motion.button
        {...pillProps}
        aria-label="Copy email address"
        onClick={copyEmail}
        title={`Copy ${email}`}
        type="button"
      >
        <PillContent>
          Email
          <Icon aria-hidden="true" className="ml-1.5" size={14} />
        </PillContent>
      </motion.button>
      <output className={status === "error" ? "mt-1 block text-sm" : "sr-only"}>
        {status === "copied" && "Email copied!"}
        {status === "error" && (
          <>
            Select and copy <span className="select-all">{email}</span>
          </>
        )}
      </output>
    </div>
  );
}

export function RRSSLink({ href, size, children }: RRSSLinkProps) {
  return (
    <motion.a
      {...pillProps}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <PillContent size={size}>
        {children}
        <ArrowUpRightIcon
          aria-hidden="true"
          className={size === "large" ? "md:size-5" : undefined}
          size={16}
        />
      </PillContent>
    </motion.a>
  );
}

function PillContent({ size, children }: PillProps) {
  return (
    <motion.span
      variants={{
        initial: {
          y: 0,
          scale: 1,
        },
        hover: {
          scale: [1, 0.945, 1], // shrink then bounce back
          y: -4,
        },
      }}
      transition={{
        scale: {
          duration: 0.35,
          times: [0, 0.43, 1], // 0.15s squeeze, 0.2s bounce
          ease: [
            [0.72, 0.17, 0.17, 1], // default ease (shrink)
            [0.34, 1.42, 0.64, 1], // bouncy ease (recovery)
          ],
        },

        y: {
          type: "spring",
          visualDuration: 0.25,
          bounce: 0.5,
          delay: 0.1,
        },
      }}
      className={cn(
        "flex size-full items-center rounded-full bg-neutral-200/50 py-0.5 pr-2 pl-2.5 font-medium text-black hover:bg-neutral-200 dark:bg-neutral-800 dark:text-foreground dark:hover:bg-neutral-700",
        size === "large" && "md:gap-1 md:py-2 md:pr-3.5 md:pl-4 md:text-lg",
      )}
    >
      {children}
    </motion.span>
  );
}
