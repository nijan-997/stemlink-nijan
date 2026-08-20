"use client";

import { PromptCard } from "./PromptCard";

const emails = [
  {
    tag: "Approve · under $2k",
    tagType: "approve",
    label: "Test 1 — Coastal Retail",
    body: `From: partner@coastalretail.com
Subject: Credit request — Order #MH-30281

Order #MH-30281 was delivered on June 3. We discovered a cracked lid
on several units on June 10, within a week of delivery. Photos of the
damage are attached. Requesting a credit of $850.

Coastal Retail`,
  },
  {
    tag: "Compliant · sign-off needed",
    tagType: "signoff",
    label: "Test 2 — BrightMart",
    body: `From: partner@brightmart.lk
Subject: Damage credit — Order #MH-30410

Order #MH-30410 was delivered on June 15. Our inspection on June 28
found water damage affecting most of the shipment. Inspection report
attached. Requesting a credit of $3,600.

BrightMart`,
  },
  {
    tag: "Non-compliant · reject",
    tagType: "reject",
    label: "Test 3 — Westfield Supply",
    body: `From: partner@westfieldsupply.com
Subject: Credit request — Order #MH-29102

Order #MH-29102 was delivered on January 15. We noticed damage on
several units today and are requesting a credit of $600.

Westfield Supply`,
  },
  {
    tag: "Backup case",
    tagType: "extra",
    label: "Test 4 — Dune Hill Supply",
    body: `From: partner@dunehillsupply.com
Subject: Credit request — Order #MH-30712

Order #MH-30712 arrived with some units damaged. We'd like to
request a credit for this.

Dune Hill Supply`,
  },
];

const tagColors: Record<string, string> = {
  approve: "#0e9f6e",
  signoff: "var(--amber)",
  reject: "var(--rose)",
  extra: "var(--teal)",
};

const sectionBase = "rounded-[22px] p-8 md:p-[34px] scroll-mt-24";
const sectionStyle = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  boxShadow: "var(--shadow)",
};

export function TestingSection() {
  return (
    <section id="testing" className={sectionBase} style={sectionStyle}>
      <div
        className="uppercase tracking-widest font-extrabold mb-2"
        style={{ fontSize: "0.72rem", letterSpacing: "0.1em", color: "var(--indigo)" }}
      >
        Step 4 of our method
      </div>
      <h2
        className="font-bold tracking-tight mb-2"
        style={{ fontSize: "1.55rem", margin: "0 0 8px", letterSpacing: "-0.01em" }}
      >
        Test Emails
      </h2>
      <p className="text-base" style={{ color: "var(--muted)", maxWidth: "68ch" }}>
        Run these live — one clean approval, one requiring sign-off, one rejection.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {emails.map((email) => (
          <div
            key={email.label}
            className="rounded-[16px] overflow-hidden transition-transform duration-200 hover:-translate-y-1"
            style={{ border: "1px solid var(--line)" }}
          >
            {/* Tag header */}
            <div
              className="px-4 pt-3.5 pb-0"
              style={{ background: "var(--surface)" }}
            >
              <span
                className="inline-block text-white font-extrabold uppercase rounded-full mb-2"
                style={{
                  fontSize: "0.7rem",
                  letterSpacing: "0.06em",
                  padding: "4px 10px",
                  background: tagColors[email.tagType],
                }}
              >
                {email.tag}
              </span>
            </div>

            {/* Prompt card inline — no outer margin, no radius */}
            <PromptCard
              label={email.label}
              copyLabel="Copy email"
              style={{ marginTop: 0, borderRadius: 0, border: "none" }}
            >
              {email.body}
            </PromptCard>
          </div>
        ))}
      </div>
    </section>
  );
}
