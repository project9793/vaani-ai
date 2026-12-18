import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import LiveDemo from "@/components/LiveDemo";
import EmotionShowcase from "@/components/EmotionShowcase";
import VoicePreviewGrid from "@/components/VoicePreviewGrid";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import { FEATURES, FAQS, LANGUAGES, PLANS, TESTIMONIALS, VOICES } from "@/lib/data";
import { PAYMENTS_CTA, PAYMENTS_ENABLED, PAYMENTS_NOTE } from "@/lib/config";

const STATS = [
  ["200+", "Lifelike voices"],
  ["23", "Indian languages"],
  ["4.9/5", "Average rating"],
  ["40k+", "Creators onboard"],
];

export default function Home() {
  return (
    <>
      <SiteNav />

      {/* ------------------------------------------------------------- hero */}
      <section className="hero">
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="pill pill-grad" style={{ alignSelf: "flex-start" }}>
              <Icon name="sparkles" size={13} />
              Vaani V2 · Neural emotion engine
            </span>

            <h1 className="h-display">
              Har script ko do <span className="grad-text">asli insaan ki awaaz</span>
            </h1>

            <p className="lead">
              Vaani AI aapki script ko 23 Indian languages me natural, emotion-rich speech
              me badal deta hai — seconds me. Na voice actor, na studio, na waiting.
            </p>

            <div className="hero-cta">
              <Link href="/signup" className="btn btn-primary btn-lg">
                Start free — 10,000 characters
                <Icon name="arrow" size={16} />
              </Link>
              <Link href="/pricing" className="btn btn-lg">
                Dekhein plans
              </Link>
            </div>

            <div className="hero-proof">
              <div className="avatars">
                <span>RS</span>
                <span>AM</span>
                <span>SQ</span>
                <span>+9k</span>
              </div>
              <div>
                <div className="row gap-8">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star" size={12} style={{ color: "var(--amber)" }} />
                  ))}
                  <b style={{ fontSize: 13 }}>4.9</b>
                </div>
                <span className="small">40,000+ creators already publishing with Vaani</span>
              </div>
            </div>
          </div>

          <LiveDemo />
        </div>

        <div className="wrap" style={{ marginTop: 56 }}>
          <div className="grid g-4">
            {STATS.map(([big, label]) => (
              <div className="stat" key={label}>
                <b>{big}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ logos */}
      <section className="section-tight">
        <div className="wrap">
          <p className="small center" style={{ marginBottom: 22 }}>
            Trusted by creators and teams publishing in
          </p>
          <div className="logos">
            <span>ReelHouse</span>
            <span>Bharat Podcasts</span>
            <span>EdSetu</span>
            <span>Desi Studios</span>
            <span>ShortsLab</span>
            <span>Katha Media</span>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- features */}
      <section className="section" id="features">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Toolkit</span>
            <h2 className="h1">Sab kuch jo awaaz ko insaan jaisa banata hai</h2>
            <p className="lead">
              Script se studio-ready audio tak — ek hi jagah. Har feature ka kaam hai
              aapka time bachana, quality se samjhauta nahi.
            </p>
          </div>

          <div className="grid g-3">
            {FEATURES.map((f) => (
              <div className="card card-hover feature" key={f.title}>
                <div className="feature-ico">
                  <Icon name={f.icon} size={20} />
                </div>
                <h3 className="h3">{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- emotions */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Emotion control</span>
            <h2 className="h1">Ek script, har emotion</h2>
            <p className="lead">
              Delivery ko words ke saath control kijiye. Emotion chuniye aur suniye kaise
              wahi line poora tone badal deti hai.
            </p>
          </div>
          <EmotionShowcase />
        </div>
      </section>

      {/* ------------------------------------------------------------ steps */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Three steps</span>
            <h2 className="h1">Script se voiceover, teen step me</h2>
          </div>
          <div className="grid g-3">
            {[
              ["Paste kijiye apni script", "Hindi, English ya kisi bhi supported Indian language me likhiye. Hinglish bhi chalta hai."],
              ["Voice chuniye", "200+ voices me se pick kijiye, emotion, pitch aur speed set kijiye."],
              ["Generate aur download", "Lifelike audio render hui — MP3 export kijiye aur timeline me drop kar dijiye."],
            ].map(([title, body], i) => (
              <div className="card" key={title}>
                <div className="row gap-12" style={{ marginBottom: 12 }}>
                  <span className="step-num">{i + 1}</span>
                  <h3 className="h3">{title}</h3>
                </div>
                <p className="small" style={{ margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- voices */}
      <section className="section" id="voices" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 40 }}>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Voice library</span>
              <h2 className="h1">Voices se miliye</h2>
              <p className="lead">
                Warm Hindi narration se lekar confident English ad reads tak — library me
                200+ voices hain. Play dabaakar sample suniye.
              </p>
            </div>
            <Link href="/app/voices" className="btn">
              Poori library dekhein <Icon name="arrow" size={15} />
            </Link>
          </div>

          <VoicePreviewGrid voices={VOICES.slice(0, 8)} columns={4} />
        </div>
      </section>

      {/* -------------------------------------------------------- languages */}
      <section className="section" id="languages" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Coverage</span>
            <h2 className="h1">Har audience se baat kijiye</h2>
            <p className="lead">
              India ki har badi bhasha me native-sounding voices — English voice se Hindi
              padhwaane wala jugaad nahi, asli uchchaaran.
            </p>
          </div>

          <div className="grid g-4">
            {LANGUAGES.slice(0, 12).map((l) => (
              <div className="card card-hover" key={l.code} style={{ padding: 18 }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontWeight: 650, fontSize: 15 }}>{l.name}</div>
                    <div className="small" style={{ fontSize: 12 }}>{l.native}</div>
                  </div>
                  <span className="pill" style={{ height: 24, fontSize: 11 }}>
                    {l.voices} voices
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="small center" style={{ marginTop: 22 }}>
            …aur 11 languages — kul 23 Indian languages + Hinglish.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------- compare */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Comparison</span>
            <h2 className="h1">AI ki speed, insaan ki quality</h2>
          </div>

          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Compare</th>
                  <th>Vaani AI</th>
                  <th>Traditional voice actor</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Cost per project", "₹299 se shuru, one-time", "₹3,000 – ₹15,000 per script"],
                  ["Turnaround", "Seconds", "2 – 5 days"],
                  ["Revisions", "Unlimited, instant", "Slow and billed"],
                  ["Languages", "23 on demand", "Ek language per artist"],
                  ["Consistency", "Same voice, always", "Depends on recording day"],
                ].map(([k, a, b]) => (
                  <tr key={k}>
                    <td style={{ color: "var(--muted)" }}>{k}</td>
                    <td style={{ fontWeight: 600 }}>{a}</td>
                    <td style={{ color: "var(--muted)" }}>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- testimonials */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid g-3">
            {TESTIMONIALS.map((t) => (
              <div className="card" key={t.name}>
                <div className="row gap-8" style={{ marginBottom: 14 }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star" size={12} style={{ color: "var(--amber)" }} />
                  ))}
                </div>
                <p style={{ margin: "0 0 18px", fontSize: 15.5, lineHeight: 1.6 }}>“{t.quote}”</p>
                <div className="row gap-12">
                  <div className="avatar">{t.name.split(" ").map((w) => w[0]).join("")}</div>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 650 }}>{t.name}</div>
                    <div className="small" style={{ fontSize: 12 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- pricing */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Pricing</span>
            <h2 className="h1">Ek baar payment, lifetime access</h2>
            <p className="lead" style={{ textAlign: "center" }}>
              Koi subscription nahi. Jo monthly limit aapke output ko fit karti hai, wahi
              plan chuniye.
            </p>
          </div>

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
                  <p className="small" style={{ margin: "6px 0 0" }}>{p.chars} characters / month</p>
                </div>
                <div className="plan-price">
                  <b>₹{p.price.toLocaleString("en-IN")}</b>
                  <s>₹{p.mrp.toLocaleString("en-IN")}</s>
                </div>
                <span className="pill" style={{ alignSelf: "flex-start", height: 26, fontSize: 11.5 }}>
                  One-time · Lifetime
                </span>
                <ul>
                  {p.features.slice(0, 5).map((f) => (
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

          <p className="small center" style={{ marginTop: 22 }}>
            {PAYMENTS_ENABLED
              ? "Prices in INR · GST included · 7-day refund on unused characters"
              : PAYMENTS_NOTE}
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------- faq */}
      <section className="section" id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 className="h1">Aapke sawaal</h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      {/* -------------------------------------------------------------- cta */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-band">
            <span className="pill pill-grad">
              <Icon name="bolt" size={13} /> 10,000 free characters
            </span>
            <h2 className="h1" style={{ maxWidth: "18ch" }}>
              Aaj hi apni pehli voiceover banaaiye
            </h2>
            <p className="lead" style={{ textAlign: "center" }}>
              Card ki zaroorat nahi. Script paste kijiye, voice chuniye, aur MP3 download
              kar lijiye.
            </p>
            <div className="row gap-12" style={{ flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/signup" className="btn btn-primary btn-lg">
                Free account banaiye <Icon name="arrow" size={16} />
              </Link>
              <Link href="/pricing" className="btn btn-lg">Pricing dekhein</Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
