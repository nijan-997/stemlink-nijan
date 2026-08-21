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
  const responsibilities = [
    {
      icon: "🔍",
      title: "Review",
      desc: "Checks every request against policy — return windows, documentation, and approval thresholds.",
    },
    {
      icon: "⚖️",
      title: "Decide",
      desc: "Approve directly, reject with explanation, or escalate for manager sign-off when it exceeds her authority.",
    },
    {
      icon: "✉️",
      title: "Communicate",
      desc: "Drafts a clear response to the partner — confirming a credit, explaining a rejection, or flagging review.",
    },
    {
      icon: "📋",
      title: "Log",
      desc: "Keeps an auditable record of every request: approved, rejected, or still pending.",
    },
  ];

  return (
    <section
      id="company"
      className="rounded-[22px] p-8 md:p-[34px] scroll-mt-24"
      style={card}
    >
      <SectionKicker>Today&apos;s scenario</SectionKicker>
      <SectionHeading>The Company &amp; The Person</SectionHeading>
      <Lead>
        Real context, zero jargon. Here&apos;s who we&apos;re building for and why it matters.
      </Lead>

      {/* ── Row 1: Meridian Company ─────────────────── */}
      <div
        className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-5 mt-6 rounded-[18px] overflow-hidden"
        style={{ border: "1px solid var(--line)", background: "var(--surface-2)" }}
      >
        {/* Warehouse illustration */}
        <div
          className="flex items-center justify-center p-6"
          style={{ background: "var(--surface)" }}
        >
          <img
            src="/meridian-warehouse.jpg"
            alt="Meridian Home Goods warehouse illustration"
            style={{
              width: "100%",
              maxWidth: "340px",
              borderRadius: "12px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Company info */}
        <div className="p-6 flex flex-col justify-center gap-4">
          <div>
            <div
              className="uppercase font-extrabold mb-1"
              style={{ fontSize: "0.68rem", letterSpacing: "0.1em", color: "var(--indigo)" }}
            >
              The Company
            </div>
            <h3 className="font-bold" style={{ fontSize: "1.22rem", margin: "0 0 6px" }}>
              Meridian Home Goods
            </h3>
            <p style={{ fontSize: "0.88rem", color: "var(--muted)", margin: 0, lineHeight: 1.6 }}>
              A household goods distributor supplying cookware, storage solutions, and everyday home essentials.
              Meridian runs a <strong style={{ color: "var(--ink)" }}>B2B model</strong> — its customers aren&apos;t
              shoppers, they&apos;re retail partner businesses who bulk-order and resell.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Model", value: "B2B Only" },
              { label: "Customers", value: "Retail Partners" },
              { label: "Issues", value: "Credits & Returns" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[12px] p-3 text-center"
                style={{ background: "var(--surface)", border: "1px solid var(--line)" }}
              >
                <div className="font-bold" style={{ fontSize: "0.92rem" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: 2 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div
            className="rounded-[12px] px-4 py-3"
            style={{ background: "var(--surface)", border: "1px solid var(--line)", fontSize: "0.84rem", color: "var(--muted)", lineHeight: 1.55 }}
          >
            <span style={{ color: "var(--amber)", marginRight: 6 }}>↗</span>
            Partners raise issues like damaged shipments, product defects after delivery, or requests for special payment terms — all needing a consistent policy response.
          </div>
        </div>
      </div>

      {/* ── Row 2: Priya Persona ─────────────────────── */}
      <div
        className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-0 mt-5 rounded-[18px] overflow-hidden"
        style={{ border: "1px solid var(--line)" }}
      >
        {/* Priya portrait + identity */}
        <div
          className="flex flex-col items-center justify-end p-6 gap-0 relative"
          style={{
            background: "linear-gradient(160deg, var(--indigo-dark) 0%, var(--indigo) 100%)",
            minHeight: "320px",
          }}
        >
          <img
            src="/priya-persona.jpg"
            alt="Priya — Accounts Receivable Coordinator"
            style={{
              width: "100%",
              maxWidth: "210px",
              objectFit: "contain",
              objectPosition: "bottom",
              borderRadius: "10px 10px 0 0",
              marginBottom: "-24px",
              position: "relative",
              zIndex: 1,
            }}
          />
          <div
            className="w-full rounded-[12px] px-4 py-3 text-white text-center"
            style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)", position: "relative", zIndex: 2 }}
          >
            <div className="font-bold" style={{ fontSize: "1.05rem" }}>Priya</div>
            <div style={{ fontSize: "0.76rem", opacity: 0.8, marginTop: 2 }}>
              Accounts Receivable Coordinator
            </div>
          </div>
        </div>

        {/* Responsibilities + insight */}
        <div className="p-6 flex flex-col gap-4" style={{ background: "var(--surface-2)" }}>
          <div>
            <div
              className="uppercase font-extrabold mb-1"
              style={{ fontSize: "0.68rem", letterSpacing: "0.1em", color: "var(--indigo)" }}
            >
              The Person
            </div>
            <p style={{ fontSize: "0.88rem", color: "var(--muted)", margin: "0 0 12px", lineHeight: 1.6 }}>
              Priya sits at the intersection of finance and partner relations. Every complaint or request that
              involves money lands on her desk first.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {responsibilities.map((r) => (
              <div
                key={r.title}
                className="card-hover rounded-[12px] p-3"
                style={{ background: "var(--surface)", border: "1px solid var(--line)" }}
              >
                <div style={{ fontSize: "1.1rem", marginBottom: 5 }}>{r.icon}</div>
                <div className="font-bold" style={{ fontSize: "0.88rem", marginBottom: 3 }}>
                  {r.title}
                </div>
                <p className="m-0" style={{ fontSize: "0.76rem", color: "var(--muted)", lineHeight: 1.5 }}>
                  {r.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Key insight callout */}
          <div
            className="rounded-[12px] px-4 py-3 flex gap-3 items-start"
            style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}
          >
            <span style={{ fontSize: "1.1rem", flexShrink: 0, marginTop: 1 }}>💡</span>
            <p className="m-0" style={{ fontSize: "0.82rem", color: "var(--ink)", lineHeight: 1.55 }}>
              <strong>She&apos;s the human checkpoint</strong> between &ldquo;a partner raised an issue&rdquo; and
              &ldquo;the company took action&rdquo; — responsible for making sure policy gets applied the same
              way every time, regardless of how busy the day is.
            </p>
          </div>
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

/* ── Ideate diagram helpers ─────────────────────────────── */
function DiagramArrow({ color = "var(--muted)" }: { color?: string }) {
  return (
    <div className="flex justify-center py-1" style={{ color, fontWeight: 900, fontSize: "1rem" }}>
      ↓
    </div>
  );
}

function FrameworkComparisonDiagram() {
  const rows = [
    {
      left: { title: "Trigger", sub: "What starts the agent running", highlight: false },
      right: {
        main: "A refund/credit request email arrives",
        sub: "e.g. from BrightMart, requesting a credit",
        variant: "default" as const,
      },
    },
    {
      left: { title: "Input / Context", sub: "What information it has to work with", highlight: false },
      right: {
        main: "Partner name, order ref, delivery date, discovery date, defect description, amount",
        sub: "",
        variant: "default" as const,
      },
    },
    {
      left: { title: "AI Action", sub: "What it figures out or decides", highlight: false },
      right: {
        main: "Classify the request against policy: Compliant or Non-Compliant",
        sub: "",
        variant: "default" as const,
      },
    },
    {
      left: { title: "Tool / Action", sub: "What it does — branches here", highlight: true },
      right: {
        main: "Always logs the request. Then branches:",
        sub: "",
        variant: "amber" as const,
        branches: [
          { label: "Approve", color: "#0e9f6e" },
          { label: "Sign-off", color: "var(--amber)" },
          { label: "Reject", color: "var(--rose)" },
        ],
      },
    },
    {
      left: { title: "Human Review", sub: "Where a person checks before anything happens", highlight: false },
      right: {
        main: "Priya reviews every drafted message",
        sub: "before anything is sent to the partner",
        variant: "teal" as const,
      },
    },
    {
      left: { title: "Output", sub: "The final result", highlight: false },
      right: {
        main: "A logged record + a reviewed reply",
        sub: "sent, or held pending partner clarification",
        variant: "default" as const,
      },
    },
  ];

  const rightStyles = {
    default: { background: "var(--surface)", border: "1px solid var(--line)", color: "var(--ink)" },
    amber: { background: "rgba(245,158,11,0.08)", border: "2px solid rgba(245,158,11,0.45)", color: "var(--ink)" },
    teal: { background: "rgba(13,148,136,0.06)", border: "2px solid #0d9488", color: "#0d9488" },
  };

  return (
    <div
      className="mt-5 rounded-[18px] overflow-hidden"
      style={{ border: "1px solid var(--line)", background: "var(--surface-2)" }}
    >
      <div
        className="text-center py-4 px-6"
        style={{ borderBottom: "1px solid var(--line)", background: "var(--surface)" }}
      >
        <h3 className="font-bold m-0" style={{ fontSize: "1.05rem", color: "var(--indigo-dark)" }}>
          From Framework to Practice
        </h3>
      </div>

      <div
        className="grid px-4 md:px-6 pt-4 pb-2 gap-2"
        style={{ gridTemplateColumns: "1fr 32px 1fr" }}
      >
        <div
          className="uppercase font-extrabold text-center"
          style={{ fontSize: "0.68rem", letterSpacing: "0.12em", color: "var(--indigo)" }}
        >
          Agent Anatomy
        </div>
        <div />
        <div
          className="uppercase font-extrabold text-center"
          style={{ fontSize: "0.68rem", letterSpacing: "0.12em", color: "#0e9f6e" }}
        >
          Meridian Credit Agent
        </div>
      </div>

      <div className="flex flex-col gap-2.5 px-4 md:px-6 pb-6">
        {rows.map((row, i) => {
          const rs = rightStyles[row.right.variant];
          return (
            <div
              key={i}
              className="grid items-stretch"
              style={{ gridTemplateColumns: "1fr 32px 1fr" }}
            >
              <div
                className="rounded-[14px] px-4 py-3 text-center text-white flex flex-col justify-center"
                style={{ background: row.left.highlight ? "var(--amber)" : "var(--indigo)" }}
              >
                <div className="font-bold" style={{ fontSize: "0.92rem" }}>
                  {row.left.title}
                </div>
                <div style={{ fontSize: "0.7rem", opacity: 0.85, marginTop: 2 }}>
                  {row.left.sub}
                </div>
              </div>

              <div
                className="flex items-center justify-center"
                style={{
                  color: row.left.highlight ? "var(--amber)" : "var(--muted)",
                  fontSize: "1.05rem",
                  fontWeight: 900,
                }}
              >
                →
              </div>

              <div
                className="rounded-[14px] px-4 py-3 flex flex-col justify-center"
                style={{ background: rs.background, border: rs.border }}
              >
                <div className="font-bold" style={{ fontSize: "0.88rem", color: rs.color }}>
                  {row.right.main}
                </div>
                {row.right.sub && (
                  <div style={{ fontSize: "0.72rem", color: "var(--muted)", marginTop: 3 }}>
                    {row.right.sub}
                  </div>
                )}
                {row.right.branches && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                    {row.right.branches.map((b) => (
                      <span key={b.label} className="font-bold" style={{ fontSize: "0.85rem", color: b.color }}>
                        {b.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AgentBehaviorDiagram() {
  const branches = [
    {
      label: "under $2,000",
      labelColor: "#0e9f6e",
      action: "Approve",
      actionSub: "No further sign-off needed",
      actionBg: "#0e9f6e",
      draft: "Draft Direct Approval Email",
      draftBorder: "#0e9f6e",
    },
    {
      label: "$2,000 or more",
      labelColor: "var(--amber)",
      action: "Sign-off",
      actionSub: "Needs Finance Manager approval",
      actionBg: "var(--amber)",
      draft: "Draft Acknowledgment + Route to Finance Manager",
      draftBorder: "var(--amber)",
    },
    {
      label: "non-compliant",
      labelColor: "var(--rose)",
      action: "Reject",
      actionSub: "Outside policy terms",
      actionBg: "var(--rose)",
      draft: "Draft Rejection + Escalation Note",
      draftBorder: "var(--rose)",
    },
  ];

  return (
    <div
      className="mt-5 rounded-[18px] overflow-hidden"
      style={{ border: "1px solid var(--line)", background: "var(--surface-2)" }}
    >
      <div
        className="text-center py-4 px-6"
        style={{ borderBottom: "1px solid var(--line)", background: "var(--surface)" }}
      >
        <h3 className="font-bold m-0" style={{ fontSize: "1.05rem", color: "var(--indigo-dark)" }}>
          How the Agent Behaves
        </h3>
      </div>

      <div className="px-4 md:px-8 py-6 max-w-[640px] mx-auto">
        {/* Linear steps */}
        {[
          {
            title: "New Request Arrives",
            sub: "Partner emails about a return, credit, or damage claim.",
            border: "1px solid var(--line)",
            bg: "var(--surface)",
            color: "var(--ink)",
          },
          {
            title: "Agent Understands Context",
            sub: "Extracts partner, order ref, dates, defect, amount.",
            border: "2px solid var(--indigo)",
            bg: "var(--surface)",
            color: "var(--ink)",
          },
          {
            title: "Checks Against Policy",
            sub: "Returns & Credit Policy, thresholds, documentation rules.",
            border: "2px solid var(--indigo)",
            bg: "var(--surface)",
            color: "var(--ink)",
          },
        ].map((step, i) => (
          <div key={step.title}>
            {i > 0 && <DiagramArrow />}
            <div
              className="rounded-[14px] px-5 py-3.5 text-center mx-auto"
              style={{ background: step.bg, border: step.border, maxWidth: "420px" }}
            >
              <div className="font-bold" style={{ fontSize: "0.92rem", color: step.color }}>
                {step.title}
              </div>
              <div style={{ fontSize: "0.74rem", color: "var(--muted)", marginTop: 3 }}>
                {step.sub}
              </div>
            </div>
          </div>
        ))}

        <DiagramArrow color="var(--indigo)" />

        {/* Decision diamond */}
        <div className="flex justify-center">
          <div
            className="text-white font-bold text-center flex items-center justify-center"
            style={{
              width: "148px",
              height: "148px",
              background: "var(--indigo)",
              transform: "rotate(45deg)",
              borderRadius: "8px",
            }}
          >
            <span style={{ transform: "rotate(-45deg)", fontSize: "0.82rem", lineHeight: 1.35, padding: "0 8px" }}>
              Classify &amp;
              <br />
              Choose Path
            </span>
          </div>
        </div>

        <DiagramArrow color="var(--indigo-dark)" />

        {/* Always log */}
        <div
          className="rounded-full px-6 py-3 text-center text-white mx-auto"
          style={{ background: "var(--indigo-dark)", maxWidth: "340px" }}
        >
          <div className="font-bold" style={{ fontSize: "0.9rem" }}>
            Always: Log to Tracker
          </div>
          <div style={{ fontSize: "0.72rem", opacity: 0.85, marginTop: 2 }}>
            Happens regardless of which path is chosen.
          </div>
        </div>

        {/* Branch spread */}
        <div className="relative mt-2 mb-1" style={{ height: "28px" }}>
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0"
            style={{ width: "2px", height: "14px", background: "var(--line)" }}
          />
          <div
            className="absolute left-[16.67%] right-[16.67%] top-[14px]"
            style={{ height: "2px", background: "var(--line)" }}
          />
          {[16.67, 50, 83.33].map((pct) => (
            <div
              key={pct}
              className="absolute top-[14px]"
              style={{
                left: `${pct}%`,
                transform: "translateX(-50%)",
                width: "2px",
                height: "14px",
                background: "var(--line)",
              }}
            />
          ))}
        </div>

        {/* Three branches */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {branches.map((b) => (
            <div key={b.action} className="flex flex-col items-center text-center">
              <div
                className="font-bold mb-2"
                style={{ fontSize: "0.72rem", color: b.labelColor, fontStyle: "italic" }}
              >
                {b.label}
              </div>
              <div
                className="rounded-[14px] px-4 py-3 text-white w-full"
                style={{ background: b.actionBg }}
              >
                <div className="font-bold" style={{ fontSize: "0.92rem" }}>
                  {b.action}
                </div>
                <div style={{ fontSize: "0.68rem", opacity: 0.9, marginTop: 2 }}>
                  {b.actionSub}
                </div>
              </div>
              <DiagramArrow color={b.labelColor} />
              <div
                className="rounded-[12px] px-3 py-2.5 w-full"
                style={{
                  background: "var(--surface)",
                  border: `2px solid ${b.draftBorder}`,
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  lineHeight: 1.4,
                }}
              >
                {b.draft}
              </div>
            </div>
          ))}
        </div>

        {/* Converge */}
        <div className="relative mt-1 mb-1" style={{ height: "28px" }}>
          {[16.67, 50, 83.33].map((pct) => (
            <div
              key={pct}
              className="absolute top-0"
              style={{
                left: `${pct}%`,
                transform: "translateX(-50%)",
                width: "2px",
                height: "14px",
                background: "var(--line)",
              }}
            />
          ))}
          <div
            className="absolute left-[16.67%] right-[16.67%] top-[14px]"
            style={{ height: "2px", background: "var(--line)" }}
          />
          <div
            className="absolute left-1/2 -translate-x-1/2 top-[14px]"
            style={{ width: "2px", height: "14px", background: "var(--line)" }}
          />
        </div>

        {/* Human review */}
        <div
          className="rounded-[14px] px-5 py-3.5 text-center mx-auto"
          style={{
            background: "var(--surface)",
            border: "2px solid var(--teal)",
            maxWidth: "420px",
          }}
        >
          <div className="font-bold" style={{ fontSize: "0.92rem", color: "var(--teal)" }}>
            Priya Reviews Every Draft
          </div>
          <div style={{ fontSize: "0.74rem", color: "var(--muted)", marginTop: 3 }}>
            Nothing sends without her check.
          </div>
        </div>

        <DiagramArrow color="var(--indigo)" />

        {/* Final output */}
        <div
          className="rounded-[14px] px-5 py-3.5 text-center text-white mx-auto"
          style={{ background: "var(--indigo)", maxWidth: "420px" }}
        >
          <div className="font-bold" style={{ fontSize: "0.92rem" }}>
            Sent, or Held Pending Sign-off
          </div>
          <div style={{ fontSize: "0.74rem", opacity: 0.85, marginTop: 3 }}>
            Every request ends logged, reviewed, and resolved.
          </div>
        </div>
      </div>
    </div>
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
        Sketch Priya&apos;s workflow using the anatomy framework, then map how the agent behaves before touching Copilot.
      </Lead>

      <FrameworkComparisonDiagram />
      <AgentBehaviorDiagram />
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
