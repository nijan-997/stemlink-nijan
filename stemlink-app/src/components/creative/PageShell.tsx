"use client";

import { useEffect, type ReactNode } from "react";

export default function CreativePageShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.body.classList.add("creative-track-page");
    return () => document.body.classList.remove("creative-track-page");
  }, []);

  return <div className="creative-track">{children}</div>;
}
