"use client";

import { PromptCard } from "./PromptCard";

const BUILD_PROMPT = `Create an agent for Meridian Home Goods. When a partner sends a
complaint, return, or credit request by email, the agent should read
it, check it against Meridian's policy, decide, and draft a reply.

Reference policy for every decision:
[Returns & Credit Policy]
[Discount & Payment Term Exception Policy]
[Worked Examples]
[Tracking Sheet Field Definitions]
[Escalation & Routing Guide]

For every email given to it, the agent should:

1. Read the email and extract: partner name, order reference,
   delivery date, discovery date, defect description, and requested
   credit amount — only using what's actually stated, never assuming
   or filling in gaps.

2. Classify the request as exactly one of: Compliant or
   Non-Compliant, based on the policy documents.

3. Take exactly ONE action based on that classification — these are
   mutually exclusive, never combine or hedge between them:

   - Compliant AND under $2,000:
     Draft a clear, direct APPROVAL message to the partner. Do not
     mention any further review — this is final from the partner's
     side.

   - Compliant AND $2,000 or more:
     Do NOT draft an approval message yet — sign-off hasn't happened.
     Draft exactly two things instead:
       (a) A brief ACKNOWLEDGMENT message to the partner stating the
           request was received and is under internal review
       (b) An internal ROUTING NOTE to the Finance Manager per the
           Escalation & Routing Guide, including order reference,
           amount, and reason it qualifies
     The partner approval message is only drafted in a follow-up step
     once sign-off is confirmed — do not produce it now.

   - Non-Compliant:
     Draft a clear REJECTION message to the partner explaining why,
     referencing the specific policy reason. End with one line noting
     the partner may escalate separately if there are exceptional
     circumstances.

4. Always log the request as a new row in an Excel sheet called
   "Meridian Request Log" using the exact columns and field rules
   defined in the Tracking Sheet Field Definitions document.

5. Respond in exactly this format, nothing else:

STATUS: [Compliant / Non-Compliant] — [short outcome]

LOG ENTRY: [Date] | [Partner] | [Order Ref] | [Amount] |
[Classification] | [Sign-off: Yes/No] | [Status: Resolved] |
[one-line summary]

DRAFT MESSAGE:
Subject: [subject]
[body]

FOLLOW-UP NEEDED: [Yes/No — one line if yes]

Do not include extracted-details sections, rationale explanations,
review-reminder disclaimers, or any citation/footnote markers. Never
send anything automatically — every draft is for human review first.`;

const sectionBase = "rounded-[22px] p-8 md:p-[34px] scroll-mt-24";
const sectionStyle = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  boxShadow: "var(--shadow)",
};

export function BuildPromptSection() {
  return (
    <section id="build-prompt" className={sectionBase} style={sectionStyle}>
      <div
        className="uppercase tracking-widest font-extrabold mb-2"
        style={{ fontSize: "0.72rem", letterSpacing: "0.1em", color: "var(--indigo)" }}
      >
        Step 2 &amp; 3 of our method
      </div>
      <h2
        className="font-bold tracking-tight mb-2"
        style={{ fontSize: "1.55rem", margin: "0 0 8px", letterSpacing: "-0.01em" }}
      >
        The Build Prompt
      </h2>
      <p className="text-base" style={{ color: "var(--muted)", maxWidth: "68ch" }}>
        Paste directly into the Copilot agent builder after attaching the five policy documents above.
      </p>
      <PromptCard label="Prompt — Meridian Credit Agent" copyLabel="Copy prompt">
        {BUILD_PROMPT}
      </PromptCard>
    </section>
  );
}
