export default function CreativeHeroSection() {
  return (
    <section className="ct-hero">
      <div className="ct-hero-main">
        <div className="ct-kicker">Session 6 · Creatives Track Finale</div>
        <h1>The Front Desk</h1>
        <p className="ct-lede">
          One AI receptionist that reads an incoming comment, checks it against
          real brand documentation, and never replies without a human reading it
          first.
        </p>
        <div className="ct-outcome">
          <strong>Session outcome:</strong> a working comment-handling
          automation, tested against three real situations, and a one-page map
          of how the same skeleton works for any inbound signal.
        </div>
      </div>
      <aside className="ct-hero-side">
        <div className="ct-facts">
          <div className="ct-fact">
            <span>Company</span>
            <b>Noor</b>
          </div>
          <div className="ct-fact">
            <span>Persona</span>
            <b>Amaya, Social Manager</b>
          </div>
          <div className="ct-fact">
            <span>Canvas</span>
            <b>n8n + Claude (OpenRouter)</b>
          </div>
          <div className="ct-fact">
            <span>Primary build</span>
            <b>Comment → reviewed reply</b>
          </div>
        </div>
      </aside>
    </section>
  );
}
