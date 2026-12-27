import { Code } from "bright";
import type { ReactElement } from "react";
import styles from "./code-snippet.module.css";
import CopySnippet from "./copy-snippet";
import theme from "./theme.js";

interface CodeSnippetProps {
  children: ReactElement<{ children: string; className?: string }>;
}

export default function CodeSnippet({ children }: CodeSnippetProps) {
  const language = children.props.className?.replace("language-", "") ?? "text";

  return (
    <div className={styles.wrapper}>
      <div className="flex items-center justify-between border-white/10 border-b px-4 py-2 text-sm text-zinc-300">
        <span className="font-jetbrains-mono text-xs uppercase">
          {language}
        </span>
        <CopySnippet code={children.props.children} />
      </div>
      <Code theme={theme}>{children}</Code>
    </div>
  );
}
