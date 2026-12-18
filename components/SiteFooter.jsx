import Link from "next/link";
import Icon from "./Icon";

const COLS = [
  {
    title: "Product",
    links: [
      ["Studio", "/app"],
      ["Voice library", "/app/voices"],
      ["Voice cloning", "/app/clone"],
      ["History", "/app/history"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Languages",
    links: [
      ["Hindi text to speech", "/#languages"],
      ["Tamil text to speech", "/#languages"],
      ["Telugu text to speech", "/#languages"],
      ["Speech to text", "/#features"],
      ["Hinglish voices", "/#languages"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/#faq"],
      ["Consent policy", "/#faq"],
      ["Terms", "/#faq"],
      ["Privacy", "/#faq"],
      ["Support", "/#faq"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="stack gap-12">
            <Link href="/" className="brand">
              <span className="brand-mark">
                <Icon name="wave" size={16} strokeWidth={2.2} style={{ color: "#0a0710" }} />
              </span>
              Vaani<span style={{ color: "var(--muted)" }}>AI</span>
            </Link>
            <p className="small" style={{ maxWidth: "34ch" }}>
              Human-sounding AI voiceovers in 23 Indian languages. Built for creators,
              educators and brands in India.
            </p>
            <div className="row gap-8">
              <span className="pill pill-green">
                <span className="dot" /> All systems operational
              </span>
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vaani AI. Made in India.</span>
          <span className="mono">Prices in INR · One-time payment · Lifetime access · build 2026.12.19</span>
        </div>
      </div>
    </footer>
  );
}
