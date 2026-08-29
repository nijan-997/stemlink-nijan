import Image from "next/image";

export function WrapUpSection() {
  return (
    <section className="ct-section ct-wrap" id="questions">
      <div className="ct-eyebrow">10 · Let&apos;s wrap up</div>
      <h2>Time to shoot your questions</h2>
      <p className="ct-muted ct-wrap-lede">
        Ask now if something&apos;s on your mind — or scan below if you want to
        reach out later.
      </p>
      <div className="ct-qr-card">
        <div className="ct-qr-frame">
          <Image
            src="/nijan_m.svg"
            alt="Scan to save contact details"
            width={156}
            height={156}
            className="block"
            priority
          />
        </div>
        <p className="ct-qr-title">Feel free to reach out anytime</p>
        <p className="ct-qr-sub">Scan to save my contact details</p>
      </div>
    </section>
  );
}
