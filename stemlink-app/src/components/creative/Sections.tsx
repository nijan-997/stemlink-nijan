function Tag({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`ct-tag ${className}`.trim()}>{children}</span>;
}

function Callout({
  title,
  children,
  tone,
}: {
  title: string;
  children: React.ReactNode;
  tone?: "blue" | "teal";
}) {
  return (
    <div className={`ct-callout${tone ? ` ${tone}` : ""}`}>
      <strong>{title}</strong>
      {children}
    </div>
  );
}

function Chain({
  nodes,
  label,
}: {
  label: string;
  nodes: { kicker: string; title: string; detail: string }[];
}) {
  return (
    <div className="ct-chain" aria-label={label}>
      {nodes.map((node) => (
        <div className="ct-node" key={node.kicker}>
          <small>{node.kicker}</small>
          <b>{node.title}</b>
          <span>{node.detail}</span>
        </div>
      ))}
    </div>
  );
}

export function RecapSection() {
  return (
    <section className="ct-section" id="recap">
      <div className="ct-eyebrow">01 · Where we left off</div>
      <h2>You already built the brand&apos;s memory</h2>
      <p>
        Last session, you built a structured brand folder — voice, colors,
        fonts, templates — and used it to keep AI-generated content on-brand.
        You also saw your first node-based canvas, chaining image → prompt →
        video, one output feeding the next.
      </p>
      <Chain
        label="Prior session progression"
        nodes={[
          { kicker: "Session 1", title: "Strategy & audience", detail: "ICP, brand voice, verifier's rule." },
          { kicker: "Session 2", title: "Creative system", detail: "Character bible, hybrid production." },
          { kicker: "Session 3", title: "Video & agent mode", detail: "Storyboards, iteration, campaigns." },
          { kicker: "Session 4", title: "Content & design system", detail: "Brand folders, node workflows, verification." },
          { kicker: "Session 5", title: "Performance", detail: "Funnel, attribution, testing." },
          { kicker: "Today", title: "Automation & handover", detail: "Triggers, human gates, self-improving loop." },
        ]}
      />
      <Callout title="The thread that continues today" tone="blue">
        The rule was always: automate what can be checked, keep judgment human.
        Today that rule gets applied to something new — a message from a real
        person, not a visual asset.
      </Callout>
    </section>
  );
}

export function SubjectSection() {
  return (
    <section className="ct-section" id="subject">
      <div className="ct-eyebrow">02 · Today&apos;s idea</div>
      <h2>One system, not seven tools</h2>
      <p>
        Every business in this room already has a &ldquo;front desk&rdquo;
        moment — a message lands, someone sorts it, someone replies, someone
        senior signs off. Today we build that moment as a system: one that
        reads, checks itself against real brand rules, and hands control back to
        a person before anything goes out.
      </p>
      <div className="ct-grid3">
        <article className="ct-card">
          <Tag>Read</Tag>
          <h3>Understand the message</h3>
          <p>Classify what kind of comment this actually is.</p>
        </article>
        <article className="ct-card">
          <Tag className="gold">Check</Tag>
          <h3>Consult the brand</h3>
          <p>Ground every claim in real documentation, not guesswork.</p>
        </article>
        <article className="ct-card">
          <Tag className="green">Hand back</Tag>
          <h3>Human decides</h3>
          <p>Nothing posts until a person reads it.</p>
        </article>
      </div>
    </section>
  );
}

export function ScenarioSection() {
  return (
    <section className="ct-section" id="scenario">
      <div className="ct-eyebrow">03 · The scenario</div>
      <h2>Meet Noor, and Amaya</h2>
      <p className="ct-muted">
        Two sides of the same problem: a brand built on honesty, and one person
        holding the front line.
      </p>

      <div className="ct-cast">
        <article className="ct-cast-card">
          <div className="ct-cast-art">
            <span className="ct-cast-art-label">The shop</span>
            <img
              src="/noor-shop.png"
              alt="Noor shop — low-poly storefront illustration"
              width={675}
              height={675}
            />
          </div>
          <div className="ct-cast-body">
            <div className="ct-cast-tags">
              <Tag className="noor">Noor</Tag>
              <Tag className="noor-sage">Colombo</Tag>
            </div>
            <p className="ct-cast-kicker">The company</p>
            <h3>Honesty over hype</h3>
            <p>
              Noor is a small Colombo-based brand — tea, home fragrance, and
              skincare — built on one idea: never exaggerate. Natural
              ingredients, small-batch production, no oversold claims. People
              buy again because the last order matched what was promised.
            </p>
            <div className="ct-cast-stats">
              <div className="ct-cast-stat">
                <b>Tea</b>
                <span>Product line</span>
              </div>
              <div className="ct-cast-stat">
                <b>Fragrance</b>
                <span>Product line</span>
              </div>
              <div className="ct-cast-stat">
                <b>Skincare</b>
                <span>Product line</span>
              </div>
            </div>
            <div className="ct-insight">
              <span className="mark">!</span>
              <span>
                <strong>Brand risk lives in the replies.</strong> One
                overpromise, one guessed ingredient, one templated tone — and
                the public page that earns trust is the same page that can
                break it.
              </span>
            </div>
          </div>
        </article>

        <article className="ct-cast-card amaya">
          <div className="ct-cast-art amaya">
            <span className="ct-cast-art-label">The person</span>
            <img
              src="/amaya.png"
              alt="Amaya — Noor social manager, low-poly portrait"
              width={675}
              height={675}
            />
          </div>
          <div className="ct-cast-body">
            <div className="ct-cast-tags">
              <Tag className="noor-sage">Amaya · Social Manager</Tag>
            </div>
            <p className="ct-cast-kicker">The person</p>
            <h3>The entire front line</h3>
            <p>
              Amaya is Noor&apos;s only social media person. She runs Instagram,
              plans content, and — without anyone deciding it should be this way
              — answers every comment, DM, and &ldquo;does this contain
              X&rdquo; question herself, in whatever gap she can find.
            </p>
            <div className="ct-duty-grid">
              <div className="ct-duty">
                <b>Same six questions</b>
                <span>Ingredients, shipping, returns — retyped from memory every time.</span>
              </div>
              <div className="ct-duty">
                <b>No system of record</b>
                <span>&ldquo;How Noor answers this&rdquo; lives only in her head.</span>
              </div>
              <div className="ct-duty">
                <b>Busy-day drift</b>
                <span>Replies get shorter, less considered, less consistent.</span>
              </div>
              <div className="ct-duty">
                <b>AI fear</b>
                <span>Generic tone — or a confident fact that isn&apos;t true.</span>
              </div>
            </div>
            <div className="ct-insight sage">
              <span className="mark">→</span>
              <span>
                <strong>No second check.</strong> Her tiredness on any given
                day becomes the brand&apos;s consistency, for better or worse.
              </span>
            </div>
          </div>
        </article>
      </div>

      <div className="ct-noor-grid">
        <div className="ct-noor-card">
          <h3>What Amaya needs</h3>
          <p>
            Relief from retyping the same answers, and a system she can actually
            trust to check itself against real facts and real tone — not a
            shortcut that quietly increases her risk.
          </p>
        </div>
        <div className="ct-noor-card">
          <h3>What Noor needs</h3>
          <p>
            A way to scale replies without scaling the chance of an off-brand,
            incorrect, or overpromising message reaching a customer.
          </p>
        </div>
      </div>

      <div className="ct-solution-band">
        <Tag className="noor">Our solution</Tag>
        <h3>Drafts, never posts</h3>
        <p>
          An assistant that reads every comment against Noor&apos;s documented
          voice, facts, and boundaries — categorizes it, scores urgency, and
          drafts a reply, or flags it for Amaya if it&apos;s sensitive. It never
          posts on its own. Amaya still makes every call — she&apos;s just no
          longer starting from a blank page, and the brand no longer depends
          entirely on how tired she is that day.
        </p>
      </div>
    </section>
  );
}

export function FrameworkSection() {
  return (
    <section className="ct-section" id="framework">
      <div className="ct-eyebrow">04 · Before we touch n8n</div>
      <h2>The method, and the anatomy</h2>
      <p>
        Two frameworks worth naming out loud before opening the canvas — the
        same discipline applies to any automation, in any tool.
      </p>
      <div className="ct-grid3">
        <article className="ct-card">
          <Tag>1</Tag>
          <h3>Ideate</h3>
          <p>Name the real moment, before naming any tool.</p>
        </article>
        <article className="ct-card">
          <Tag>2</Tag>
          <h3>Map</h3>
          <p>Trigger → decision → output, on paper first.</p>
        </article>
        <article className="ct-card">
          <Tag>3</Tag>
          <h3>Blueprint</h3>
          <p>Who experiences what, at each step.</p>
        </article>
        <article className="ct-card">
          <Tag className="gold">4</Tag>
          <h3>Build</h3>
          <p>Wire the nodes to match the map, not the other way around.</p>
        </article>
        <article className="ct-card">
          <Tag className="gold">5</Tag>
          <h3>Test</h3>
          <p>Normal, vague, and high-risk — on purpose.</p>
        </article>
        <article className="ct-card">
          <Tag className="green">6</Tag>
          <h3>Handover</h3>
          <p>Someone else explains it back to you.</p>
        </article>
      </div>
      <h3>Automation anatomy</h3>
      <Chain
        label="Automation anatomy"
        nodes={[
          { kicker: "Trigger", title: "What starts it", detail: "A Slack command." },
          { kicker: "Parse", title: "What it needs", detail: "Comment + who's handling it." },
          { kicker: "Reason", title: "AI judgment", detail: "Classify, using real docs." },
          { kicker: "Human gate", title: "Who decides", detail: "Amaya, always." },
          { kicker: "Output", title: "What's recorded", detail: "Logged automatically." },
        ]}
      />
    </section>
  );
}

export function FlowSection() {
  return (
    <section className="ct-section" id="flow">
      <div className="ct-eyebrow">05 · The flow, finalized</div>
      <h2>From a pasted comment to a reviewed reply</h2>
      <div className="ct-flow" aria-label="Automation flow">
        <div className="ct-step">
          <Tag>Trigger</Tag>
          <b>Slack command</b>
          <small>comment | name</small>
        </div>
        <div className="ct-arrow">→</div>
        <div className="ct-step">
          <Tag>Parse</Tag>
          <b>Split input</b>
          <small>comment + reviewer</small>
        </div>
        <div className="ct-arrow">→</div>
        <div className="ct-step">
          <Tag className="gold">Classify</Tag>
          <b>Read brand docs</b>
          <small>via AI Agent tools</small>
        </div>
        <div className="ct-arrow">→</div>
        <div className="ct-step">
          <Tag className="gold">Draft</Tag>
          <b>Reply or flag</b>
          <small>+ priority + reasoning</small>
        </div>
      </div>
      <div className="ct-flow short" aria-label="Automation flow continued">
        <div className="ct-step ct-human">
          <Tag className="gold">Human gate</Tag>
          <b>Posted in Slack</b>
          <small>Amaya reads first</small>
        </div>
        <div className="ct-arrow">→</div>
        <div className="ct-step">
          <Tag className="green">Log</Tag>
          <b>Sheet updated</b>
          <small>automatically</small>
        </div>
        <div className="ct-arrow">→</div>
        <div className="ct-step">
          <Tag className="teal">Learn</Tag>
          <b>Docs enriched</b>
          <small>optional write-back</small>
        </div>
      </div>
      <Callout title="Critical distinction" tone="teal">
        The system drafts a suggestion. It never sends. Amaya reading the Slack
        thread and acting on it is the actual &ldquo;send&rdquo; step — the
        automation stops one move short, on purpose.
      </Callout>
      <h3>Tools we&apos;re using</h3>
      <div className="ct-grid2">
        <div className="ct-card">
          <Tag>Slack</Tag>
          <h3>Entry &amp; delivery</h3>
          <p>
            The real slash command trigger, and where the suggested reply lands
            for Amaya to review.
          </p>
        </div>
        <div className="ct-card">
          <Tag className="gold">Google Docs</Tag>
          <h3>Brand memory</h3>
          <p>
            Voice, FAQ, product facts, escalation rules, and what never to
            promise — read live by the Agent.
          </p>
        </div>
        <div className="ct-card">
          <Tag className="green">Google Sheets</Tag>
          <h3>The log</h3>
          <p>
            Every run recorded automatically — comment, category, priority,
            reply, reasoning.
          </p>
        </div>
        <div className="ct-card">
          <Tag className="teal">OpenRouter</Tag>
          <h3>The model</h3>
          <p>
            Claude, called through OpenRouter, doing the actual classifying and
            drafting.
          </p>
        </div>
      </div>
    </section>
  );
}

export function BlueprintSection() {
  return (
    <section className="ct-section" id="blueprint">
      <div className="ct-eyebrow">06 · Service blueprint</div>
      <h2>Same flow, seen as a service</h2>
      <p className="ct-muted">
        A workflow diagram shows what the system does. A service blueprint shows
        who experiences what, at each moment.
      </p>
      <div className="ct-blueprint">
        <div className="ct-lane-row">
          <div className="ct-lane-label">Customer</div>
          <div className="ct-lane-cells">
            <div className="ct-lane-cell">Leaves a comment</div>
            <div className="ct-lane-cell">— waits —</div>
            <div className="ct-lane-cell">— waits —</div>
            <div className="ct-lane-cell">Sees Amaya&apos;s reply</div>
          </div>
        </div>
        <div className="ct-lane-row">
          <div className="ct-lane-label">
            Front-stage
            <br />
            <span style={{ fontWeight: 400, textTransform: "none", color: "#8a8272" }}>
              (Amaya)
            </span>
          </div>
          <div className="ct-lane-cells">
            <div className="ct-lane-cell">Pastes comment into Slack</div>
            <div className="ct-lane-cell">—</div>
            <div className="ct-lane-cell">Reads suggested reply in thread</div>
            <div className="ct-lane-cell">Posts reply herself, on-platform</div>
          </div>
        </div>
        <div className="ct-lane-row">
          <div className="ct-lane-label">
            Back-stage
            <br />
            <span style={{ fontWeight: 400, textTransform: "none", color: "#8a8272" }}>
              (n8n)
            </span>
          </div>
          <div className="ct-lane-cells">
            <div className="ct-lane-cell">Slack trigger fires</div>
            <div className="ct-lane-cell">Agent classifies + drafts</div>
            <div className="ct-lane-cell">Reply posted to thread</div>
            <div className="ct-lane-cell">Sheet logged automatically</div>
          </div>
        </div>
        <div className="ct-lane-row">
          <div className="ct-lane-label">
            Support docs
            <br />
            <span style={{ fontWeight: 400, textTransform: "none", color: "#8a8272" }}>
              (Google Docs)
            </span>
          </div>
          <div className="ct-lane-cells">
            <div className="ct-lane-cell">—</div>
            <div className="ct-lane-cell">
              Voice, FAQ, facts, escalation rules consulted
            </div>
            <div className="ct-lane-cell">—</div>
            <div className="ct-lane-cell">Optionally enriched with new example</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IdeationSection() {
  return (
    <section className="ct-section" id="ideation">
      <div className="ct-eyebrow">07 · Ideation</div>
      <h2>Before the build — the messy part</h2>
      <p className="ct-muted">
        This is what &ldquo;figuring it out&rdquo; actually looked like, before
        it became the clean flow and blueprint you just saw. Each thread got
        scored on how actionable it was — out of 5 — before we committed to it.
      </p>
      <div className="ct-sketch">
        <span className="ct-sketch-tag">
          what even counts as &ldquo;a comment&rdquo;?{" "}
          <b style={{ color: "#b5654a" }}>★ 3/5</b>
        </span>
        <span className="ct-sketch-tag">
          normal / vague / complaint — is that enough?{" "}
          <b style={{ color: "#238b67" }}>★ 5/5</b>
        </span>
        <span className="ct-sketch-tag">
          what if it&apos;s sarcastic??{" "}
          <b style={{ color: "#dbab47" }}>★ 2/5</b>
        </span>
        <span className="ct-sketch-tag">
          who decides &ldquo;urgent&rdquo;?{" "}
          <b style={{ color: "#238b67" }}>★ 4/5</b>
        </span>
        <span className="ct-sketch-tag">
          can it say &ldquo;organic&rdquo;? — no.{" "}
          <b style={{ color: "#238b67" }}>★ 5/5</b>
        </span>
        <span className="ct-sketch-tag">
          what does Amaya actually need to see?{" "}
          <b style={{ color: "#238b67" }}>★ 5/5</b>
        </span>
        <span className="ct-sketch-tag">
          where does &ldquo;the brand&rdquo; even live?{" "}
          <b style={{ color: "#dbab47" }}>★ 3/5</b>
        </span>
      </div>
      <p>
        The 5/5 threads became the actual build: three categories, a 1–5 urgency
        score, and one hard rule — the system never resolves a complaint on its
        own. The low-scoring threads (sarcasm detection, exact wording of
        &ldquo;the brand&rdquo;) were noted, not solved — good next steps, not
        this session&apos;s problem.
      </p>
    </section>
  );
}

export function HandoverSection() {
  return (
    <section className="ct-section" id="handover">
      <div className="ct-eyebrow">10 · The handover</div>
      <h2>Someone else explains it back</h2>
      <p>
        A peer who didn&apos;t build this workflow walks through it, unaided:
        where it starts, where the data goes, where the human steps in, and what
        happens when something goes wrong. If they can explain it without help,
        the system is actually documented — not just working.
      </p>
    </section>
  );
}

export function MapSection() {
  return (
    <section className="ct-section" id="map">
      <div className="ct-eyebrow">11 · What you leave with</div>
      <h2>One page, the whole system</h2>
      <p>
        Every tool, every trigger, every human gate — on a single page. Not the
        n8n file itself, but the map of the pattern, so it can be rebuilt for
        any brand, any signal, any team.
      </p>
      <Callout title="The pattern, not the company" tone="blue">
        Noor was one example. The skeleton — read, check the documentation,
        draft or flag, hand back to a human — works for any inbound signal: a
        comment, a lead, a support ticket, a performance number.
      </Callout>
    </section>
  );
}
