"use client";

import { useEffect, useState } from "react";

const tocLinks = [
  { href: "#recap", label: "01 · Recap" },
  { href: "#subject", label: "02 · Today's idea" },
  { href: "#scenario", label: "03 · Meet Noor & Amaya" },
  { href: "#framework", label: "04 · The framework" },
  { href: "#flow", label: "05 · The flow + tools" },
  { href: "#blueprint", label: "06 · Service blueprint" },
  { href: "#ideation", label: "07 · Ideation" },
  { href: "#build", label: "08 · Build it" },
  { href: "#test", label: "09 · Test lab" },
  { href: "#handover", label: "10 · Handover" },
  { href: "#map", label: "11 · Takeaway map" },
];

export default function CreativeTableOfContents() {
  const [active, setActive] = useState("recap");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const height =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? (window.scrollY / height) * 100 : 0;
      setProgress(Math.min(100, pct));

      let current = tocLinks[0].href.slice(1);
      document.querySelectorAll(".ct-section").forEach((section) => {
        const el = section as HTMLElement;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY >= top - 100) current = el.id;
      });
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav className="ct-toc" aria-label="Page contents">
      <div className="ct-toc-label">On this page</div>
      {tocLinks.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          className={active === href.slice(1) ? "active" : undefined}
        >
          {label}
        </a>
      ))}
      <div className="ct-progress" aria-hidden>
        <i style={{ width: `${progress}%` }} />
      </div>
    </nav>
  );
}
