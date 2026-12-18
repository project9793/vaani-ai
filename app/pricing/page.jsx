import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import { FAQS, PLANS } from "@/lib/data";
import { PAYMENTS_CTA, PAYMENTS_ENABLED, PAYMENTS_NOTE } from "@/lib/config";

export const metadata = {
  title: "Pricing — one-time payment, lifetime access | Vaani AI",
  description:
    "Compare Vaani AI plans in INR. Monthly character allowances, voice cloning, voice design and commercial use. No subscriptions.",
};

const MATRIX = [
  ["Monthly characters", "30,000", "150,000", "300,000", "1,000,000"],
  ["Voice model", "V1", "V2", "V2", "V2"],
  ["Indian languages", "23", "23", "23", "23"],
  ["Instant voice clones", "—", "15", "25", "50"],
  ["Voice design creations", "—", "—", "1", "5"],
  ["Emotion tags", "—", "Yes", "Yes", "Yes"],
  ["Multi-speaker scripts", "—", "—", "Yes", "Yes"],
  ["Speech to text minutes", "30", "120", "240", "600"],
  ["Team seats", "1", "1", "3", "10"],
  ["API access", "—", "—", "—", "Yes"],
  ["Support", "Email", "Priority", "Priority", "Dedicated"],
];

export default function PricingPage() {
  return (
    <>
      <SiteNav />

      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-head center" style={{ marginBottom: 44 }}>
            <span className="pill pill-grad">
              <Icon name="card" size={13} /> One-time payment · Lifetime access
            </span>
            <h1 className="h-display" style={{ fontSize: "clamp(32px, 5vw, 54px)" }}>
              Jo limit aapke output ko fit kare,{" "}
              <span className="grad-text">wahi plan</span>
            </h1>
            <p className="lead" style={{ textAlign: "center" }}>
              Subscription nahi, hidden charges nahi. Ek baar pay kijiye aur characters
              khatam hone tak generate karte rahiye.
            </p>
          </div>

          {!PAYMENTS_ENABLED && (
            <p className="small center" style={{ marginBottom: 18 }}>
              <span className="pill" style={{ height: 28, fontSize: 12 }}>
                <Icon name="info" size={12} /> {PAYMENTS_NOTE}
              </span>
            </p>
          )}

          <div className="grid g-4">
            {PLANS.map((p) => (
              <div className={`plan ${p.popular ? "featured" : ""}`} key={p.id}>
                <span
                  className="pill pill-grad"
                  style={{
                    alignSelf: "flex-start",
                    visibility: p.popular ? "visible" : "hidden",
                  }}
                >
                  Sabse popular
                </span>
                <div>
                  <h3 className="h3">Vaani {p.name}</h3>
                  <p className="small" style={{ margin: "6px 0 0" }}>
                    {p.chars} characters / month
                  </p>
                </div>
                <div className="plan-price">
                  <b>₹{p.price.toLocaleString("en-IN")}</b>
                  <s>₹{p.mrp.toLocaleString("en-IN")}</s>
                </div>
                <p className="small" style={{ margin: 0 }}>{p.blurb}</p>
                <ul>
                  {p.features.map((f) => (
                    <li key={f.label} className={f.on ? "" : "off"}>
                      <Icon name={f.on ? "check" : "x"} size={14} />
                      {f.label}
                    </li>
                  ))}
                </ul>
                {PAYMENTS_ENABLED ? (
                  <Link
                    href={`/signup?plan=${p.id}`}
                    className={`btn ${p.popular ? "btn-primary" : ""} btn-block`}
                    style={{ marginTop: "auto" }}
                  >
                    {p.name} chuniye
                  </Link>
                ) : (
                  <button
                    className="btn btn-block"
                    style={{ marginTop: "auto" }}
                    disabled
                    title={PAYMENTS_NOTE}
                  >
                    <Icon name="clock" size={14} /> {PAYMENTS_CTA}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Detail</span>
            <h2 className="h1">Side-by-side comparison</h2>
          </div>
          <div className="table-wrap" style={{ overflowX: "auto" }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Feature</th>
                  {PLANS.map((p) => (
                    <th key={p.id}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((row) => (
                  <tr key={row[0]}>
                    <td style={{ color: "var(--muted)" }}>{row[0]}</td>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className="num" style={{ fontWeight: cell === "—" ? 400 : 600, color: cell === "—" ? "var(--muted-2)" : "var(--text)" }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid g-3" style={{ marginTop: 24 }}>
            {[
              ["7-day refund", "Characters use nahi hue? Poora refund, koi sawaal nahi."],
              ["GST included", "Prices me 18% GST included hai. Invoice dashboard me milega."],
              ["Consent-first cloning", "Voice clone sirf owner ki likhit permission ke saath banta hai."],
            ].map(([t, b]) => (
              <div className="card" key={t}>
                <div className="row gap-8" style={{ marginBottom: 8 }}>
                  <Icon name="check" size={15} style={{ color: "var(--green)" }} />
                  <b style={{ fontSize: 14.5 }}>{t}</b>
                </div>
                <p className="small" style={{ margin: 0 }}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 className="h1">Billing se jude sawaal</h2>
          </div>
          <Faq items={FAQS.slice(0, 5)} />
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
