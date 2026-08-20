const anatomyItems = [
  { num: "01", title: "Trigger", desc: "What starts it?", highlight: false },
  { num: "02", title: "Input / Context", desc: "What info does it use?", highlight: false },
  { num: "03", title: "AI Action", desc: "What should it decide?", highlight: false },
  { num: "04", title: "Tool / Action", desc: "What should it do? (branches here)", highlight: true },
  { num: "05", title: "Human Review", desc: "Who checks it?", highlight: false },
  { num: "06", title: "Output", desc: "What's the result?", highlight: false },
];

const methodSteps = [
  { n: 1, title: "Ideate", desc: "Sketch the agent visually in FigJam before writing any prompt." },
  { n: 2, title: "Prompt", desc: "Describe the sketch to an AI chat to get a clean, structured build prompt." },
  { n: 3, title: "Build", desc: "Paste the prompt into the Copilot agent builder and configure it." },
  { n: 4, title: "Task", desc: "Give it something real to do and watch what it produces." },
  { n: 5, title: "QA / Improve", desc: "Review critically, refine the prompt, re-test." },
];

const card = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  boxShadow: "var(--shadow)",
};

export function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="uppercase font-extrabold mb-2"
      style={{ fontSize: "0.72rem", letterSpacing: "0.1em", color: "var(--indigo)" }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="font-bold tracking-tight"
      style={{ fontSize: "1.55rem", margin: "0 0 8px", letterSpacing: "-0.01em" }}
    >
      {children}
    </h2>
  );
}

export function Lead({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-base" style={{ color: "var(--muted)", maxWidth: "68ch", margin: "0 0 0" }}>
      {children}
    </p>
  );
}

/* ── Flow diagram shared component ─────────────────────── */
function FlowDiagram({
  nodes,
}: {
  nodes: { label: string; type?: "decision" | "branch" | "default" }[];
}) {
  return (
    <div
      className="flex items-center flex-wrap gap-2 mt-4 rounded-[16px] p-4"
      style={{ background: "var(--surface-2)" }}
    >
      {nodes.map((node, i) => (
        <span key={i} className="flex items-center gap-2">
          <span
            className="flow-node-hover rounded-[10px] px-3 py-2 text-sm font-bold select-none"
            style={{
              background:
                node.type === "decision"
                  ? "var(--indigo)"
                  : node.type === "branch"
                  ? "var(--teal)"
                  : "var(--surface)",
              color:
                node.type === "decision" || node.type === "branch"
                  ? "white"
                  : "var(--ink)",
              border:
                node.type === "decision" || node.type === "branch"
                  ? "none"
                  : "1px solid var(--line)",
              fontSize: node.type === "branch" ? "0.78rem" : "0.82rem",
              fontWeight: node.type === "branch" ? 600 : 700,
            }}
          >
            {node.label}
          </span>
          {i < nodes.length - 1 && (
            <span style={{ color: "var(--muted)", fontWeight: 900 }}>→</span>
          )}
        </span>
      ))}
    </div>
  );
}

/* ── Section 1 — Agent Anatomy ──────────────────────────── */
export function AnatomySection() {
  return (
    <section
      id="anatomy"
      className="rounded-[22px] p-8 md:p-[34px] scroll-mt-24"
      style={card}
    >
      <SectionKicker>Begin here</SectionKicker>
      <SectionHeading>Agent Anatomy</SectionHeading>
      <Lead>Every agent, no matter what it&apos;s for, is made of the same six parts.</Lead>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mt-5">
        {anatomyItems.map((item, i) => (
          <div
            key={item.num}
            className="anatomy-hover rounded-[14px] px-3 py-3.5 text-center select-none"
            style={{
              background: item.highlight ? "var(--amber)" : "var(--surface-2)",
              color: item.highlight ? "white" : "inherit",
              transitionDelay: `${i * 40}ms`,
            }}
          >
            <div
              className="font-mono text-[0.7rem]"
              style={{ color: item.highlight ? "rgba(255,255,255,.85)" : "var(--muted)" }}
            >
              {item.num}
            </div>
            <h4 className="font-bold my-1.5" style={{ fontSize: "0.92rem" }}>
              {item.title}
            </h4>
            <p
              className="m-0"
              style={{
                fontSize: "0.76rem",
                color: item.highlight ? "rgba(255,255,255,.92)" : "var(--muted)",
              }}
            >
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Section 2 — Our Method ─────────────────────────────── */
export function MethodSection() {
  return (
    <section
      id="method"
      className="rounded-[22px] p-8 md:p-[34px] scroll-mt-24"
      style={card}
    >
      <SectionKicker>How we build any agent</SectionKicker>
      <SectionHeading>
        Our Method: Ideate → Prompt → Build → Task → QA/Improve
      </SectionHeading>
      <Lead>
        A repeatable method — reusable for any agent, on any platform, for any process.
      </Lead>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mt-4">
        {methodSteps.map((s, i) => (
          <div
            key={s.n}
            className="method-hover rounded-[16px] p-4"
            style={{
              border: "2px solid var(--line)",
              background: "var(--surface)",
              transitionDelay: `${i * 50}ms`,
            }}
          >
            <span
              className="inline-grid place-items-center w-[26px] h-[26px] rounded-full text-white font-extrabold mb-2"
              style={{ background: "var(--indigo)", fontSize: "0.78rem" }}
            >
              {s.n}
            </span>
            <h4 className="font-bold mb-1.5" style={{ fontSize: "0.98rem", margin: "0 0 6px" }}>
              {s.title}
            </h4>
            <p className="m-0" style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Section 3 — Meridian & Priya ───────────────────────── */
export function CompanySection() {
  return (
    <section
      id="company"
      className="rounded-[22px] p-8 md:p-[34px] scroll-mt-24"
      style={card}
    >
      <SectionKicker>Today&apos;s scenario</SectionKicker>
      <SectionHeading>Meridian Home Goods — meet Priya</SectionHeading>
      <Lead>
        A household products distributor selling through retail partners — no industry expertise needed to follow along.
      </Lead>

      <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-5 mt-5 items-start">
        {/* Persona card */}
        <div
          className="card-hover rounded-[18px] p-5 text-white"
          style={{
            background: "linear-gradient(135deg, var(--indigo), var(--indigo-dark))",
          }}
        >
          <div
            className="grid place-items-center w-[54px] h-[54px] rounded-full font-black text-white mb-3"
            style={{ background: "var(--amber)", fontSize: "1.3rem" }}
          >
            P
          </div>
          <h3 className="font-bold mb-0.5" style={{ fontSize: "1.2rem", margin: "0 0 2px" }}>
            Priya
          </h3>
          <div className="mb-3" style={{ color: "rgba(255,255,255,.78)", fontSize: "0.85rem" }}>
            Accounts Receivable Coordinator, Meridian Home Goods
          </div>
          <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,.88)", margin: 0 }}>
            Reviews every partner request for return credits, checking each one against company policy before
            approving, rejecting, or asking for more information.
          </p>
        </div>

        {/* Pain points */}
        <div>
          <h4 className="font-bold mb-2.5" style={{ fontSize: "1rem", margin: "0 0 10px" }}>
            Her pain points
          </h4>
          <ul className="m-0 p-0 list-none grid gap-2.5">
            {[
              "Every request needs the same manual policy check — slow, and inconsistent depending on the day",
              "Incomplete requests mean guessing or letting them sit unanswered for days",
              "No clean, structured record of what was approved, rejected, or still pending",
              "Getting a decision wrong has a direct, easy-to-grasp cost: real money, not just inconvenience",
            ].map((point, i) => (
              <li
                key={i}
                className="list-item-hover rounded-[12px] px-3.5 py-2.5"
                style={{ background: "var(--surface-2)", fontSize: "0.88rem" }}
              >
                <span style={{ color: "var(--rose)", marginRight: 8, fontSize: "0.6rem", verticalAlign: "middle" }}>
                  ●
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── Section 4 — The Solution ───────────────────────────── */
export function SolutionSection() {
  return (
    <section
      id="solution"
      className="rounded-[22px] p-8 md:p-[34px] scroll-mt-24"
      style={card}
    >
      <SectionKicker>What we&apos;re building</SectionKicker>
      <SectionHeading>The Solution — a policy-checking credit agent</SectionHeading>
      <Lead>
        An agent that reads each partner request, checks it against Meridian&apos;s policy, and takes one of three
        actions — never sending anything without Priya&apos;s review.
      </Lead>

      <FlowDiagram
        nodes={[
          { label: "Email arrives" },
          { label: "Extract details" },
          { label: "Check vs. policy", type: "decision" },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-4">
        {[
          { tag: "Under $2,000", title: "Approve", desc: "Direct approval drafted for the partner.", bg: "#0e9f6e" },
          { tag: "$2,000 or more", title: "Sign-off", desc: "Acknowledgment drafted, routed to the Finance Manager.", bg: "var(--amber)" },
          { tag: "Outside policy", title: "Reject", desc: "Rejection drafted, with an escalation option noted.", bg: "var(--rose)" },
        ].map((b) => (
          <div
            key={b.title}
            className="branch-hover rounded-[14px] p-4 text-white select-none"
            style={{ background: b.bg }}
          >
            <div
              className="font-mono uppercase mb-1.5"
              style={{ fontSize: "0.68rem", letterSpacing: "0.06em", opacity: 0.85 }}
            >
              {b.tag}
            </div>
            <h4 className="font-bold mb-1.5" style={{ fontSize: "1.02rem", margin: "0 0 6px" }}>
              {b.title}
            </h4>
            <p className="m-0" style={{ fontSize: "0.82rem", opacity: 0.95 }}>
              {b.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Section 5 — Ideate ─────────────────────────────────── */
export function IdeateSection() {
  return (
    <section
      id="ideate"
      className="rounded-[22px] p-8 md:p-[34px] scroll-mt-24"
      style={card}
    >
      <SectionKicker>Step 1 of our method</SectionKicker>
      <SectionHeading>Ideate — sketch it in FigJam</SectionHeading>
      <Lead>
        Sketch Priya&apos;s workflow using the anatomy framework, then stress-test it with edge cases before touching Copilot.
      </Lead>

      <FlowDiagram
        nodes={[
          { label: "Request in" },
          { label: "Extract fields" },
          { label: "Policy check?", type: "decision" },
          { label: "Approve", type: "branch" },
          { label: "Sign-off", type: "branch" },
          { label: "Reject", type: "branch" },
        ]}
      />

      <ul className="m-0 p-0 list-none grid gap-2.5 mt-4">
        {[
          "What if the delivery date or discovery date is missing entirely?",
          "What if the requested amount sits right at the $2,000 threshold?",
          "What if documentation is referenced in the email but nothing is actually attached?",
          "What if the request doesn't include an order reference at all?",
        ].map((q, i) => (
          <li
            key={i}
            className="list-item-hover rounded-[12px] px-3.5 py-3"
            style={{ background: "var(--surface-2)", fontSize: "0.92rem" }}
          >
            <span style={{ color: "var(--indigo)", marginRight: 10, fontWeight: 900 }}>→</span>
            {q}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── Section 6 — Policy Documents ──────────────────────── */
export function DocumentsSection() {
  const docs = [
    {
      icon: "📄",
      title: "Returns & Credit Policy",
      desc: "The core rules: 30-day window, 31–90 day documentation requirement, $2,000 sign-off threshold.",
    },
    {
      icon: "📄",
      title: "Discount & Payment Terms",
      desc: "Volume discount and payment-term extension rules.",
    },
    {
      icon: "📄",
      title: "Worked Examples",
      desc: "Five solved cases showing how to apply policy to messy real text.",
    },
    {
      icon: "📄",
      title: "Tracking Sheet Fields",
      desc: "Exact column definitions so every logged row stays consistent.",
    },
    {
      icon: "📄",
      title: "Escalation & Routing Guide",
      desc: "Who to route to and why.",
    },
  ];

  return (
    <section
      id="documents"
      className="rounded-[22px] p-8 md:p-[34px] scroll-mt-24"
      style={card}
    >
      <SectionKicker>What makes the agent accurate</SectionKicker>
      <SectionHeading>Policy Reference Documents</SectionHeading>
      <Lead>Five short documents given to the agent as reference.</Lead>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
        {docs.map((doc, i) => (
          <div
            key={doc.title}
            className="card-hover rounded-[14px] p-3.5"
            style={{
              border: "1px solid var(--line)",
              background: "var(--surface-2)",
              transitionDelay: `${i * 40}ms`,
            }}
          >
            <span style={{ fontSize: "1.1rem" }}>{doc.icon}</span>
            <h4 className="font-bold" style={{ fontSize: "0.88rem", margin: "8px 0 4px" }}>
              {doc.title}
            </h4>
            <p className="m-0" style={{ fontSize: "0.76rem", color: "var(--muted)" }}>
              {doc.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
