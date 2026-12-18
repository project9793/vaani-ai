"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

export default function SiteNav({ signedIn = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <Link href="/" className="brand" aria-label="Vaani AI home">
          <span className="brand-mark">
            <Icon name="wave" size={16} strokeWidth={2.2} style={{ color: "#0a0710" }} />
          </span>
          Vaani<span style={{ color: "var(--muted)" }}>AI</span>
        </Link>

        <nav className="nav-links">
          <Link className="nav-link" href="/#features">Features</Link>
          <Link className="nav-link" href="/#voices">Voices</Link>
          <Link className="nav-link" href="/#languages">Languages</Link>
          <Link className="nav-link" href="/pricing">Pricing</Link>
          <Link className="nav-link" href="/#faq">FAQ</Link>
        </nav>

        <div className="nav-right">
          {signedIn ? (
            <Link className="btn btn-primary btn-sm" href="/app">Open studio</Link>
          ) : (
            <>
              <Link className="btn btn-ghost btn-sm" href="/login">Sign in</Link>
              <Link className="btn btn-primary btn-sm" href="/signup">Start free</Link>
            </>
          )}
          <button
            className="icon-btn nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <div
          className="wrap"
          style={{
            paddingBottom: 18,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            borderTop: "1px solid var(--line)",
          }}
        >
          {[
            ["Features", "/#features"],
            ["Voices", "/#voices"],
            ["Languages", "/#languages"],
            ["Pricing", "/pricing"],
            ["FAQ", "/#faq"],
            ["Sign in", "/login"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="side-link"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
