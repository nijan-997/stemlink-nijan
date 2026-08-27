import Link from "next/link";
import TopBar from "@/components/TopBar";
import AnimatedSection from "@/components/AnimatedSection";

const tracks = [
  {
    href: "/business-track",
    kicker: "Session 5 · Meridian Home Goods",
    title: "Business Track",
    description:
      "Build a policy-checking Copilot agent — anatomy, FigJam ideation, a live prompt, and real test emails.",
    cta: "Open Business Track →",
    gradient: "linear-gradient(135deg, var(--indigo), var(--indigo-dark))",
  },
  {
    href: "/creative-track",
    kicker: "Session 6 · Noor & Amaya",
    title: "Creative Track",
    description:
      "Build a front-desk comment automation — brand docs, a human gate, and a tested n8n flow.",
    cta: "Open Creative Track →",
    gradient: "linear-gradient(135deg, var(--teal), #0f766e)",
  },
];

export default function Home() {
  const shell = { width: "min(1180px, calc(100% - 32px))", margin: "0 auto" };

  return (
    <>
      <TopBar brand="STEM Link" mark="S" startHref="" />

      <div style={shell}>
        <AnimatedSection>
          <section className="py-14 md:py-20" style={{ paddingBottom: "48px" }}>
            <div
              className="uppercase tracking-widest text-xs font-extrabold mb-3"
              style={{ letterSpacing: "0.12em", color: "var(--indigo)" }}
            >
              AI Foundations Programme
            </div>
            <h1
              className="font-extrabold tracking-tight"
              style={{
                fontSize: "clamp(1.9rem, 3.6vw, 2.7rem)",
                letterSpacing: "-0.02em",
                margin: "0 0 12px",
              }}
            >
              Session guides
            </h1>
            <p
              style={{
                maxWidth: "52ch",
                color: "var(--muted)",
                fontSize: "1.02rem",
                margin: 0,
              }}
            >
              Pick your track. Each guide is a full run-of-show — from the idea
              on paper to a working system with a human in the loop.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
              {tracks.map((track) => (
                <Link
                  key={track.href}
                  href={track.href}
                  className="card-hover relative overflow-hidden rounded-[30px] p-8 md:p-10 text-white block"
                  style={{
                    background: track.gradient,
                    boxShadow: "var(--shadow)",
                    textDecoration: "none",
                    color: "#fff",
                  }}
                >
                  <div
                    className="pointer-events-none absolute right-[-90px] top-[-90px] h-[240px] w-[240px] rounded-full ambient-orb"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(245,166,35,.32), transparent 70%)",
                    }}
                  />
                  <div className="relative z-10">
                    <div
                      className="uppercase tracking-widest text-xs font-extrabold opacity-85 mb-2"
                      style={{ letterSpacing: "0.12em" }}
                    >
                      {track.kicker}
                    </div>
                    <h2
                      className="font-extrabold tracking-tight"
                      style={{
                        fontSize: "clamp(1.5rem, 2.4vw, 2rem)",
                        margin: "0 0 10px",
                      }}
                    >
                      {track.title}
                    </h2>
                    <p
                      style={{
                        color: "rgba(255,255,255,.86)",
                        fontSize: "1rem",
                        margin: "0 0 22px",
                        maxWidth: "42ch",
                      }}
                    >
                      {track.description}
                    </p>
                    <span
                      className="inline-flex items-center font-bold"
                      style={{
                        background: "rgba(255,255,255,0.16)",
                        border: "1px solid rgba(255,255,255,0.28)",
                        borderRadius: "999px",
                        padding: "10px 16px",
                        fontSize: "0.88rem",
                      }}
                    >
                      {track.cta}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </AnimatedSection>
      </div>

      <footer
        className="text-center pb-12 pt-4"
        style={{ color: "var(--muted)", fontSize: "0.82rem" }}
      >
        STEM Link · AI Foundations Programme
      </footer>
    </>
  );
}
