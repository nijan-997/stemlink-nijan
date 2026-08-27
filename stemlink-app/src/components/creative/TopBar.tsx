"use client";

import Link from "next/link";

export default function CreativeTopBar() {
  return (
    <header className="ct-topbar">
      <Link href="/" className="ct-brand">
        STEM Link · Session Guide
      </Link>
      <div className="ct-top-actions">
        <Link href="/" className="ct-button">
          Tracks
        </Link>
        <button
          type="button"
          className="ct-button primary"
          onClick={() => window.print()}
        >
          Print / Save PDF
        </button>
      </div>
    </header>
  );
}
