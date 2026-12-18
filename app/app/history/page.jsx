"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import Waveform from "@/components/Waveform";
import { speak, stopSpeaking } from "@/lib/tts";
import { deleteRender, getRenders, timeAgo } from "@/lib/store";

const LANG_CODE = { Hindi: "hi-IN", English: "en-IN", Tamil: "ta-IN", Telugu: "te-IN", Marathi: "mr-IN", Urdu: "ur-IN", Bengali: "bn-IN", Kannada: "kn-IN", Gujarati: "gu-IN" };

export default function HistoryPage() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");
  const [playingId, setPlayingId] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setRows(getRenders());
    setMounted(true);
    return () => stopSpeaking();
  }, []);

  const list = useMemo(
    () =>
      rows.filter((r) =>
        q ? `${r.title} ${r.voice} ${r.emotion}`.toLowerCase().includes(q.toLowerCase()) : true
      ),
    [rows, q]
  );

  const totalChars = rows.reduce((n, r) => n + (r.chars || 0), 0);

  function play(r) {
    if (playingId === r.id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    const ok = speak(r.text || "Sample render", {
      lang: LANG_CODE[r.lang] || "hi-IN",
      onEnd: () => setPlayingId(null),
    });
    setPlayingId(ok ? r.id : null);
  }

  return (
    <AppShell
      title="History"
      subtitle="Aapke saare renders, characters aur downloads — ek jagah. Purane scripts se naya banane ke liye copy kar lijiye."
      action={
        <Link href="/app" className="btn btn-sm btn-primary">
          <Icon name="spark" size={14} /> Naya render
        </Link>
      }
    >
      <div className="grid g-4">
        <div className="stat">
          <b>{rows.length}</b>
          <span>Total renders</span>
        </div>
        <div className="stat">
          <b>{totalChars.toLocaleString("en-IN")}</b>
          <span>Characters used</span>
        </div>
        <div className="stat">
          <b>{new Set(rows.map((r) => r.voice)).size}</b>
          <span>Voices used</span>
        </div>
        <div className="stat">
          <b>{rows.length * 1}</b>
          <span>Downloads</span>
        </div>
      </div>

      <div className="card stack gap-16">
        <div className="row gap-12" style={{ flexWrap: "wrap" }}>
          <input
            className="input"
            style={{ flex: "1 1 260px" }}
            placeholder="Script, voice ya emotion search kijiye…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button className="btn" onClick={() => setQ("")}>
            <Icon name="x" size={14} /> Reset
          </button>
        </div>

        {!mounted ? null : list.length === 0 ? (
          <div className="empty">
            <Icon name="clock" size={22} style={{ color: "var(--muted-2)" }} />
            <span className="small">
              {rows.length === 0
                ? "Abhi kuch nahi hai. Studio me pehla voiceover generate kijiye."
                : "Is search se kuch nahi mila."}
            </span>
            <Link href="/app" className="btn btn-sm btn-primary">Studio kholein</Link>
          </div>
        ) : (
          <div className="stack">
            {list.map((r) => (
              <div className="result" key={r.id}>
                <button className="play sm" onClick={() => play(r)} aria-label="Play">
                  <Icon name={playingId === r.id ? "pause" : "play"} size={13} />
                </button>
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div className="result-title" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {r.title}
                  </div>
                  <div className="result-meta">
                    {r.voice} · {r.lang} · {r.emotion} · {r.duration} · {r.chars} chars ·{" "}
                    {timeAgo(r.at)}
                  </div>
                </div>
                <div style={{ width: 80, opacity: playingId === r.id ? 1 : 0.3 }}>
                  <Waveform playing={playingId === r.id} bars_count={18} height={24} seed={r.chars || 5} />
                </div>
                <button
                  className="icon-btn"
                  onClick={() => navigator.clipboard?.writeText(r.text || "")}
                  aria-label="Copy script"
                >
                  <Icon name="copy" size={14} />
                </button>
                <button className="icon-btn" aria-label="Download">
                  <Icon name="download" size={14} />
                </button>
                <button
                  className="icon-btn"
                  onClick={() => setRows(deleteRender(r.id))}
                  aria-label="Delete"
                >
                  <Icon name="trash" size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
