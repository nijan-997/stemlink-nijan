export default function HeroSection() {
  return (
    <section className="py-14 md:py-16" style={{ paddingBottom: "44px" }}>
      <div
        className="grid gap-6"
        style={{
          gridTemplateColumns: "clamp(1fr, 1fr, 1fr)",
        }}
      >
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Main hero card */}
          <div
            className="relative overflow-hidden rounded-[30px] p-8 md:p-12 text-white"
            style={{
              background:
                "linear-gradient(135deg, var(--indigo), var(--indigo-dark))",
              boxShadow: "var(--shadow)",
            }}
          >
            {/* Ambient orb */}
            <div
              className="pointer-events-none absolute right-[-110px] top-[-110px] h-[320px] w-[320px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(245,166,35,.35), transparent 70%)",
              }}
            />
            <div
              className="relative z-10 uppercase tracking-widest text-xs font-extrabold opacity-85 mb-2.5"
              style={{ letterSpacing: "0.12em" }}
            >
              Business Track · Session 5 · 22 Aug 2026
            </div>
            <h1
              className="relative z-10 font-extrabold tracking-tight mb-3"
              style={{
                fontSize: "clamp(1.9rem, 3.6vw, 2.7rem)",
                letterSpacing: "-0.02em",
                margin: "0 0 12px",
              }}
            >
              Workflow Agents
            </h1>
            <p
              className="relative z-10"
              style={{
                maxWidth: "46ch",
                color: "rgba(255,255,255,.86)",
                fontSize: "1.02rem",
                margin: 0,
              }}
            >
              A complete run-of-show for building a real Copilot agent live —
              from agent anatomy, to ideation in FigJam, to a working
              policy-checking agent, tested end to end.
            </p>
          </div>

          {/* Side card */}
          <aside
            className="rounded-[30px] p-7 flex flex-col justify-between gap-4"
            style={{
              background: "var(--surface)",
              boxShadow: "var(--shadow)",
            }}
          >
            <div>
              <div
                className="uppercase tracking-widest text-xs font-extrabold mb-2"
                style={{ letterSpacing: "0.12em", opacity: 0.85, color: "var(--ink)" }}
              >
                The mindset
              </div>
              <h2
                className="font-semibold leading-snug mt-1.5"
                style={{ fontSize: "1.12rem", margin: "6px 0 0" }}
              >
                Sketch it first. Prompt it with help. Build it. Test it for
                real. Fix what&apos;s wrong.
              </h2>
            </div>
            <div
              className="rounded-xl px-3.5 py-3 text-sm font-medium"
              style={{
                fontFamily:
                  "var(--font-mono), ui-monospace, Menlo, Monaco, Consolas, monospace",
                fontSize: "0.8rem",
                background: "var(--surface-2)",
                border: "1px solid var(--line)",
                color: "var(--indigo-dark)",
              }}
            >
              Ideate → Prompt → Build → Task → QA/Improve
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
