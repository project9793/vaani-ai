"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import Waveform from "@/components/Waveform";
import { LANGUAGES, VOICES } from "@/lib/data";
import { speak, stopSpeaking } from "@/lib/tts";

const LANG_CODE = {
  Hindi: "hi-IN",
  English: "en-IN",
  Tamil: "ta-IN",
  Telugu: "te-IN",
  Marathi: "mr-IN",
  Urdu: "ur-IN",
  Bengali: "bn-IN",
  Kannada: "kn-IN",
  Gujarati: "gu-IN",
  Punjabi: "pa-IN",
  Malayalam: "ml-IN",
};

const SAMPLE =
  "Namaste! Yeh sample suniye — yahi awaaz aapki script ko zinda kar degi.";

export default function VoicesPage() {
  const [q, setQ] = useState("");
  const [lang, setLang] = useState("all");
  const [gender, setGender] = useState("all");
  const [playingId, setPlayingId] = useState(null);
  const [saved, setSaved] = useState([]);

  const list = useMemo(() => {
    return VOICES.filter((v) => {
      if (lang !== "all" && v.lang !== lang) return false;
      if (gender !== "all" && v.gender !== gender) return false;
      if (q && !`${v.name} ${v.tag} ${v.desc} ${v.lang}`.toLowerCase().includes(q.toLowerCase()))
        return false;
      return true;
    });
  }, [q, lang, gender]);

  function toggle(v) {
    if (playingId === v.id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    const ok = speak(SAMPLE, {
      lang: LANG_CODE[v.lang] || "hi-IN",
      rate: 0.95,
      onEnd: () => setPlayingId(null),
    });
    setPlayingId(ok ? v.id : null);
  }

  const langOptions = useMemo(() => {
    const set = Array.from(new Set(VOICES.map((v) => v.lang)));
    return ["all", ...set];
  }, []);

  return (
    <AppShell
      title="Voice library"
      subtitle="200+ Indian voices, har mood ke liye. Filter kijiye, sample suniye aur apni shortlist bana lijiye."
      action={
        <span className="pill pill-grad" style={{ height: 30 }}>
          <Icon name="heart" size={13} /> {saved.length} saved
        </span>
      }
    >
      <div className="card stack gap-16">
        <div className="row gap-12" style={{ flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 240px" }}>
            <input
              className="input"
              placeholder="Voice, mood ya language search kijiye…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <select className="select" style={{ width: 170 }} value={lang} onChange={(e) => setLang(e.target.value)}>
            {langOptions.map((l) => (
              <option key={l} value={l}>
                {l === "all" ? "All languages" : l}
              </option>
            ))}
          </select>
          <select className="select" style={{ width: 150 }} value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="all">All genders</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>
        </div>

        <div className="chips">
          {["all", "Hindi", "English", "Tamil", "Telugu", "Bengali", "Marathi", "Urdu"].map((l) => (
            <button key={l} className={`chip ${lang === l ? "active" : ""}`} onClick={() => setLang(l)}>
              {l === "all" ? "Sab" : l}
            </button>
          ))}
        </div>
      </div>

      <div className="grid g-3">
        {list.map((v) => {
          const isPlaying = playingId === v.id;
          const isSaved = saved.includes(v.id);
          return (
            <div className="voice-card" key={v.id}>
              <div className="row gap-12">
                <div className="voice-avatar">{v.name[0]}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="voice-name">{v.name}</div>
                  <div className="voice-meta">
                    <span>{v.lang}</span>
                    <span>·</span>
                    <span>{v.gender}</span>
                  </div>
                </div>
                <button
                  className={`icon-btn ${isSaved ? "on" : ""}`}
                  onClick={() =>
                    setSaved((s) => (s.includes(v.id) ? s.filter((x) => x !== v.id) : [...s, v.id]))
                  }
                  aria-label={isSaved ? "Remove from saved" : "Save voice"}
                >
                  <Icon name="heart" size={14} />
                </button>
              </div>

              <div className="voice-desc">{v.desc}</div>

              <div className="row" style={{ justifyContent: "space-between" }}>
                <span className="pill" style={{ height: 24, fontSize: 11 }}>{v.tag}</span>
                <div className="row gap-8">
                  <div style={{ width: 60, opacity: isPlaying ? 1 : 0.4 }}>
                    <Waveform playing={isPlaying} bars_count={14} height={20} seed={v.name.length * 5} />
                  </div>
                  <button className="icon-btn" onClick={() => toggle(v)} aria-label={`Play ${v.name}`}>
                    <Icon name={isPlaying ? "pause" : "play"} size={13} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {list.length === 0 && (
        <div className="empty">
          <Icon name="info" size={20} style={{ color: "var(--muted-2)" }} />
          <span className="small">Is filter par koi voice nahi mili. Filter hataiye ya kuch aur search kijiye.</span>
        </div>
      )}

      <div className="card stack gap-12">
        <b style={{ fontSize: 14 }}>Aur languages</b>
        <div className="chips">
          {LANGUAGES.map((l) => (
            <span key={l.code} className="pill" style={{ height: 26, fontSize: 11.5 }}>
              {l.name} · {l.voices}
            </span>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
