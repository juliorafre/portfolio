"use client";
import { ArrowUpRightIcon } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type RRSSPlatform = "email" | "rrss";

interface RRSSLinkProps {
  platform: RRSSPlatform;
  href: string;
  size?: "default" | "large";
  children?: React.ReactNode;
}

export function RRSSLink({
  platform = "rrss",
  href,
  size = "default",
  children,
}: RRSSLinkProps) {
  const isExternal = platform !== "email";

  return (
    <motion.a
      initial="initial"
      whileHover="hover"
      className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-4"
      href={href}
      rel={isExternal ? "noopener noreferrer" : undefined}
      target={isExternal ? "_blank" : undefined}
    >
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
        <ArrowUpRightIcon
          aria-hidden="true"
          className={size === "large" ? "md:size-5" : undefined}
          size={16}
        />
      </motion.span>
    </motion.a>
  );
}
