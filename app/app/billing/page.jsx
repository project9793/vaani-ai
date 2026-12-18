"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import { PLANS } from "@/lib/data";
import { PAYMENTS_CTA, PAYMENTS_ENABLED, PAYMENTS_NOTE } from "@/lib/config";

const INVOICES = [
  { id: "VN-2026-0412", date: "12/12/2026", plan: "Creator", amount: 1499, status: "Paid" },
  { id: "VN-2026-0288", date: "03/09/2026", plan: "Starter", amount: 299, status: "Paid" },
];

export default function BillingPage() {
  const [cycle, setCycle] = useState("one-time");
  const current = PLANS.find((p) => p.id === "creator");

  return (
    <AppShell
      title="Billing"
      subtitle="Aapka plan, character usage aur invoices. Sab kuch ek jagah — koi auto-renew nahi."
      action={
        <span
          className={`pill ${PAYMENTS_ENABLED ? "pill-green" : ""}`}
          style={{ height: 30 }}
          title={PAYMENTS_ENABLED ? undefined : PAYMENTS_NOTE}
        >
          <Icon name="shield" size={13} /> {PAYMENTS_ENABLED ? "Payment secure" : "Payments off"}
        </span>
      }
    >
      {!PAYMENTS_ENABLED && (
        <div
          className="card row gap-12"
          style={{ borderColor: "rgba(255,184,107,0.4)", background: "rgba(255,184,107,0.08)", alignItems: "flex-start" }}
        >
          <Icon name="info" size={17} style={{ color: "var(--amber)", flex: "0 0 auto", marginTop: 2 }} />
          <div>
            <b style={{ fontSize: 14 }}>Payments active nahi hain</b>
            <p className="small" style={{ margin: "4px 0 0" }}>{PAYMENTS_NOTE}</p>
          </div>
        </div>
      )}

      <div className="grid g-2">
        <div className="card stack gap-16">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div>
              <span className="small">Current plan</span>
              <h3 className="h2" style={{ fontSize: 24, marginTop: 4 }}>Vaani {current.name}</h3>
            </div>
            <span className="pill pill-grad">Lifetime access</span>
          </div>

          <div className="stack gap-8">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span className="small">Characters this month</span>
              <span className="mono">93,480 / 150,000</span>
            </div>
            <div className="progress">
              <i style={{ width: "62%" }} />
            </div>
            <span className="small" style={{ fontSize: 12, color: "var(--muted-2)" }}>
              1 tareekh ko allowance reset hoti hai · 56,520 characters bache hain
            </span>
          </div>

          <div className="grid g-3">
            {[
              ["15", "Voice clones"],
              ["2", "Team seats"],
              ["Unlimited", "Revisions"],
            ].map(([a, b]) => (
              <div className="stat" key={b} style={{ padding: 14 }}>
                <b style={{ fontSize: 20 }}>{a}</b>
                <span style={{ fontSize: 11.5 }}>{b}</span>
              </div>
            ))}
          </div>

          <div className="row gap-8" style={{ flexWrap: "wrap" }}>
            {PAYMENTS_ENABLED ? (
              <>
                <button className="btn btn-primary">Upgrade to Studio</button>
                <button className="btn">Manage seats</button>
              </>
            ) : (
              <button className="btn btn-primary" disabled title={PAYMENTS_NOTE}>
                <Icon name="clock" size={14} /> {PAYMENTS_CTA}
              </button>
            )}
          </div>
        </div>

        <div className="card stack gap-16">
          <b style={{ fontSize: 14.5 }}>Payment method</b>
          <div className="result" style={{ padding: 14 }}>
            <div className="voice-avatar" style={{ width: 34, height: 34, fontSize: 12 }}>UPI</div>
            <div style={{ flex: 1 }}>
              <div className="result-title" style={{ fontSize: 13.5 }}>siya@okhdfcbank</div>
              <div className="result-meta">Primary · used for last payment</div>
            </div>
            <span className="pill pill-green" style={{ height: 22, fontSize: 10.5 }}>Verified</span>
          </div>

          <div className="result" style={{ padding: 14 }}>
            <div className="voice-avatar" style={{ width: 34, height: 34, fontSize: 12 }}>VISA</div>
            <div style={{ flex: 1 }}>
              <div className="result-title" style={{ fontSize: 13.5 }}>•••• 4821</div>
              <div className="result-meta">Expires 09/28</div>
            </div>
            <button className="icon-btn" aria-label="Remove card"><Icon name="trash" size={13} /></button>
          </div>

          <button className="btn btn-block" disabled={!PAYMENTS_ENABLED}>
            <Icon name="card" size={15} /> Naya payment method jodiye
          </button>

          <div className="stack gap-8">
            <b style={{ fontSize: 13.5 }}>Billing address</b>
            <span className="small">
              Siya Ram · C-42, Sector 18, Noida, Uttar Pradesh 201301 · GSTIN not added
            </span>
            <button className="btn btn-sm" style={{ alignSelf: "flex-start" }}>Edit</button>
          </div>
        </div>
      </div>

      <div className="card stack gap-16">
        <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <b style={{ fontSize: 14.5 }}>Plans</b>
          <div className="chips">
            <button className={`chip ${cycle === "one-time" ? "active" : ""}`} onClick={() => setCycle("one-time")}>
              One-time
            </button>
            <button className={`chip ${cycle === "monthly" ? "active" : ""}`} onClick={() => setCycle("monthly")}>
              Monthly
            </button>
          </div>
        </div>

        <div className="grid g-4">
          {PLANS.map((p) => (
            <div
              key={p.id}
              className="card"
              style={{
                padding: 18,
                borderColor: p.id === "creator" ? "rgba(164,139,255,0.55)" : "var(--line)",
                background: p.id === "creator" ? "rgba(124,92,255,0.1)" : undefined,
              }}
            >
              <div className="row" style={{ justifyContent: "space-between" }}>
                <b style={{ fontSize: 14 }}>{p.name}</b>
                {p.id === "creator" && <span className="pill pill-grad" style={{ height: 22, fontSize: 10.5 }}>Current</span>}
              </div>
              <div className="plan-price" style={{ margin: "10px 0 6px" }}>
                <b style={{ fontSize: 24 }}>₹{p.price.toLocaleString("en-IN")}</b>
              </div>
              <span className="small" style={{ fontSize: 12 }}>
                {cycle === "one-time" ? "ek baar · lifetime" : "per month"} · {p.chars} chars
              </span>
              <button
                className={`btn btn-sm btn-block ${p.id === "creator" ? "" : "btn-primary"}`}
                style={{ marginTop: 12 }}
                disabled={p.id === "creator" || !PAYMENTS_ENABLED}
              >
                {p.id === "creator" ? "Active plan" : PAYMENTS_ENABLED ? "Choose" : "Coming soon"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="card stack gap-16">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <b style={{ fontSize: 14.5 }}>Invoices</b>
          <button className="btn btn-sm"><Icon name="download" size={13} /> Saare download</button>
        </div>
        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Date</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv) => (
                <tr key={inv.id}>
                  <td className="mono">{inv.id}</td>
                  <td>{inv.date}</td>
                  <td>{inv.plan}</td>
                  <td className="num">₹{inv.amount.toLocaleString("en-IN")}</td>
                  <td>
                    <span className="pill pill-green" style={{ height: 22, fontSize: 10.5 }}>
                      {inv.status}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button className="icon-btn" aria-label="Download invoice">
                      <Icon name="download" size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small" style={{ margin: 0, color: "var(--muted-2)" }}>
          Prices me 18% GST included hai. Refund policy: 7 din, unused characters par.
        </p>
      </div>
    </AppShell>
  );
}
