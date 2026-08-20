"use client";

import { useEffect, useRef, useState } from "react";

export default function TopBar() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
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

  // Highlight active ToC link via IntersectionObserver
  useEffect(() => {
    const ids = [
      "anatomy",
      "method",
      "company",
      "solution",
      "ideate",
      "documents",
      "build-prompt",
      "testing",
    ];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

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
        {/* Brand */}
        <div className="flex items-center gap-2.5 font-extrabold tracking-tight select-none">
          <span
            className="brand-mark grid h-[34px] w-[34px] place-items-center rounded-[10px] text-white font-black text-sm"
            style={{ background: "var(--indigo)" }}
          >
            W
          </span>
          <span style={{ color: "var(--ink)" }}>Workflow Agents</span>
        </div>

        {/* Nav link */}
        <a
          href="#anatomy"
          className="text-sm font-bold transition-all duration-200 hover:opacity-60 hover:tracking-wide"
          style={{ color: "var(--ink)", textDecoration: "none" }}
        >
          Start session ↓
        </a>
      </div>

      {/* Progress bar */}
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
