"use client";

import { useRef, useState } from "react";

const AGENT_PROMPT = `You are Noor's front-desk assistant. Classify the comment into normal_question, incomplete_or_vague, or complaint_or_sensitive. Check the brand's documents before drafting anything. Score urgency 1-5. Draft a reply only for normal questions; ask a clarifying question if vague; write an internal flag only if it's a complaint — never a customer-facing reply in that case.`;

export function BuildSection() {
  const promptRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = promptRef.current?.innerText?.trim() ?? AGENT_PROMPT;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="ct-section" id="build">
      <div className="ct-eyebrow">08 · Live build</div>
      <h2>Wiring it in n8n</h2>
      <div className="ct-grid2">
        <div className="ct-card">
          <h3>Trigger + parse</h3>
          <p>
            A Slack slash command carries <code>comment | name</code>. A Code
            node splits it into two clean fields.
          </p>
        </div>
        <div className="ct-card">
          <h3>AI Agent + tools</h3>
          <p>
            Claude, via OpenRouter, reasons over six Noor documents — voice,
            FAQ, product facts, story, escalation rules, and what never to
            promise.
          </p>
        </div>
        <div className="ct-card">
          <h3>Structured output</h3>
          <p>
            Category, a 1–5 priority, the drafted reply, and one line of
            reasoning — nothing extra.
          </p>
        </div>
        <div className="ct-card">
          <h3>Reply + log</h3>
          <p>
            Posted back into the same Slack thread. A Sheet logs every run
            automatically, no manual entry.
          </p>
        </div>
      </div>
      <h3>What the Agent sees</h3>
      <div className="ct-prompt-wrap">
        <div className="ct-prompt" ref={promptRef}>
          {AGENT_PROMPT}
        </div>
        <button type="button" className="ct-copy" onClick={handleCopy}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </section>
  );
}
