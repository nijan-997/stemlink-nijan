"use client";

import { useState, useRef } from "react";

interface CopyButtonProps {
  targetRef: React.RefObject<HTMLPreElement | null>;
  label?: string;
}

export function CopyButton({ targetRef, label = "Copy prompt" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = targetRef.current?.innerText?.trim() ?? "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="copy-btn border-none font-bold cursor-pointer"
      style={{
        background: copied ? "var(--teal)" : "var(--indigo)",
        color: "white",
        fontSize: "0.78rem",
        fontWeight: 700,
        padding: "7px 14px",
        borderRadius: "999px",
      }}
      onMouseEnter={(e) => {
        if (!copied)
          (e.currentTarget as HTMLElement).style.background = "var(--indigo-dark)";
      }}
      onMouseLeave={(e) => {
        if (!copied)
          (e.currentTarget as HTMLElement).style.background = "var(--indigo)";
      }}
    >
      {copied ? "Copied ✓" : label}
    </button>
  );
}

interface PromptCardProps {
  label: string;
  copyLabel?: string;
  children: string;
  style?: React.CSSProperties;
  className?: string;
}

export function PromptCard({
  label,
  copyLabel,
  children,
  style,
  className,
}: PromptCardProps) {
  const preRef = useRef<HTMLPreElement>(null);

  return (
    <div
      className={`overflow-hidden ${className ?? ""}`}
      style={{
        border: "1px solid var(--line)",
        borderRadius: "16px",
        background: "var(--surface-2)",
        marginTop: "16px",
        ...style,
      }}
    >
      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{ background: "rgba(32,28,58,.04)" }}
      >
        <span style={{ fontWeight: 800, fontSize: "0.82rem" }}>{label}</span>
        <CopyButton targetRef={preRef} label={copyLabel ?? "Copy prompt"} />
      </div>
      <pre
        ref={preRef}
        className="m-0 p-4 whitespace-pre-wrap leading-relaxed overflow-x-auto"
        style={{
          fontFamily:
            "var(--font-mono), ui-monospace, Menlo, Monaco, Consolas, monospace",
          fontSize: "0.8rem",
          color: "var(--ink)",
          lineHeight: 1.6,
        }}
      >
        {children}
      </pre>
    </div>
  );
}
