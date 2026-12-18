"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import Waveform from "@/components/Waveform";
import { EMOTIONS, LANGUAGES, VOICES } from "@/lib/data";
import { speak, stopSpeaking } from "@/lib/tts";
import { formatDuration, getRenders, saveRender } from "@/lib/store";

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
  Odia: "or-IN",
};

const STARTER =
  "Namaste dosto! Aaj ke video me hum baat karenge us ek cheez ki jo har creator ke paas honi chahiye — apni awaaz. Toh chaliye, shuru karte hain.";

export default function StudioPage() {
  const [text, setText] = useState(STARTER);
  const [voiceId, setVoiceId] = useState(VOICES[0].id);
  const [emotion, setEmotion] = useState("cheerful");
  const [pitch, setPitch] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [rendering, setRendering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [renders, setRenders] = useState([]);
  const [playingId, setPlayingId] = useState(null);
  const [toast, setToast] = useState("");
  const timer = useRef(null);

  const voice = useMemo(() => VOICES.find((v) => v.id === voiceId) || VOICES[0], [voiceId]);

  useEffect(() => {
    setRenders(getRenders());
    return () => {
      clearInterval(timer.current);
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  function generate() {
    if (!text.trim() || rendering) return;
    setRendering(true);
    setProgress(0);
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setProgress((p) => {
        const next = p + 8 + Math.round(Math.random() * 6);
        if (next >= 100) {
          clearInterval(timer.current);
          finish();
          return 100;
        }
        return next;
      });
    }, 110);
  }

  function finish() {
    const record = {
      id: `r-${Date.now()}`,
      title: text.trim().split(/[.!?\n]/)[0].slice(0, 46) || "Untitled render",
      voice: voice.name,
      voiceId: voice.id,
      lang: voice.lang,
      emotion,
      chars: text.trim().length,
      duration: formatDuration(text.trim().length),
      at: new Date().toISOString(),
      text: text.trim(),
    };
    setRenders(saveRender(record));
    setRendering(false);
    setToast("Voiceover ready — history me save ho gaya");
  }

  function togglePlay(record) {
    if (playingId === record.id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    const ok = speak(record.text, {
      lang: LANG_CODE[record.lang] || "hi-IN",
      rate: speed,
      pitch,
      onEnd: () => setPlayingId(null),
    });
    setPlayingId(ok ? record.id : null);
  }

  return (
    <AppShell
      title="Studio"
      subtitle="Script likhiye, voice chuniye, aur studio-ready audio generate kijiye. Character count aapke monthly limit se ghata jaata hai."
      action={
        <button className="btn btn-sm" onClick={() => setText("")}>
          <Icon name="trash" size={14} /> Clear
        </button>
      }
    >
      <div className="studio-grid">
        {/* ------------------------------------------------------- editor */}
        <div className="stack gap-16">
          <div className="editor">
            <div className="editor-bar">
              <Icon name="mic" size={16} style={{ color: "var(--brand-soft)" }} />
              <span style={{ fontSize: 13.5, fontWeight: 600 }}>Script</span>
              <span className="pill" style={{ height: 24, fontSize: 11, marginLeft: "auto" }}>
                {voice.lang} · {voice.name}
              </span>
              <span className="mono" style={{ color: "var(--muted)" }}>
                {text.length.toLocaleString("en-IN")} / 5,000
              </span>
            </div>

            <textarea
              value={text}
              maxLength={5000}
              onChange={(e) => setText(e.target.value)}
              placeholder="Apni script yahan paste kijiye…"
              aria-label="Script"
            />

            <div className="editor-foot">
              <button className="btn btn-primary" onClick={generate} disabled={rendering || !text.trim()}>
                <Icon name="spark" size={15} />
                {rendering ? `Rendering ${Math.min(progress, 100)}%` : "Generate voiceover"}
              </button>
              <button
                className="btn"
                onClick={() => {
                  const ok = speak(text, {
                    lang: LANG_CODE[voice.lang] || "hi-IN",
                    rate: speed,
                    pitch,
                    onEnd: () => setPlayingId(null),
                  });
                  setPlayingId(ok ? "draft" : null);
                }}
              >
                <Icon name={playingId === "draft" ? "pause" : "play"} size={14} /> Preview
              </button>
              <span className="small" style={{ marginLeft: "auto" }}>
                ~{formatDuration(text.length)} audio · {Math.round(text.length / 14)} sec
              </span>
            </div>
          </div>

          {rendering && (
            <div className="card">
              <div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}>
                <b style={{ fontSize: 14 }}>Rendering with {voice.name}</b>
                <span className="mono" style={{ color: "var(--brand-soft)" }}>
                  {Math.min(progress, 100)}%
                </span>
              </div>
              <div className="progress">
                <i style={{ width: `${Math.min(progress, 100)}%` }} />
              </div>
              <p className="small" style={{ margin: "10px 0 0" }}>
                Emotion: {emotion} · Pitch {pitch.toFixed(2)} · Speed {speed.toFixed(2)}
              </p>
            </div>
          )}

          <div className="card">
            <div className="row" style={{ justifyContent: "space-between", marginBottom: 14 }}>
              <b style={{ fontSize: 14.5 }}>Recent renders</b>
              <span className="small">{renders.length} total</span>
            </div>

            {renders.length === 0 ? (
              <div className="empty">
                <Icon name="wave" size={22} style={{ color: "var(--muted-2)" }} />
                <span className="small">
                  Abhi koi render nahi. Generate dabaiye — output yahan aur History me
                  aa jayega.
                </span>
              </div>
            ) : (
              renders.slice(0, 4).map((r) => (
                <div className="result" key={r.id}>
                  <button className="play sm" onClick={() => togglePlay(r)} aria-label="Play render">
                    <Icon name={playingId === r.id ? "pause" : "play"} size={13} />
                  </button>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="result-title" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {r.title}
                    </div>
                    <div className="result-meta">
                      {r.voice} · {r.duration} · {r.chars} chars · {r.emotion}
                    </div>
                  </div>
                  <div style={{ width: 90, opacity: playingId === r.id ? 1 : 0.35 }}>
                    <Waveform playing={playingId === r.id} bars_count={20} height={26} seed={r.chars} />
                  </div>
                  <button className="icon-btn" onClick={() => setToast("MP3 download started (demo)")} aria-label="Download">
                    <Icon name="download" size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* -------------------------------------------------------- panel */}
        <div className="stack gap-16">
          <div className="card stack gap-16">
            <div className="field">
              <label htmlFor="voice">Voice</label>
              <select id="voice" className="select" value={voiceId} onChange={(e) => setVoiceId(e.target.value)}>
                {VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} — {v.lang} · {v.gender}
                  </option>
                ))}
              </select>
            </div>

            <div className="row gap-12" style={{ justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{voice.name}</div>
                <div className="small" style={{ fontSize: 12 }}>{voice.tag}</div>
              </div>
              <button
                className="icon-btn"
                onClick={() => {
                  const ok = speak(
                    "Namaste, main " + voice.name + " hoon. Aapki script ke liye taiyaar.",
                    { lang: LANG_CODE[voice.lang] || "hi-IN", onEnd: () => setPlayingId(null) }
                  );
                  setPlayingId(ok ? "sample" : null);
                }}
                aria-label="Play voice sample"
              >
                <Icon name={playingId === "sample" ? "pause" : "play"} size={14} />
              </button>
            </div>

            <div className="field">
              <label>Emotion</label>
              <div className="chips">
                {EMOTIONS.slice(0, 8).map((e) => (
                  <button
                    key={e.id}
                    className={`chip ${emotion === e.id ? "active" : ""}`}
                    onClick={() => setEmotion(e.id)}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <label htmlFor="pitch">Pitch</label>
                <span className="mono" style={{ color: "var(--muted)" }}>{pitch.toFixed(2)}</span>
              </div>
              <input
                id="pitch"
                type="range"
                min="0.6"
                max="1.4"
                step="0.02"
                value={pitch}
                onChange={(e) => setPitch(Number(e.target.value))}
              />
            </div>

            <div className="field">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <label htmlFor="speed">Speed</label>
                <span className="mono" style={{ color: "var(--muted)" }}>{speed.toFixed(2)}x</span>
              </div>
              <input
                id="speed"
                type="range"
                min="0.6"
                max="1.6"
                step="0.02"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
            </div>

            <div className="row" style={{ justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>Auto emotion tags</div>
                <div className="small" style={{ fontSize: 12 }}>Script se emotion detect kare</div>
              </div>
              <button className="switch on" aria-label="Toggle auto emotion tags" />
            </div>
          </div>

          <div className="card stack gap-12">
            <b style={{ fontSize: 14 }}>Language</b>
            <p className="small" style={{ margin: 0 }}>
              Voice ki language script se match honi chahiye. Mixed Hindi-English ke liye
              Hinglish voices chuniye.
            </p>
            <div className="chips">
              {LANGUAGES.slice(0, 8).map((l) => (
                <span key={l.code} className="pill" style={{ height: 26, fontSize: 11.5 }}>
                  {l.name}
                </span>
              ))}
            </div>
          </div>

          <div className="card stack gap-12" style={{ background: "var(--grad-soft)", borderColor: "rgba(164,139,255,0.3)" }}>
            <b style={{ fontSize: 14 }}>Tip</b>
            <p className="small" style={{ margin: 0, color: "var(--text-soft)" }}>
              Numbers aur brand names generate ke baad ek baar sun lijiye — “1,50,000” jaise
              tokens language ke hisaab se badal sakte hain.
            </p>
          </div>
        </div>
      </div>

      {toast && (
        <div className="toast">
          <Icon name="check" size={14} style={{ color: "var(--green)" }} />
          {toast}
        </div>
      )}
    </AppShell>
  );
}
