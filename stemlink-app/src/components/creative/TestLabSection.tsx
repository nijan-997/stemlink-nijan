"use client";

import { useState } from "react";

const cases = [
  {
    label: "Normal",
    comment: '"Do your teas have any additives or is it all natural?"',
    category: "normal_question · Priority 1/5",
    result: "Drafted reply, grounded in the FAQ document, ready for Amaya to post.",
  },
  {
    label: "Vague",
    comment: '"is this safe??"',
    category: "incomplete_or_vague · Priority 3/5",
    result: "A short clarifying question — the system asks rather than guesses.",
  },
  {
    label: "Complaint",
    comment: '"My order arrived two weeks late and no one replied to my email."',
    category: "complaint_or_sensitive · Priority 5/5",
    result:
      "No customer-facing draft. An internal flag only — this one is Amaya's to handle directly.",
  },
];

export function TestLabSection() {
  const [active, setActive] = useState(0);
  const panel = cases[active];

  return (
    <section className="ct-section" id="test">
      <div className="ct-eyebrow">09 · Break it on purpose</div>
      <h2>Three situations, live</h2>
      <div className="ct-test-tabs" role="tablist">
        {cases.map((c, i) => (
          <button
            key={c.label}
            type="button"
            className="ct-test-tab"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="ct-test-panel" role="tabpanel">
        <dl>
          <dt>Comment</dt>
          <dd>{panel.comment}</dd>
          <dt>Category</dt>
          <dd>{panel.category}</dd>
          <dt>Result</dt>
          <dd>{panel.result}</dd>
        </dl>
      </div>
      <div className="ct-emoji-card" style={{ marginTop: 12 }}>
        <span className="e">💬</span>
        <div>
          <b>normal_question</b>
          <br />
          <span className="ct-muted">Ready to post as drafted.</span>
        </div>
      </div>
      <div className="ct-emoji-card" style={{ marginTop: 8 }}>
        <span className="e">❓</span>
        <div>
          <b>incomplete_or_vague</b>
          <br />
          <span className="ct-muted">Needs a clarifying question first.</span>
        </div>
      </div>
      <div className="ct-emoji-card" style={{ marginTop: 8 }}>
        <span className="e">🚨</span>
        <div>
          <b>complaint_or_sensitive</b>
          <br />
          <span className="ct-muted">Escalated — do not post, follow up directly.</span>
        </div>
      </div>
    </section>
  );
}
