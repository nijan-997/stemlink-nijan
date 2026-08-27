"use client";

import { useEffect, useState } from "react";

export type TocLink = { href: string; label: string };

const defaultTocLinks: TocLink[] = [
  { href: "#anatomy", label: "1. Agent anatomy" },
  { href: "#method", label: "2. Our method" },
  { href: "#company", label: "3. Meridian & Priya" },
  { href: "#solution", label: "4. The solution" },
  { href: "#ideate", label: "5. Ideate in FigJam" },
  { href: "#documents", label: "6. Policy documents" },
  { href: "#build-prompt", label: "7. Build prompt" },
  { href: "#testing", label: "8. Test emails" },
  { href: "#your-turn", label: "9. Your turn" },
  { href: "#questions", label: "10. Stay in touch" },
];

export default function TableOfContents({
  links = defaultTocLinks,
  label = "Session flow",
}: {
  links?: TocLink[];
  label?: string;
}) {
  const [active, setActive] = useState(links[0]?.href.slice(1) ?? "");

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-20% 0px -65% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [links]);

  return (
    <nav
      aria-label="Session contents"
      className="rounded-[18px] max-h-[min(70vh,520px)] overflow-y-auto"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--line)",
        padding: "18px",
        boxShadow: "var(--shadow)",
      }}
    >
      <p
        className="text-xs uppercase font-extrabold mb-2"
        style={{ color: "var(--muted)", letterSpacing: "0.1em", margin: "0 0 8px" }}
      >
        {label}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1">
        {links.map(({ href, label: itemLabel }) => {
          const id = href.slice(1);
          const isActive = active === id;
          return (
            <a
              key={href}
              href={href}
              className="toc-link rounded-[9px] text-sm font-semibold"
              style={{
                color: isActive ? "var(--indigo)" : "var(--ink)",
                background: isActive ? "var(--surface-2)" : "transparent",
                textDecoration: "none",
                fontSize: "0.87rem",
                fontWeight: 600,
                padding: "7px 9px",
                display: "block",
              }}
              onMouseEnter={(e) => {
                if (!isActive)
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--surface-2)";
              }}
              onMouseLeave={(e) => {
                if (!isActive)
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
              }}
            >
              {itemLabel}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
