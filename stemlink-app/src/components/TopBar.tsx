"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

type TopBarProps = {
  brand?: string;
  mark?: string;
  startHref?: string;
  startLabel?: string;
  tracksHref?: string;
  actions?: ReactNode;
};

export default function TopBar({
  brand = "Workflow Agents",
  mark = "W",
  startHref = "#anatomy",
  startLabel = "Start session ↓",
  tracksHref,
  actions,
}: TopBarProps) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const height =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? (window.scrollY / height) * 100 : 0;
      setProgress(Math.min(100, pct));
    };

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const navLinkClass =
    "text-sm font-bold transition-all duration-200 hover:opacity-60 hover:tracking-wide";
  const navLinkStyle = { color: "var(--ink)", textDecoration: "none" as const };

  return (
    <header
      className="sticky top-0 z-20 border-b"
      style={{
        borderColor: "var(--line)",
        background: "rgba(250,249,252,0.9)",
        backdropFilter: "blur(14px)",
      }}
    >
      <div
        className="mx-auto flex min-h-16 items-center justify-between gap-4 px-4"
        style={{ maxWidth: "min(1180px, calc(100% - 32px))" }}
      >
        <div className="flex items-center gap-2.5 font-extrabold tracking-tight select-none">
          <span
            className="brand-mark grid h-[34px] w-[34px] place-items-center rounded-[10px] text-white font-black text-sm"
            style={{ background: "var(--indigo)" }}
          >
            {mark}
          </span>
          <span style={{ color: "var(--ink)" }}>{brand}</span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-end">
          {tracksHref && (
            <Link href={tracksHref} className={navLinkClass} style={navLinkStyle}>
              Tracks
            </Link>
          )}
          {startHref && (
            <a href={startHref} className={navLinkClass} style={navLinkStyle}>
              {startLabel}
            </a>
          )}
          {actions}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-[-1px] h-[3px]" aria-hidden>
        <span
          className="block h-full transition-all duration-100 ease-linear"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, var(--indigo), var(--amber))",
          }}
        />
      </div>
    </header>
  );
}
