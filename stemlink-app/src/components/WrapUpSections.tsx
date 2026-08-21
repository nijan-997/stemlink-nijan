import Image from "next/image";
import { SectionHeading, SectionKicker, Lead } from "@/components/Sections";

const card = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  boxShadow: "var(--shadow)",
};

const anatomyTags = [
  "Trigger",
  "Input",
  "AI Action",
  "Tool/Action",
  "Human Review",
  "Output",
];

export function YourTurnSection() {
  return (
    <section
      id="your-turn"
      className="rounded-[22px] p-8 md:p-[34px] scroll-mt-24"
      style={card}
    >
      <SectionKicker>Before we wrap</SectionKicker>
      <SectionHeading>Your Turn</SectionHeading>
      <Lead>
        Same six boxes we just used for Priya — now pointed at your own work.
      </Lead>

      <div
        className="mt-6 rounded-[20px] p-5 md:p-6 overflow-hidden relative"
        style={{
          background:
            "linear-gradient(135deg, var(--indigo) 0%, #4338ca 55%, var(--indigo-dark) 100%)",
          boxShadow: "0 20px 50px rgba(79, 70, 229, 0.28)",
        }}
      >
        <div
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />
        <div
          className="absolute -bottom-20 -left-10 w-56 h-56 rounded-full pointer-events-none"
          style={{ background: "rgba(245,166,35,0.08)" }}
        />

        <div className="relative flex flex-col md:flex-row gap-5 md:gap-6 items-start">
          <div
            className="shrink-0 grid place-items-center rounded-full text-white font-extrabold"
            style={{
              width: "88px",
              height: "88px",
              background: "var(--amber)",
              boxShadow: "0 8px 24px rgba(245,166,35,0.45)",
            }}
          >
            <div className="text-center leading-none">
              <div style={{ fontSize: "1.65rem" }}>5</div>
              <div style={{ fontSize: "0.58rem", letterSpacing: "0.08em" }}>
                MINUTES
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3
              className="font-bold text-white m-0"
              style={{ fontSize: "1.15rem", lineHeight: 1.35 }}
            >
              Map one of your own recurring tasks into an agent
            </h3>
            <p
              className="m-0 mt-2.5"
              style={{
                color: "rgba(255,255,255,0.88)",
                fontSize: "0.92rem",
                lineHeight: 1.65,
                maxWidth: "62ch",
              }}
            >
              Pick something that lands on your desk the same way, every time.
              Write down its trigger, its input, what it needs to decide, what it
              should do, where you&apos;d want to check it, and what comes out
              the other end.
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {anatomyTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full font-semibold"
                  style={{
                    fontSize: "0.76rem",
                    padding: "6px 12px",
                    background: "rgba(255,255,255,0.14)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    color: "white",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuestionsContactSection() {
  return (
    <section
      id="questions"
      className="rounded-[22px] p-8 md:p-10 scroll-mt-24 text-center"
      style={{
        ...card,
        background:
          "linear-gradient(180deg, var(--surface) 0%, rgba(240, 238, 251, 0.65) 100%)",
      }}
    >
      <SectionKicker>Let&apos;s wrap up</SectionKicker>
      <SectionHeading>Time to shoot your questions</SectionHeading>
      <p
        className="m-0 mx-auto"
        style={{
          color: "var(--muted)",
          fontSize: "0.95rem",
          maxWidth: "42ch",
          lineHeight: 1.6,
        }}
      >
        Ask now if something&apos;s on your mind — or scan below if you want to
        reach out later.
      </p>

      <div
        className="mt-7 mx-auto inline-flex flex-col items-center rounded-[20px] px-8 py-7"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--line)",
          boxShadow: "0 12px 40px rgba(79, 70, 229, 0.08)",
        }}
      >
        <div
          className="rounded-[16px] p-3 mb-4"
          style={{
            background: "white",
            border: "1px solid var(--line)",
            boxShadow: "inset 0 0 0 4px var(--surface-2)",
          }}
        >
          <Image
            src="/nijan_m.svg"
            alt="Scan to save contact details"
            width={156}
            height={156}
            className="block"
            priority
          />
        </div>
        <p
          className="m-0 font-semibold"
          style={{ fontSize: "0.88rem", color: "var(--ink)" }}
        >
          Feel free to reach out anytime
        </p>
        <p
          className="m-0 mt-1"
          style={{ fontSize: "0.78rem", color: "var(--muted)" }}
        >
          Scan to save my contact details
        </p>
      </div>
    </section>
  );
}
