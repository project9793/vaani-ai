"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const NAV = [
  { href: "/app", label: "Studio", icon: "mic" },
  { href: "/app/voices", label: "Voice library", icon: "grid" },
  { href: "/app/clone", label: "Voice clone", icon: "clone" },
  { href: "/app/history", label: "History", icon: "clock" },
  { href: "/app/billing", label: "Billing", icon: "card" },
];

export default function AppShell({ title, subtitle, children, action }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState({ name: "Siya Ram", plan: "creator" });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("vaani.session");
      if (raw) {
        const s = JSON.parse(raw);
        if (s?.name) setUser({ name: s.name, plan: s.plan || "creator" });
      }
    } catch {}
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  return (
    <div className="app-shell">
      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <Link href="/" className="brand" style={{ padding: "6px 8px 12px" }}>
          <span className="brand-mark">
            <Icon name="wave" size={16} strokeWidth={2.2} style={{ color: "#0a0710" }} />
          </span>
          Vaani<span style={{ color: "var(--muted)" }}>AI</span>
        </Link>

        <div className="side-group">Workspace</div>
        {NAV.map((item) => {
          const active =
            item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={`side-link ${active ? "active" : ""}`}>
              <Icon name={item.icon} size={17} />
              {item.label}
            </Link>
          );
        })}

        <div className="side-group">Account</div>
        <Link href="/pricing" className="side-link">
          <Icon name="bolt" size={17} />
          Upgrade plan
        </Link>
        <Link href="/login" className="side-link">
          <Icon name="logout" size={17} />
          Sign out
        </Link>

        <div className="usage-card">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <span className="small" style={{ fontWeight: 600, color: "var(--text-soft)" }}>
              Characters left
            </span>
            <span className="mono" style={{ color: "var(--brand-soft)" }}>Creator</span>
          </div>
          <div className="progress">
            <i style={{ width: "62%" }} />
          </div>
          <span className="small" style={{ fontSize: 12 }}>
            93,480 / 150,000 used this month
          </span>
          <Link href="/pricing" className="btn btn-sm btn-block" style={{ marginTop: 4 }}>
            Limit badhaiye
          </Link>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <button className="icon-btn nav-toggle" onClick={() => setOpen(true)} aria-label="Open menu">
            <Icon name="menu" />
          </button>
          <div className="crumbs">
            <Link href="/app" style={{ color: "var(--muted)" }}>Vaani</Link>
            <span>/</span>
            <b>{title}</b>
          </div>
          <div className="nav-right">
            <span className="pill pill-green" style={{ height: 26, fontSize: 11.5 }}>
              <span className="dot" /> Live
            </span>
            <span className="topbar-action">{action}</span>
            <div className="avatar" title={user.name}>{initials || "SR"}</div>
          </div>
        </header>

        <div className="app-body">
          <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div className="stack gap-8">
              <h1 className="h2">{title}</h1>
              {subtitle && <p className="small" style={{ margin: 0, maxWidth: "70ch" }}>{subtitle}</p>}
            </div>
          </div>

          {children}

          <p className="mono" style={{ color: "var(--muted-2)", marginTop: 8 }}>
            Vaani AI · build 2026.12.19
          </p>
        </div>
      </div>
    </div>
  );
}
