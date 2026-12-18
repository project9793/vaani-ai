"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import { PLANS } from "@/lib/data";

const HIGHLIGHTS = [
  "200+ lifelike Indian voices",
  "23 Indian languages + Hinglish",
  "Emotion tags, pitch and speed control",
  "Voice cloning with consent records",
];

export default function AuthForm({ mode = "signup" }) {
  const isSignup = mode === "signup";
  const router = useRouter();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [plan, setPlan] = useState("creator");
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined, form: undefined }));
  }

  function validate() {
    const next = {};
    if (isSignup && form.name.trim().length < 2) next.name = "Poora naam likhiye.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "Valid email daaliye.";
    if (form.password.length < 8) next.password = "Password kam se kam 8 characters ka ho.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    // Demo auth: the real app posts to /api/auth and sets an httpOnly cookie.
    setTimeout(() => {
      try {
        window.localStorage.setItem(
          "vaani.session",
          JSON.stringify({
            name: form.name || form.email.split("@")[0],
            email: form.email,
            plan,
            startedAt: new Date().toISOString(),
          })
        );
      } catch {}
      router.push("/app");
    }, 550);
  }

  return (
    <div className="auth-wrap">
      <aside className="auth-side">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <Icon name="wave" size={16} strokeWidth={2.2} style={{ color: "#0a0710" }} />
          </span>
          Vaani<span style={{ color: "var(--muted)" }}>AI</span>
        </Link>

        <div className="stack gap-16">
          <h2 className="h1" style={{ maxWidth: "16ch" }}>
            {isSignup ? "Aaj se aapki har script bol uthegi." : "Wapas swagat hai."}
          </h2>
          <p className="lead" style={{ fontSize: 15.5 }}>
            {isSignup
              ? "10,000 free characters ke saath shuru kijiye — card ki zaroorat nahi."
              : "Apni scripts, voices aur history wahin milegi jahan aapne chhodi thi."}
          </p>
          <div className="stack gap-12">
            {HIGHLIGHTS.map((h) => (
              <div className="row gap-8" key={h} style={{ fontSize: 14, color: "var(--text-soft)" }}>
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 99,
                    display: "grid",
                    placeItems: "center",
                    background: "rgba(61,220,151,0.15)",
                    color: "var(--green)",
                    flex: "0 0 auto",
                  }}
                >
                  <Icon name="check" size={12} strokeWidth={2.4} />
                </span>
                {h}
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ background: "rgba(255,255,255,0.05)" }}>
          <p style={{ margin: "0 0 12px", fontSize: 14.5, lineHeight: 1.6 }}>
            “Pehle ek video ka voiceover ₹4,000 aur teen din leta tha. Ab 40 second.”
          </p>
          <div className="row gap-12">
            <div className="avatar">RS</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 650 }}>Ritika Sharma</div>
              <div className="small" style={{ fontSize: 12 }}>YouTube creator · 480K subs</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="auth-main">
        <form className="auth-card" onSubmit={submit} noValidate>
          <div className="stack gap-8" style={{ marginBottom: 6 }}>
            <h1 className="h2">{isSignup ? "Account banaiye" : "Sign in kijiye"}</h1>
            <p className="small" style={{ margin: 0 }}>
              {isSignup ? "Free plan me 10,000 characters included hain." : "Email aur password daaliye."}
            </p>
          </div>

          {isSignup && (
            <div className="field">
              <label htmlFor="name">Poora naam</label>
              <input
                id="name"
                className="input"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Siya Ram"
                autoComplete="name"
              />
              {errors.name && <span className="err">{errors.name}</span>}
            </div>
          )}

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className="input"
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="aap@example.com"
              autoComplete="email"
            />
            {errors.email && <span className="err">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="input"
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="Kam se kam 8 characters"
              autoComplete={isSignup ? "new-password" : "current-password"}
            />
            {errors.password && <span className="err">{errors.password}</span>}
          </div>

          {isSignup && (
            <div className="field">
              <label>Plan chuniye</label>
              <div className="chips">
                {PLANS.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    className={`chip ${plan === p.id ? "active" : ""}`}
                    onClick={() => setPlan(p.id)}
                  >
                    {p.name} · ₹{p.price.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={busy}>
            {busy ? "Ruk jaiye…" : isSignup ? "Free account banaiye" : "Sign in"}
            {!busy && <Icon name="arrow" size={16} />}
          </button>

          <div className="divider">ya</div>

          <button type="button" className="btn btn-block" onClick={() => router.push("/app")}>
            <Icon name="bolt" size={15} /> Demo studio kholein (login skip)
          </button>

          <p className="small center" style={{ margin: 0 }}>
            {isSignup ? (
              <>
                Pehle se account hai? <Link href="/login" style={{ color: "var(--brand-soft)" }}>Sign in</Link>
              </>
            ) : (
              <>
                Naye hain? <Link href="/signup" style={{ color: "var(--brand-soft)" }}>Account banaiye</Link>
              </>
            )}
          </p>

          <p className="small" style={{ margin: 0, color: "var(--muted-2)", fontSize: 12 }}>
            Aage badhne par aap Terms aur Consent policy accept karte hain. Voice cloning
            sirf permission ke saath.
          </p>
        </form>
      </main>
    </div>
  );
}
